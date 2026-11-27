import Brand from "@/app/Brand";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getDb } from "@/lib/db";
import { requireUser } from "@/lib/session";
import { addUser, resetUserPassword, toggleUserActive } from "../actions";
import { getT } from "@/lib/i18n";
import LangSwitch from "@/app/LangSwitch";
export const dynamic = "force-dynamic";
export default async function Users({ searchParams }: { searchParams: Promise<{ err?: string; ok?: string }> }) {
  const me = await requireUser(); const t = await getT(); if (me.role !== "admin") redirect("/admin");
  const { err, ok } = await searchParams;
  const users = await (await getDb()).query("SELECT id, name, email, role, active FROM users ORDER BY id");
  return (<><header><Brand name="" href="/admin" /><Link href="/admin">← {t("الحالات")}</Link><b>{t("المستخدمون")}</b><LangSwitch /></header><main>
    {err && <div className="err">{t(err)}</div>}{ok && <div className="chip ok">{t("تم تغيير كلمة المرور")}</div>}
    <section><table><thead><tr><th>{t("الاسم")}</th><th>{t("البريد")}</th><th>{t("الدور")}</th><th>{t("الحالة")}</th><th>{t("كلمة مرور جديدة")}</th><th></th></tr></thead><tbody>{users.map((u) => <tr key={u.id}>
      <td>{u.name}</td><td>{u.email}</td><td>{u.role}</td><td>{u.active ? t("نشط") : t("معطل")}</td>
      <td><form action={resetUserPassword}><input type="hidden" name="user_id" value={u.id} /><input name="password" type="password" minLength={10} required placeholder={t("10 أحرف على الأقل")} /><button className="alt">{t("تغيير")}</button></form></td>
      <td>{u.id !== me.id && <form action={toggleUserActive}><input type="hidden" name="user_id" value={u.id} /><input type="hidden" name="active" value={u.active ? "0" : "1"} /><button className="alt">{u.active ? t("تعطيل") : t("تفعيل")}</button></form>}</td></tr>)}</tbody></table></section>
    <section><h2>{t("مستخدم جديد")}</h2><form action={addUser}><label>{t("الاسم")}<input name="name" required /></label><label>{t("البريد")}<input name="email" type="email" required /></label>
      <label>{t("كلمة المرور")}<input name="password" type="password" minLength={10} required /></label>
      <label>{t("الدور")}<select name="role"><option value="ops">ops ({t("عمليات")})</option><option value="field">field ({t("ميداني")})</option><option value="engineer">engineer ({t("مهندس")})</option><option value="admin">admin</option></select></label><button>{t("إضافة")}</button></form></section></main></>);
}
