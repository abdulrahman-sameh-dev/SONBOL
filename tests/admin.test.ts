import test from "node:test";
import assert from "node:assert/strict";
import { PGlite } from "@electric-sql/pglite";
import { migrate } from "../src/lib/db.ts";
import { resetPassword, setActive, UserAdminError } from "../src/lib/users.ts";
import { verifyPassword } from "../src/lib/auth.ts";
import { computeKpis } from "../src/lib/kpi.ts";
import { toCsv, csvCell } from "../src/lib/csv.ts";

async function mem() {
  const lite = new PGlite();
  const db = { query: async (s: string, p?: any[]) => (await lite.query(s, p)).rows as any[], exec: async (s: string) => { await lite.exec(s); }, close: async () => {} };
  await migrate(db); return db;
}
test("admin: reset password and deactivate with guards", async () => {
  const db = await mem();
  const ids: number[] = [];
  for (const [n, r] of [["a1", "admin"], ["o1", "ops"]]) ids.push((await db.query("INSERT INTO users(name,email,password_hash,role) VALUES ($1,$2,'x',$3) RETURNING id", [n, n + "@x", r]))[0].id);
  await assert.rejects(resetPassword(db, ids[0], ids[1], "short"), UserAdminError);
  await resetPassword(db, ids[0], ids[1], "a-long-password");
  const [u] = await db.query("SELECT password_hash FROM users WHERE id=$1", [ids[1]]);
  assert.ok(verifyPassword("a-long-password", u.password_hash));
  await assert.rejects(setActive(db, ids[0], ids[0], false), UserAdminError); // not yourself
  await setActive(db, ids[0], ids[1], false);
  assert.equal((await db.query("SELECT active FROM users WHERE id=$1", [ids[1]]))[0].active, false);
  await setActive(db, ids[0], ids[1], true);
  // a second admin cannot deactivate the only other admin if that leaves zero: here a1 is last admin, a2 tries nothing
  const a2 = (await db.query("INSERT INTO users(name,email,password_hash,role) VALUES ('a2','a2@x','x','admin') RETURNING id"))[0].id;
  await setActive(db, a2, ids[0], false); // ok, a2 remains
  await assert.rejects(setActive(db, ids[1], a2, false), UserAdminError); // ops user cannot be the actor here? actor is another id; a2 is now last admin
});
test("KPIs are null/zero on empty data and computed from timestamps", async () => {
  const db = await mem();
  let k = await computeKpis(db);
  assert.equal(k.cases_total, 0); assert.equal(k.lab_turnaround_days, null); assert.equal(k.approval_rate_pct, null);
  const [{ id: farm }] = await db.query("INSERT INTO farms(code, owner_name) VALUES ('F','x') RETURNING id");
  const [{ id: plot }] = await db.query("INSERT INTO plots(farm_id, code) VALUES ($1,'P') RETURNING id", [farm]);
  const [{ id: c }] = await db.query("INSERT INTO cases(code,farm_id,plot_id,status_token,created_at) VALUES ('C',$1,$2,'t', now() - interval '10 days') RETURNING id", [farm, plot]);
  const [{ id: s }] = await db.query("INSERT INTO samples(case_id,sample_code,dispatched_at) VALUES ($1,'S', now() - interval '6 days') RETURNING id", [c]);
  await db.query("INSERT INTO lab_reports(case_id,sample_id,created_at) VALUES ($1,$2, now() - interval '4 days')", [c, s]);
  await db.query("INSERT INTO case_gates(case_id,gate,passed_at) VALUES ($1,'G2', now() - interval '4 days'), ($1,'G3', now() - interval '3 days')", [c]);
  await db.query("INSERT INTO recommendations(case_id,version,status) VALUES ($1,1,'approved'), ($1,2,'submitted')", [c]);
  k = await computeKpis(db);
  assert.equal(k.cases_total, 1);
  assert.equal(Math.round(k.lab_turnaround_days!), 2);
  assert.equal(Math.round(k.recommendation_turnaround_days!), 1);
  assert.equal(k.approval_rate_pct, 50);
  assert.equal(k.traceability_complete_pct, 0);
});
test("CSV escaping and formula injection guard", () => {
  assert.equal(csvCell("=1+1"), "'=1+1");
  assert.equal(csvCell('a,"b"'), '"a,""b"""');
  assert.ok(toCsv([{ a: 1, b: "x" }]).startsWith("\uFEFFa,b\r\n1,x"));
});
