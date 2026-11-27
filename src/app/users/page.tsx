import Link from "next/link";
import { redirect } from "next/navigation";
import { getDb } from "@/lib/db";
import { requireUser } from "@/lib/session";
import { addUser } from "../actions";
export const dynamic = "force-dynamic";
export default async function Users() {
  const me = await requireUser(); if (me.role !== "admin") redirect("/");
  const users = await (await getDb()).query("SELECT id, name, email, role, active FROM users ORDER BY id");
  return (<><header><Link href="/">← الحالات</Link><b>المستخدمون</b></header><main>
    <section><table><tbody>{users.map((u) => <tr key={u.id}><td>{u.name}</td><td>{u.email}</td><td>{u.role}</td></tr>)}</tbody></table></section>
    <section><h2>مستخدم جديد</h2><form action={addUser}><label>الاسم<input name="name" required /></label><label>البريد<input name="email" type="email" required /></label>
      <label>كلمة المرور<input name="password" type="password" minLength={10} required /></label>
      <label>الدور<select name="role"><option value="ops">ops (عمليات)</option><option value="field">field (ميداني)</option><option value="engineer">engineer (مهندس)</option><option value="admin">admin</option></select></label><button>إضافة</button></form></section></main></>);
}
