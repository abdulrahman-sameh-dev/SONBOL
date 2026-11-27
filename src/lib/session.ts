import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getDb } from "./db";
import { readSession, type SessionUser } from "./auth";

export async function getUser(): Promise<SessionUser | null> {
  const uid = readSession((await cookies()).get("sonbol_session")?.value);
  if (!uid) return null;
  const rows = await (await getDb()).query<SessionUser>("SELECT id, name, email, role FROM users WHERE id=$1 AND active", [uid]);
  return rows[0] ?? null;
}
export async function requireUser(): Promise<SessionUser> {
  const u = await getUser();
  if (!u) redirect("/login");
  return u;
}
