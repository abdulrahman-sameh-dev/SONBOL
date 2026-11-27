import { getT } from "@/lib/i18n";
import LangSwitch from "@/app/LangSwitch";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getDb } from "@/lib/db";
import { requireUser } from "@/lib/session";
import { addUser } from "../actions";
export const dynamic = "force-dynamic";
export default async function Users() {
  const me = await requireUser(); const t = await getT(); if (me.role !== "admin") redirect("/");
  const users = await (await getDb()).query("SELECT id, name, email, role, active FROM users ORDER BY id");
  return (<><header><Link href="/">← {t("الحالات")}</Link><b>{t("المستخدمون")}</b><LangSwitch /></header><main>
    <section><table><tbody>{users.map((u) => <tr key={u.id}><td>{u.name}</td><td>{u.email}</td><td>{u.role}</td></tr>)}</tbody></table></section>
    <section><h2>{t("مستخدم جديد")}</h2><form action={addUser}><label>{t("الاسم")}<input name="name" required /></label><label>{t("البريد")}<input name="email" type="email" required /></label>
      <label>{t("كلمة المرور")}<input name="password" type="password" minLength={10} required /></label>
      <label>{t("الدور")}<select name="role"><option value="ops">ops ({t("عمليات")})</option><option value="field">field ({t("ميداني")})</option><option value="engineer">engineer ({t("مهندس")})</option><option value="admin">admin</option></select></label><button>{t("إضافة")}</button></form></section></main></>);
}
