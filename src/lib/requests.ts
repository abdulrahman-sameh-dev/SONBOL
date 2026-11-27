import crypto from "node:crypto";
import type { Db } from "./db";
import { audit } from "./db";

export const IRRIGATION = ["drip", "sprinkler_pivot", "surface", "other", "unsure"] as const;
export interface RequestInput { name: string; phone: string; governorate: string; village?: string; area_feddan?: string; crop: string; irrigation?: string; concern?: string; consent: boolean; lang?: string }
export class RequestError extends Error { constructor(public field: string, msg: string) { super(msg); } }

// Egyptian-friendly: digits with optional +, spaces or dashes, 8-15 digits.
export function normalizePhone(raw: string): string {
  const d = raw.replace(/[\s\-()]/g, "").replace(/[\u0660-\u0669]/g, (c) => String(c.charCodeAt(0) - 0x660));
  return d;
}
export function validateRequest(i: RequestInput): RequestInput {
  const clip = (s: string | undefined, n: number) => (s ?? "").trim().slice(0, n);
  const out: RequestInput = {
    name: clip(i.name, 120), phone: normalizePhone(clip(i.phone, 30)), governorate: clip(i.governorate, 80), village: clip(i.village, 120),
    crop: clip(i.crop, 120), irrigation: IRRIGATION.includes(i.irrigation as any) ? i.irrigation : "unsure", concern: clip(i.concern, 1000),
    area_feddan: undefined, consent: i.consent, lang: i.lang === "ar" ? "ar" : "en",
  };
  if (out.name.length < 2) throw new RequestError("name", "name");
  if (!/^\+?\d{8,15}$/.test(out.phone)) throw new RequestError("phone", "phone");
  if (!out.governorate) throw new RequestError("governorate", "governorate");
  if (!out.crop) throw new RequestError("crop", "crop");
  if (!i.consent) throw new RequestError("consent", "consent");
  const a = (i.area_feddan ?? "").toString().trim().replace(",", ".");
  if (a) { const n = Number(a); if (!isFinite(n) || n <= 0 || n > 100000) throw new RequestError("area_feddan", "area"); out.area_feddan = String(n); }
  return out;
}

// Light abuse limits for a public form: max 3 requests per phone per 24h, 200 per hour overall.
export async function createRequest(db: Db, input: RequestInput) {
  const v = validateRequest(input);
  const [p] = await db.query("SELECT count(*)::int n FROM farm_requests WHERE phone=$1 AND created_at > now() - interval '24 hours'", [v.phone]);
  if (p.n >= 3) throw new RequestError("rate", "rate");
  const [g] = await db.query("SELECT count(*)::int n FROM farm_requests WHERE created_at > now() - interval '1 hour'");
  if (g.n >= 200) throw new RequestError("rate", "rate");
  const [{ n }] = await db.query("SELECT count(*)::int n FROM farm_requests");
  const code = `R-${String(n + 1).padStart(4, "0")}`;
  const token = crypto.randomBytes(16).toString("hex");
  await db.query("INSERT INTO farm_requests(code,status_token,name,phone,governorate,village,area_feddan,crop,irrigation,concern,consent,lang) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12)",
    [code, token, v.name, v.phone, v.governorate, v.village || null, v.area_feddan ?? null, v.crop, v.irrigation, v.concern || null, true, v.lang]);
  await audit(db, null, "public_request", "farm_request", null, { code });
  const [row] = await db.query("SELECT id FROM farm_requests WHERE code=$1", [code]);
  await convertRequest(db, null, row.id); // farmer request becomes a back-office case immediately
  return { code, token };
}

export async function convertRequest(db: Db, actorId: number | null, requestId: number): Promise<number> {
  const [r] = await db.query("SELECT * FROM farm_requests WHERE id=$1", [requestId]);
  if (!r) throw new Error("request not found");
  if (r.case_id) return r.case_id;
  const [{ n }] = await db.query("SELECT count(*)::int n FROM farms");
  const [farm] = await db.query("INSERT INTO farms(code, owner_name, phone, village, consent, notes) VALUES ($1,$2,$3,$4,true,$5) RETURNING id", [`F-${String(n + 1).padStart(4, "0")}`, r.name, r.phone, [r.village, r.governorate].filter(Boolean).join(", "), r.concern]);
  const [{ n: pn }] = await db.query("SELECT count(*)::int n FROM plots");
  const [plot] = await db.query("INSERT INTO plots(farm_id, code, crop, irrigation, area_feddan) VALUES ($1,$2,$3,$4,$5) RETURNING id", [farm.id, `P-${String(pn + 1).padStart(4, "0")}`, r.crop, r.irrigation, r.area_feddan]);
  const [{ n: cn }] = await db.query("SELECT count(*)::int n FROM cases");
  const [c] = await db.query("INSERT INTO cases(code, farm_id, plot_id, package, status_token, created_by) VALUES ($1,$2,$3,'standard',$4,$5) RETURNING id", [`C-${String(cn + 1).padStart(4, "0")}`, farm.id, plot.id, crypto.randomBytes(16).toString("hex"), actorId]);
  await db.query("UPDATE farm_requests SET status='converted', case_id=$2 WHERE id=$1", [requestId, c.id]);
  await audit(db, actorId, "convert_request", "case", c.id, { request: r.code });
  return c.id;
}
