import { openDb, migrate } from "../src/lib/db.ts";
async function main() {
  const db = await openDb();
  await migrate(db);
  console.log("migrations applied");
  await db.close();
}
main().catch((e) => { console.error(e); process.exit(1); });
