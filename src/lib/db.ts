// Thin DB layer. Host (Neon, Supabase, local) is chosen only by DATABASE_URL.
// Without DATABASE_URL we use embedded Postgres (PGlite) for local dev and tests.
import fs from "node:fs";
import path from "node:path";

export interface Db {
  query<T = any>(sql: string, params?: any[]): Promise<T[]>;
  exec(sql: string): Promise<void>;
  close(): Promise<void>;
}

async function openPg(url: string): Promise<Db> {
  const { Pool } = await import("pg");
  const pool = new Pool({ connectionString: url, max: 3, ssl: /localhost|127\.0\.0\.1/.test(url) ? undefined : { rejectUnauthorized: false } });
  return {
    async query(sql, params) { return (await pool.query(sql, params)).rows; },
    async exec(sql) { await pool.query(sql); },
    async close() { await pool.end(); },
  };
}

async function openLite(dir?: string): Promise<Db> {
  const { PGlite } = await import("@electric-sql/pglite");
  const lite = dir ? new PGlite(dir) : new PGlite();
  return {
    async query(sql, params) { return (await lite.query(sql, params)).rows as any[]; },
    async exec(sql) { await lite.exec(sql); },
    async close() { await lite.close(); },
  };
}

export async function migrate(db: Db, dir = path.join(process.cwd(), "migrations")) {
  await db.exec("CREATE TABLE IF NOT EXISTS schema_migrations (name TEXT PRIMARY KEY, applied_at TIMESTAMPTZ NOT NULL DEFAULT now())");
  const done = new Set((await db.query<{ name: string }>("SELECT name FROM schema_migrations")).map((r) => r.name));
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith(".sql")).sort()) {
    if (done.has(f)) continue;
    let sql = fs.readFileSync(path.join(dir, f), "utf8");
    sql = sql.replace(/CREATE TABLE schema_migrations[^;]*;/, "");
    await db.exec(sql);
    await db.query("INSERT INTO schema_migrations(name) VALUES ($1)", [f]);
  }
}

export async function openDb(url = process.env.DATABASE_URL): Promise<Db> {
  if (url) return openPg(url);
  const db = await openLite(path.join(process.cwd(), ".pglite"));
  await migrate(db);
  return db;
}

const g = globalThis as unknown as { __sonbolDb?: Promise<Db> };
export function getDb(): Promise<Db> {
  return (g.__sonbolDb ??= openDb());
}
export async function audit(db: Db, userId: number | null, action: string, entity: string, entityId: number | null, detail: unknown = {}) {
  await db.query("INSERT INTO audit_log(user_id, action, entity, entity_id, detail) VALUES ($1,$2,$3,$4,$5)", [userId, action, entity, entityId, JSON.stringify(detail)]);
}
