import type { Db } from "./db";
import { audit } from "./db";
import { hashPassword } from "./auth";

export class UserAdminError extends Error {}
export const MIN_PASSWORD = 10;

export async function resetPassword(db: Db, adminId: number, userId: number, newPassword: string) {
  if (newPassword.length < MIN_PASSWORD) throw new UserAdminError("كلمة المرور قصيرة");
  const rows = await db.query("UPDATE users SET password_hash=$2 WHERE id=$1 RETURNING id", [userId, hashPassword(newPassword)]);
  if (!rows.length) throw new UserAdminError("المستخدم غير موجود");
  await audit(db, adminId, "reset_password", "user", userId);
}

export async function setActive(db: Db, adminId: number, userId: number, active: boolean) {
  if (!active) {
    if (userId === adminId) throw new UserAdminError("لا يمكنك تعطيل حسابك");
    const [u] = await db.query("SELECT role FROM users WHERE id=$1", [userId]);
    if (u?.role === "admin") {
      const [{ n }] = await db.query("SELECT count(*)::int n FROM users WHERE role='admin' AND active AND id<>$1", [userId]);
      if (n < 1) throw new UserAdminError("لا يمكن تعطيل آخر أدمن");
    }
  }
  await db.query("UPDATE users SET active=$2 WHERE id=$1", [userId, active]);
  await audit(db, adminId, active ? "activate" : "deactivate", "user", userId);
}
