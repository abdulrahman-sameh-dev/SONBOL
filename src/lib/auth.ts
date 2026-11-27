import crypto from "node:crypto";
import type { Role } from "./gates";

export function hashPassword(pw: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  return `${salt}:${crypto.scryptSync(pw, salt, 32).toString("hex")}`;
}
export function verifyPassword(pw: string, stored: string): boolean {
  const [salt, hash] = stored.split(":");
  if (!salt || !hash) return false;
  const a = Buffer.from(crypto.scryptSync(pw, salt, 32).toString("hex"));
  const b = Buffer.from(hash);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

const secret = () => {
  const s = process.env.SESSION_SECRET;
  if (!s && process.env.NODE_ENV === "production") throw new Error("SESSION_SECRET is required in production");
  return s || "dev-only-secret";
};
const sign = (v: string) => crypto.createHmac("sha256", secret()).update(v).digest("hex");

export function makeSession(uid: number, days = 7): string {
  const exp = Date.now() + days * 86400_000;
  const body = `${uid}.${exp}`;
  return `${body}.${sign(body)}`;
}
export function readSession(token: string | undefined): number | null {
  if (!token) return null;
  const [uid, exp, sig] = token.split(".");
  if (!uid || !exp || !sig) return null;
  const good = sign(`${uid}.${exp}`);
  if (sig.length !== good.length || !crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(good))) return null;
  if (Number(exp) < Date.now()) return null;
  return Number(uid);
}
export interface SessionUser { id: number; name: string; email: string; role: Role }
