// Creates the first admin from env vars. No fake farms, results or numbers are created.
import { openDb, migrate } from "../src/lib/db.ts";
import { hashPassword } from "../src/lib/auth.ts";
async function main() {
  const email = process.env.ADMIN_EMAIL, pw = process.env.ADMIN_PASSWORD;
  if (!email || !pw || pw.length < 10) throw new Error("Set ADMIN_EMAIL and ADMIN_PASSWORD (10+ chars)");
  const db = await openDb();
  await migrate(db);
  await db.query("INSERT INTO users(name,email,password_hash,role) VALUES ($1,$2,$3,'admin') ON CONFLICT (email) DO NOTHING", [process.env.ADMIN_NAME || "Admin", email.toLowerCase(), hashPassword(pw)]);
  console.log("admin ready:", email);
  await db.close();
}
main().catch((e) => { console.error(e); process.exit(1); });
