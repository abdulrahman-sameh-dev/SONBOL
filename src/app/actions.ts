"use server";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { getDb, audit } from "@/lib/db";
import { hashPassword, makeSession, verifyPassword } from "@/lib/auth";
import { requireUser } from "@/lib/session";
import { createCase, passGate, saveRecommendationDraft, submitRecommendation, reviseRecommendation, createOrder, GateError, PermissionError } from "@/lib/cases";
import { REC_SECTIONS_TO_WRITE, type Gate, type RecSection } from "@/lib/gates";

const s = (f: FormData, k: string) => String(f.get(k) ?? "").trim();
const b = (f: FormData, k: string) => f.get(k) === "on";
const back = (id: number, err?: string) => redirect(`/cases/${id}${err ? `?err=${encodeURIComponent(err)}` : ""}`);

async function guarded(id: number, fn: () => Promise<void>) {
  try { await fn(); } catch (e) {
    if (e instanceof GateError) return back(id, "ناقص: " + e.missing.join("، "));
    if (e instanceof PermissionError) return back(id, "غير مسموح لهذا الدور");
    throw e;
  }
  revalidatePath(`/cases/${id}`);
  back(id);
}

export async function login(f: FormData) {
  const db = await getDb();
  const [u] = await db.query("SELECT id, password_hash FROM users WHERE lower(email)=lower($1) AND active", [s(f, "email")]);
  if (!u || !verifyPassword(String(f.get("password") ?? ""), u.password_hash)) redirect("/login?err=1");
  (await cookies()).set("sonbol_session", makeSession(u.id), { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", path: "/", maxAge: 7 * 86400 });
  redirect("/admin");
}
export async function logout() { (await cookies()).delete("sonbol_session"); redirect("/login"); }

export async function addUser(f: FormData) {
  const me = await requireUser();
  if (me.role !== "admin") redirect("/admin");
  const db = await getDb();
  await db.query("INSERT INTO users(name,email,password_hash,role) VALUES ($1,$2,$3,$4)", [s(f, "name"), s(f, "email").toLowerCase(), hashPassword(String(f.get("password"))), s(f, "role")]);
  await audit(db, me.id, "create", "user", null, { email: s(f, "email") });
  revalidatePath("/users");
}

export async function newCase(f: FormData) {
  const me = await requireUser();
  const db = await getDb();
  let farmId = Number(s(f, "farm_id")) || 0;
  if (!farmId) {
    const [{ n }] = await db.query("SELECT count(*)::int n FROM farms");
    const [r] = await db.query("INSERT INTO farms(code, owner_name, phone, village, consent) VALUES ($1,$2,$3,$4,$5) RETURNING id", [`F-${String(n + 1).padStart(4, "0")}`, s(f, "owner_name"), s(f, "phone"), s(f, "village"), b(f, "consent")]);
    farmId = r.id;
  }
  const [{ n: pn }] = await db.query("SELECT count(*)::int n FROM plots");
  const [p] = await db.query("INSERT INTO plots(farm_id, code, crop, variety, growth_stage, irrigation, area_feddan) VALUES ($1,$2,$3,$4,$5,$6,$7) RETURNING id", [farmId, `P-${String(pn + 1).padStart(4, "0")}`, s(f, "crop"), s(f, "variety"), s(f, "growth_stage"), s(f, "irrigation"), s(f, "area_feddan") || null]);
  let id = 0;
  try { id = await createCase(db, me, farmId, p.id, (s(f, "package") || "standard") as any); } catch (e) { if (e instanceof PermissionError) redirect("/admin?err=1"); throw e; }
  redirect(`/cases/${id}`);
}

export async function saveSample(f: FormData) {
  const me = await requireUser(); const db = await getDb(); const id = Number(s(f, "case_id"));
  if (!["admin", "ops", "field"].includes(me.role)) return back(id, "غير مسموح لهذا الدور");
  const [ex] = await db.query("SELECT id FROM samples WHERE case_id=$1", [id]);
  const v = [s(f, "sample_code"), s(f, "collected_at") || null, me.id, s(f, "depth_cm"), Number(s(f, "points")) || null, s(f, "lab_name"), s(f, "dispatched_at") || null, s(f, "received_at") || null, s(f, "custody_note"), b(f, "identity_ok"), b(f, "custody_ok"), b(f, "lab_accepted")];
  if (ex) await db.query("UPDATE samples SET sample_code=$2, collected_at=$3, collected_by=$4, depth_cm=$5, points=$6, lab_name=$7, dispatched_at=$8, received_at=$9, custody_note=$10, identity_ok=$11, custody_ok=$12, lab_accepted=$13 WHERE case_id=$1", [id, ...v]);
  else await db.query("INSERT INTO samples(case_id, sample_code, collected_at, collected_by, depth_cm, points, lab_name, dispatched_at, received_at, custody_note, identity_ok, custody_ok, lab_accepted) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13)", [id, ...v]);
  await audit(db, me.id, "save", "sample", id);
  return guarded(id, async () => {});
}

export async function saveLabReport(f: FormData) {
  const me = await requireUser(); const db = await getDb(); const id = Number(s(f, "case_id"));
  if (!["admin", "ops", "engineer"].includes(me.role)) return back(id, "غير مسموح لهذا الدور");
  const [sm] = await db.query("SELECT id FROM samples WHERE case_id=$1", [id]);
  if (!sm) return back(id, "سجل العينة أولا");
  const file = f.get("file") as File | null;
  let name: string | null = null, mime: string | null = null, data: Buffer | null = null;
  if (file && file.size > 0) {
    if (file.size > 5 * 1024 * 1024) return back(id, "الملف أكبر من 5 ميجا");
    if (!/^(application\/pdf|image\/(png|jpeg))$/.test(file.type)) return back(id, "PDF أو صورة فقط");
    name = file.name; mime = file.type; data = Buffer.from(await file.arrayBuffer());
  }
  const [ex] = await db.query("SELECT id, file_name FROM lab_reports WHERE case_id=$1", [id]);
  const flags = [b(f, "right_sample"), b(f, "tests_complete"), b(f, "units_checked")];
  if (ex) {
    await db.query("UPDATE lab_reports SET report_date=$2, methods=$3, results=$4, right_sample=$5, tests_complete=$6, units_checked=$7, file_name=COALESCE($8,file_name), file_mime=COALESCE($9,file_mime), file_data=COALESCE($10,file_data) WHERE id=$1", [ex.id, s(f, "report_date") || null, s(f, "methods"), s(f, "results"), ...flags, name, mime, data]);
  } else {
    await db.query("INSERT INTO lab_reports(case_id, sample_id, report_date, methods, results, right_sample, tests_complete, units_checked, file_name, file_mime, file_data, uploaded_by) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12)", [id, sm.id, s(f, "report_date") || null, s(f, "methods"), s(f, "results"), ...flags, name, mime, data, me.id]);
  }
  await audit(db, me.id, "save", "lab_report", id);
  return guarded(id, async () => {});
}

export async function passGateAction(f: FormData) {
  const me = await requireUser(); const db = await getDb(); const id = Number(s(f, "case_id"));
  return guarded(id, () => passGate(db, me, id, s(f, "gate") as Gate, s(f, "note")));
}
export async function saveRecommendation(f: FormData) {
  const me = await requireUser(); const db = await getDb(); const id = Number(s(f, "case_id"));
  const sections: Partial<Record<RecSection, string>> = {};
  for (const k of REC_SECTIONS_TO_WRITE) sections[k] = s(f, k);
  return guarded(id, async () => {
    await saveRecommendationDraft(db, me, id, sections);
    if (s(f, "intent") === "submit") await submitRecommendation(db, me, id);
  });
}
export async function reviseAction(f: FormData) {
  const me = await requireUser(); const db = await getDb(); const id = Number(s(f, "case_id"));
  return guarded(id, () => reviseRecommendation(db, me, id));
}
export async function saveOrder(f: FormData) {
  const me = await requireUser(); const db = await getDb(); const id = Number(s(f, "case_id"));
  return guarded(id, async () => {
    const [ex] = await db.query("SELECT id FROM product_orders WHERE case_id=$1", [id]);
    if (!ex) { await createOrder(db, me, id, { product_name: s(f, "product_name"), supplier_name: s(f, "supplier_name"), quantity: s(f, "quantity"), delivery_date: s(f, "delivery_date"), note: s(f, "note") }); return; }
    if (!["admin", "ops"].includes(me.role)) throw new PermissionError("x");
    await db.query("UPDATE product_orders SET product_name=$2, supplier_name=$3, quantity=$4, status=$5, delivery_date=$6, docs_checked=$7, note=$8 WHERE id=$1", [ex.id, s(f, "product_name"), s(f, "supplier_name"), s(f, "quantity"), s(f, "status") || "requested", s(f, "delivery_date") || null, b(f, "docs_checked"), s(f, "note")]);
    await audit(db, me.id, "update", "product_order", ex.id);
  });
}
export async function addFollowUp(f: FormData) {
  const me = await requireUser(); const db = await getDb(); const id = Number(s(f, "case_id"));
  return guarded(id, async () => {
    if (!["admin", "ops", "field", "engineer"].includes(me.role)) throw new PermissionError("x");
    const done = b(f, "done");
    await db.query("INSERT INTO follow_ups(case_id, kind, due_at, done_at, note, farmer_feedback, done_by) VALUES ($1,$2,$3,$4,$5,$6,$7)", [id, s(f, "kind") || "call", s(f, "due_at") || null, done ? new Date() : null, s(f, "note"), s(f, "farmer_feedback"), done ? me.id : null]);
    await audit(db, me.id, "create", "follow_up", id);
  });
}
export async function markFollowUpDone(f: FormData) {
  const me = await requireUser(); const db = await getDb(); const id = Number(s(f, "case_id"));
  return guarded(id, async () => { await db.query("UPDATE follow_ups SET done_at=now(), done_by=$2 WHERE id=$1 AND case_id=$3", [Number(s(f, "fu_id")), me.id, id]); });
}
export async function addIssue(f: FormData) {
  const me = await requireUser(); const db = await getDb(); const id = Number(s(f, "case_id"));
  return guarded(id, async () => {
    await db.query("INSERT INTO issues(case_id, kind, critical, description) VALUES ($1,$2,$3,$4)", [id, s(f, "kind") || "other", b(f, "critical"), s(f, "description")]);
    await audit(db, me.id, "create", "issue", id);
  });
}
export async function closeIssue(f: FormData) {
  const me = await requireUser(); const db = await getDb(); const id = Number(s(f, "case_id"));
  return guarded(id, async () => {
    if (!["admin", "ops", "engineer"].includes(me.role)) throw new PermissionError("x");
    if (!s(f, "disposition")) throw new GateError(["كتابة التصرف في المشكلة"]);
    await db.query("UPDATE issues SET status='closed', closed_at=now(), disposition=$2 WHERE id=$1 AND case_id=$3", [Number(s(f, "issue_id")), s(f, "disposition"), id]);
    await audit(db, me.id, "close", "issue", Number(s(f, "issue_id")));
  });
}

export async function setLang(f: FormData) {
  (await cookies()).set("lang", String(f.get("lang")) === "ar" ? "ar" : "en", { path: "/", maxAge: 365 * 86400, sameSite: "lax" });
  revalidatePath("/", "layout");
}

export async function resetUserPassword(f: FormData) {
  const me = await requireUser(); if (me.role !== "admin") redirect("/admin");
  const { resetPassword, UserAdminError } = await import("@/lib/users");
  try { await resetPassword(await getDb(), me.id, Number(s(f, "user_id")), String(f.get("password") ?? "")); }
  catch (e) { if (e instanceof UserAdminError) redirect(`/users?err=${encodeURIComponent(e.message)}`); throw e; }
  redirect("/users?ok=1");
}
export async function toggleUserActive(f: FormData) {
  const me = await requireUser(); if (me.role !== "admin") redirect("/admin");
  const { setActive, UserAdminError } = await import("@/lib/users");
  try { await setActive(await getDb(), me.id, Number(s(f, "user_id")), s(f, "active") === "1"); }
  catch (e) { if (e instanceof UserAdminError) redirect(`/users?err=${encodeURIComponent(e.message)}`); throw e; }
  redirect("/users");
}

export async function submitRequest(f: FormData) {
  if (s(f, "website")) redirect("/"); // honeypot: bots fill the hidden field
  const { createRequest, RequestError } = await import("@/lib/requests");
  const db = await getDb();
  let token: string;
  try {
    ({ token } = await createRequest(db, { name: s(f, "name"), phone: s(f, "phone"), governorate: s(f, "governorate"), village: s(f, "village"), area_feddan: s(f, "area_feddan"), crop: s(f, "crop"), irrigation: s(f, "irrigation"), concern: s(f, "concern"), consent: b(f, "consent"), lang: s(f, "lang") }));
  } catch (e) {
    if (e instanceof RequestError) redirect(`/request?err=${e.field}`);
    throw e;
  }
  redirect(`/request/done?t=${token}`);
}

export async function convertRequestAction(f: FormData) {
  const me = await requireUser(); if (me.role !== "admin" && me.role !== "ops") redirect("/admin");
  const { convertRequest } = await import("@/lib/requests");
  const id = await convertRequest(await getDb(), me.id, Number(s(f, "id")));
  redirect(`/cases/${id}`);
}

export async function setRequestStatus(f: FormData) {
  const me = await requireUser(); if (me.role !== "admin" && me.role !== "ops") redirect("/admin");
  const st = s(f, "status"); if (!["new", "contacted", "closed"].includes(st)) redirect("/admin");
  await (await getDb()).query("UPDATE farm_requests SET status=$2 WHERE id=$1 AND case_id IS NULL", [Number(s(f, "id")), st]);
  revalidatePath("/admin"); redirect("/admin");
}
