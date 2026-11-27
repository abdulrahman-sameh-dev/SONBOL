import test from "node:test";
import assert from "node:assert/strict";
import { openDb, migrate } from "../src/lib/db.ts";
import { PGlite } from "@electric-sql/pglite";
import { createCase, passGate, saveRecommendationDraft, submitRecommendation, createOrder, GateError, PermissionError, loadSnapshot } from "../src/lib/cases.ts";
import { REC_SECTIONS_TO_WRITE } from "../src/lib/gates.ts";

async function mem() {
  const lite = new PGlite();
  const db = { query: async (s: string, p?: any[]) => (await lite.query(s, p)).rows as any[], exec: async (s: string) => { await lite.exec(s); }, close: async () => {} };
  await migrate(db);
  return db;
}

test("full case flow G1..G6 with the G3 hard gate", async () => {
  const db = await mem();
  const mk = async (name: string, role: string) => (await db.query("INSERT INTO users(name,email,password_hash,role) VALUES ($1,$2,'x',$3) RETURNING id", [name, name + "@x", role]))[0].id as number;
  const ops = { id: await mk("ops", "ops"), role: "ops" as const };
  const eng = { id: await mk("eng", "engineer"), role: "engineer" as const };
  const eng2 = { id: await mk("eng2", "engineer"), role: "engineer" as const };
  const [{ id: farm }] = await db.query("INSERT INTO farms(code, owner_name) VALUES ('F-1','x') RETURNING id");
  const [{ id: plot }] = await db.query("INSERT INTO plots(farm_id, code) VALUES ($1,'P-1') RETURNING id", [farm]);
  const c = await createCase(db, ops, farm, plot, "standard");

  await assert.rejects(passGate(db, ops, c, "G1"), GateError);
  await db.query("INSERT INTO samples(case_id, sample_code, collected_at, lab_name, identity_ok, custody_ok, lab_accepted) VALUES ($1,'S-1',now(),'Lab',true,true,true)", [c]);
  await passGate(db, ops, c, "G1");
  const [{ id: sid }] = await db.query("SELECT id FROM samples WHERE case_id=$1", [c]);
  await db.query("INSERT INTO lab_reports(case_id, sample_id, results, right_sample, tests_complete, units_checked) VALUES ($1,$2,'N=1',true,true,true)", [c, sid]);
  await passGate(db, ops, c, "G2");

  // ops cannot approve, and no order is possible before G3
  await assert.rejects(passGate(db, ops, c, "G3"), PermissionError);
  await assert.rejects(createOrder(db, ops, c, { product_name: "p" }), GateError);

  const sections = Object.fromEntries(REC_SECTIONS_TO_WRITE.map((s) => [s, "text"]));
  await saveRecommendationDraft(db, eng, c, sections);
  await submitRecommendation(db, eng, c);
  await assert.rejects(passGate(db, eng, c, "G3"), GateError); // preparer cannot self-approve
  await passGate(db, eng2, c, "G3");
  assert.equal((await loadSnapshot(db, c)).recommendation?.status, "approved");

  await createOrder(db, ops, c, { product_name: "compost" });
  await db.query("UPDATE product_orders SET docs_checked=true, status='confirmed' WHERE case_id=$1", [c]);
  await passGate(db, ops, c, "G4");
  await passGate(db, ops, c, "G5");
  await assert.rejects(passGate(db, ops, c, "G6"), GateError);
  await db.query("INSERT INTO follow_ups(case_id, kind, done_at) VALUES ($1,'visit',now())", [c]);
  await passGate(db, ops, c, "G6");
  const [row] = await db.query("SELECT closed_at FROM cases WHERE id=$1", [c]);
  assert.ok(row.closed_at);
});
