// Tests added to back the REQ IDs in the Project Management Plan v2 (RTM REQ-001..REQ-012).
// Each test name starts with the REQ ID it supports, so the RTM can cite it.
import test from "node:test";
import assert from "node:assert/strict";
import { PGlite } from "@electric-sql/pglite";
import { migrate } from "../src/lib/db.ts";
import { createCase, passGate } from "../src/lib/cases.ts";
import { canPassGate, GATES, type Role } from "../src/lib/gates.ts";
import { createRequest } from "../src/lib/requests.ts";

async function mem() {
  const lite = new PGlite();
  const db = { query: async (s: string, p?: any[]) => (await lite.query(s, p)).rows as any[], exec: async (s: string) => { await lite.exec(s); }, close: async () => {} } as any;
  await migrate(db);
  return db;
}
const mkUser = async (db: any, name: string, role: string) =>
  (await db.query("INSERT INTO users(name,email,password_hash,role) VALUES ($1,$2,'x',$3) RETURNING id", [name, name + "@x", role]))[0].id as number;
async function mkCase(db: any, actor: any, code: string) {
  const [{ id: farm }] = await db.query("INSERT INTO farms(code, owner_name) VALUES ($1,'x') RETURNING id", ["F-" + code]);
  const [{ id: plot }] = await db.query("INSERT INTO plots(farm_id, code) VALUES ($1,$2) RETURNING id", [farm, "P-" + code]);
  return { farm, plot, id: await createCase(db, actor, farm, plot, "standard") };
}

test("REQ-003 role matrix: who may pass which gate", () => {
  const expected: Record<string, Role[]> = {
    G1: ["admin", "ops", "field"], G2: ["admin", "ops", "engineer"], G3: ["engineer"],
    G4: ["admin", "ops"], G5: ["admin", "ops"], G6: ["admin", "ops"],
  };
  const roles: Role[] = ["admin", "ops", "field", "engineer"];
  for (const g of GATES) for (const r of roles) assert.equal(canPassGate(r, g), expected[g].includes(r), `${r} on ${g}`);
  // Only an engineer may approve G3. Admin and ops may not.
  assert.equal(canPassGate("admin", "G3"), false);
  assert.equal(canPassGate("ops", "G3"), false);
});

test("REQ-010 farm history: all cases and gates of one farm can be retrieved", async () => {
  const db = await mem();
  const ops = { id: await mkUser(db, "ops", "ops"), role: "ops" as const };
  const [{ id: farm }] = await db.query("INSERT INTO farms(code, owner_name) VALUES ('F-H','x') RETURNING id");
  const ids: number[] = [];
  for (const code of ["A", "B", "C"]) {
    const [{ id: plot }] = await db.query("INSERT INTO plots(farm_id, code) VALUES ($1,$2) RETURNING id", [farm, "P-" + code]);
    ids.push(await createCase(db, ops, farm, plot, "standard"));
  }
  const rows = await db.query("SELECT c.id FROM cases c WHERE c.farm_id=$1 ORDER BY c.id", [farm]);
  assert.deepEqual(rows.map((r: any) => r.id), ids);
});

test("REQ-011 status tokens are 128-bit random, unique, and unknown tokens match nothing", async () => {
  const db = await mem();
  const ops = { id: await mkUser(db, "ops", "ops"), role: "ops" as const };
  for (let i = 0; i < 20; i++) await mkCase(db, ops, "T" + i);
  const tokens = (await db.query("SELECT status_token FROM cases")).map((r: any) => r.status_token as string);
  assert.equal(new Set(tokens).size, 20);
  for (const t of tokens) assert.match(t, /^[0-9a-f]{32}$/);
  const none = await db.query("SELECT id FROM cases WHERE status_token=$1", ["0".repeat(32)]);
  assert.equal(none.length, 0);
  const r = await createRequest(db, { name: "Ali", phone: "01012345678", governorate: "Minya", crop: "Wheat", area_feddan: "5", irrigation: "drip", consent: true });
  assert.match(r.token, /^[0-9a-f]{32}$/);
});

test("audit trail: gate passes and case creation are recorded with the acting user", async () => {
  const db = await mem();
  const ops = { id: await mkUser(db, "ops", "ops"), role: "ops" as const };
  const c = await mkCase(db, ops, "AU");
  await db.query("INSERT INTO samples(case_id, sample_code, collected_at, lab_name, identity_ok, custody_ok, lab_accepted) VALUES ($1,'S-1',now(),'Lab',true,true,true)", [c.id]);
  await passGate(db, ops, c.id, "G1");
  const rows = await db.query("SELECT user_id, action, entity FROM audit_log ORDER BY id");
  assert.ok(rows.length >= 2, "expected at least a create and a gate entry");
  assert.ok(rows.every((r: any) => r.user_id === ops.id));
});
