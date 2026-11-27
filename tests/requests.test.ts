import test from "node:test";
import assert from "node:assert/strict";
import { PGlite } from "@electric-sql/pglite";
import { migrate } from "../src/lib/db.ts";
import { createRequest, convertRequest, RequestError } from "../src/lib/requests.ts";

async function mem() {
  const lite = new PGlite();
  const db = { query: async (s: string, p?: any[]) => (await lite.query(s, p)).rows as any[], exec: async (s: string) => { await lite.exec(s); }, close: async () => {} } as any;
  await migrate(db); return db;
}
const ok = { name: "Ahmed", phone: "٠١٠١٢٣٤٥٦٧٨٩", governorate: "Minya", crop: "Wheat", area_feddan: "5", irrigation: "drip", consent: true };
test("public request: validation, rate limit, conversion", async () => {
  const db = await mem();
  await assert.rejects(createRequest(db, { ...ok, consent: false }), (e: any) => e instanceof RequestError && e.field === "consent");
  await assert.rejects(createRequest(db, { ...ok, phone: "abc" }), (e: any) => e.field === "phone");
  await assert.rejects(createRequest(db, { ...ok, area_feddan: "-1" }), (e: any) => e.field === "area_feddan");
  const r = await createRequest(db, ok);
  assert.match(r.token, /^[0-9a-f]{32}$/);
  const [row] = await db.query("SELECT phone FROM farm_requests");
  assert.equal(row.phone, "010123456789");
  await createRequest(db, ok); await createRequest(db, ok);
  await assert.rejects(createRequest(db, ok), (e: any) => e.field === "rate");
  // farmer request creates a back-office case right away (created_by NULL)
  const [r1] = await db.query("SELECT id, case_id FROM farm_requests ORDER BY id LIMIT 1");
  assert.ok(r1.case_id);
  const [c] = await db.query("SELECT created_by, plot_id, farm_id FROM cases WHERE id=$1", [r1.case_id]);
  assert.equal(c.created_by, null);
  assert.equal(await convertRequest(db, null, r1.id), r1.case_id);
});
