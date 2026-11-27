import type { Db } from "./db";
import { audit } from "./db";
import { checkGate, canPassGate, type CaseSnapshot, type Gate, type RecSection, type Role, GATES } from "./gates";
import crypto from "node:crypto";

export interface Actor { id: number; role: Role }
export class GateError extends Error { constructor(public missing: string[], msg = "gate not satisfied") { super(msg); } }
export class PermissionError extends Error {}

export async function loadSnapshot(db: Db, caseId: number): Promise<CaseSnapshot> {
  const [gates, samples, reports, recs, orders, fus, issues] = await Promise.all([
    db.query<{ gate: Gate }>("SELECT gate FROM case_gates WHERE case_id=$1", [caseId]),
    db.query("SELECT * FROM samples WHERE case_id=$1 ORDER BY id DESC LIMIT 1", [caseId]),
    db.query("SELECT id, right_sample, tests_complete, units_checked, results, file_name FROM lab_reports WHERE case_id=$1 ORDER BY id DESC LIMIT 1", [caseId]),
    db.query("SELECT * FROM recommendations WHERE case_id=$1 AND status<>'superseded' ORDER BY version DESC LIMIT 1", [caseId]),
    db.query("SELECT * FROM product_orders WHERE case_id=$1 ORDER BY id DESC LIMIT 1", [caseId]),
    db.query("SELECT done_at FROM follow_ups WHERE case_id=$1", [caseId]),
    db.query("SELECT critical FROM issues WHERE case_id=$1 AND status='open'", [caseId]),
  ]);
  const s = samples[0], r = reports[0], rec = recs[0], o = orders[0];
  return {
    passed: gates.map((g) => g.gate),
    sample: s && { identity_ok: s.identity_ok, custody_ok: s.custody_ok, lab_accepted: s.lab_accepted, sample_code: s.sample_code, lab_name: s.lab_name, collected_at: s.collected_at },
    labReport: r && { right_sample: r.right_sample, tests_complete: r.tests_complete, units_checked: r.units_checked, hasFile: !!r.file_name, results: r.results },
    recommendation: rec && { status: rec.status, sections: rec.sections, prepared_by: rec.prepared_by },
    order: o ? { docs_checked: o.docs_checked, status: o.status } : null,
    followUps: fus.map((f) => ({ done: !!f.done_at })),
    openIssues: issues.map((i) => ({ critical: i.critical })),
  };
}

export async function createCase(db: Db, actor: Actor, farmId: number, plotId: number, pkg: "basic" | "standard" | "premium") {
  if (!["admin", "ops"].includes(actor.role)) throw new PermissionError("ops/admin only");
  const [{ n }] = await db.query<{ n: number }>("SELECT count(*)::int AS n FROM cases");
  const code = `C-${String(n + 1).padStart(4, "0")}`;
  const [row] = await db.query<{ id: number }>(
    "INSERT INTO cases(code, farm_id, plot_id, package, status_token, created_by) VALUES ($1,$2,$3,$4,$5,$6) RETURNING id",
    [code, farmId, plotId, pkg, crypto.randomBytes(16).toString("hex"), actor.id],
  );
  await audit(db, actor.id, "create", "case", row.id, { code });
  return row.id;
}

export async function passGate(db: Db, actor: Actor, caseId: number, gate: Gate, note?: string, allowSelfApproval = process.env.ALLOW_SELF_APPROVAL === "true") {
  if (!canPassGate(actor.role, gate)) throw new PermissionError(`role ${actor.role} cannot pass ${gate}`);
  const snap = await loadSnapshot(db, caseId);
  if (snap.passed.includes(gate)) return;
  const res = checkGate(gate, snap, { approverId: actor.id, allowSelfApproval });
  if (!res.ok) throw new GateError(res.missing);
  await db.query("INSERT INTO case_gates(case_id, gate, passed_by, note) VALUES ($1,$2,$3,$4)", [caseId, gate, actor.id, note ?? null]);
  if (gate === "G3") {
    await db.query("UPDATE recommendations SET status='approved', approved_by=$2, approved_at=now() WHERE case_id=$1 AND status='submitted'", [caseId, actor.id]);
  }
  if (gate === "G6") await db.query("UPDATE cases SET closed_at=now() WHERE id=$1", [caseId]);
  await audit(db, actor.id, "pass_gate", "case", caseId, { gate });
}

export async function saveRecommendationDraft(db: Db, actor: Actor, caseId: number, sections: Partial<Record<RecSection, string>>) {
  if (!["engineer", "admin"].includes(actor.role)) throw new PermissionError("engineer only");
  const snap = await loadSnapshot(db, caseId);
  if (snap.passed.includes("G3")) throw new PermissionError("approved recommendation is locked; create a new version");
  const [cur] = await db.query("SELECT * FROM recommendations WHERE case_id=$1 AND status IN ('draft','submitted') ORDER BY version DESC LIMIT 1", [caseId]);
  if (cur) {
    await db.query("UPDATE recommendations SET sections=$2, status='draft', prepared_by=$3 WHERE id=$1", [cur.id, JSON.stringify(sections), actor.id]);
    await audit(db, actor.id, "update", "recommendation", cur.id);
    return cur.id as number;
  }
  const [{ v }] = await db.query<{ v: number }>("SELECT COALESCE(max(version),0)+1 AS v FROM recommendations WHERE case_id=$1", [caseId]);
  const [row] = await db.query<{ id: number }>("INSERT INTO recommendations(case_id, version, sections, prepared_by) VALUES ($1,$2,$3,$4) RETURNING id", [caseId, v, JSON.stringify(sections), actor.id]);
  await audit(db, actor.id, "create", "recommendation", row.id);
  return row.id;
}

export async function submitRecommendation(db: Db, actor: Actor, caseId: number) {
  if (!["engineer", "admin"].includes(actor.role)) throw new PermissionError("engineer only");
  await db.query("UPDATE recommendations SET status='submitted' WHERE case_id=$1 AND status='draft'", [caseId]);
  await audit(db, actor.id, "submit", "recommendation", caseId);
}

// A new version after approval: the old approved one is superseded, and G3 must be passed again.
export async function reviseRecommendation(db: Db, actor: Actor, caseId: number) {
  if (actor.role !== "engineer") throw new PermissionError("engineer only");
  const [cur] = await db.query("SELECT * FROM recommendations WHERE case_id=$1 AND status='approved' ORDER BY version DESC LIMIT 1", [caseId]);
  if (!cur) return;
  await db.query("UPDATE recommendations SET status='superseded' WHERE id=$1", [cur.id]);
  await db.query("INSERT INTO recommendations(case_id, version, sections, prepared_by) VALUES ($1,$2,$3,$4)", [caseId, cur.version + 1, JSON.stringify(cur.sections), actor.id]);
  await db.query("DELETE FROM case_gates WHERE case_id=$1 AND gate IN ('G3','G4','G5','G6')", [caseId]);
  await audit(db, actor.id, "revise", "recommendation", cur.id);
}

export async function createOrder(db: Db, actor: Actor, caseId: number, o: { product_name: string; supplier_name?: string; quantity?: string; delivery_date?: string; note?: string }) {
  if (!["admin", "ops"].includes(actor.role)) throw new PermissionError("ops/admin only");
  const snap = await loadSnapshot(db, caseId);
  if (!snap.passed.includes("G3")) throw new GateError(["G3 لم تتحقق (لا طلب قبل اعتماد التوصية)"]);
  const [row] = await db.query<{ id: number }>(
    "INSERT INTO product_orders(case_id, product_name, supplier_name, quantity, delivery_date, note) VALUES ($1,$2,$3,$4,$5,$6) RETURNING id",
    [caseId, o.product_name, o.supplier_name ?? null, o.quantity ?? null, o.delivery_date || null, o.note ?? null],
  );
  await audit(db, actor.id, "create", "product_order", row.id);
  return row.id;
}

export { GATES };
