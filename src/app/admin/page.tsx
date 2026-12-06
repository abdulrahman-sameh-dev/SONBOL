import Brand from "@/app/Brand";
import { getT } from "@/lib/i18n";
import LangSwitch from "@/app/LangSwitch";
import Link from "next/link";
import { getDb } from "@/lib/db";
import { requireUser } from "@/lib/session";
import { GATES, GATE_LABELS_AR, currentStage, type Gate } from "@/lib/gates";
import { newCase, logout, convertRequestAction } from "../actions";
export const dynamic = "force-dynamic";

export default async function Home() {
  const me = await requireUser();
  const t = await getT();
  const db = await getDb();
  const cases = await db.query(`SELECT c.id, c.code, c.package, c.created_at, f.owner_name, f.village, p.crop,
    COALESCE((SELECT array_agg(gate) FROM case_gates g WHERE g.case_id=c.id), '{}') AS gates
    FROM cases c JOIN farms f ON f.id=c.farm_id JOIN plots p ON p.id=c.plot_id ORDER BY c.id DESC LIMIT 200`);
  const reqs = await db.query("SELECT * FROM farm_requests WHERE status IN ('new','converted') ORDER BY id DESC LIMIT 15");
  const farms = await db.query("SELECT id, code, owner_name FROM farms ORDER BY id DESC LIMIT 200");
  const canCreate = me.role === "admin" || me.role === "ops";
  const counts: Record<string, number> = {};
  for (const c of cases) { const st = currentStage(c.gates as Gate[]); counts[st] = (counts[st] ?? 0) + 1; }
  return (<><header><Brand name={t("سنبل")} href="/admin" /><span>{me.name} ({me.role})
    {(me.role === "admin" || me.role === "ops") && <> · <Link href="/kpi">{t("المؤشرات")}</Link></>}
    {me.role === "admin" && <> · <Link href="/users">{t("المستخدمون")}</Link></>}
    <LangSwitch /> <form action={logout} style={{ display: "inline" }}> <button className="alt">{t("خروج")}</button></form></span></header>
    <main>
      <section><h2>{t("الحالات حسب المرحلة التالية")}</h2><div className="chips">
        {GATES.map((g) => <span className="chip" key={g}>{g} {t(GATE_LABELS_AR[g])}: {counts[g] ?? 0}</span>)}
        <span className="chip ok">{t("مغلقة")}: {counts.DONE ?? 0}</span></div></section>
      <section><h2>{t("طلبات المزارعين الأخيرة")}</h2><table><thead><tr><th>{t("الكود")}</th><th>{t("المزارع")}</th><th>{t("الهاتف")}</th><th>{t("القرية")}</th><th>{t("المحصول")}</th><th>{t("المساحة (فدان)")}</th><th></th></tr></thead><tbody>
        {reqs.map((r) => (<tr key={r.id}><td>{r.code}</td><td>{r.name}</td><td>{r.phone}</td><td>{[r.village, r.governorate].filter(Boolean).join(", ")}</td><td>{r.crop}<br /><small>{r.concern}</small></td><td>{r.area_feddan}</td><td>
          {r.case_id
            ? <Link href={`/cases/${r.case_id}`}>{t("فتح الحالة")}</Link>
            : canCreate && <form action={convertRequestAction}><input type="hidden" name="id" value={r.id} /><button className="alt">{t("تحويل إلى حالة")}</button></form>}</td></tr>))}
        {reqs.length === 0 && <tr><td colSpan={7}>{t("لا توجد طلبات جديدة")}</td></tr>}</tbody></table></section>
      <section><h2>{t("الحالات")}</h2><table><thead><tr><th>{t("الكود")}</th><th>{t("المزارع")}</th><th>{t("القرية")}</th><th>{t("المحصول")}</th><th>{t("الباقة")}</th><th>{t("المرحلة")}</th></tr></thead><tbody>
        {cases.map((c) => { const st = currentStage(c.gates as Gate[]); return (<tr key={c.id}><td><Link href={`/cases/${c.id}`}>{c.code}</Link></td><td>{c.owner_name}</td><td>{c.village}</td><td>{c.crop}</td><td>{c.package}</td><td>{st === "DONE" ? t("مغلقة") : `${st} ${t(GATE_LABELS_AR[st])}`}</td></tr>); })}
        {cases.length === 0 && <tr><td colSpan={6}>{t("لا توجد حالات بعد")}</td></tr>}</tbody></table></section>
      {canCreate && <section><h2>{t("حالة جديدة")}</h2><form action={newCase}>
        <label>{t("مزرعة موجودة")}<select name="farm_id"><option value="">{t("مزرعة جديدة")}</option>{farms.map((f) => <option key={f.id} value={f.id}>{f.code} {f.owner_name}</option>)}</select></label>
        <label>{t("اسم المزارع (لمزرعة جديدة)")}<input name="owner_name" /></label>
        <label>{t("الهاتف")}<input name="phone" /></label><label>{t("القرية")}<input name="village" /></label>
        <label><input type="checkbox" name="consent" style={{ width: "auto" }} /> {t("موافقة المزارع على التسجيل والتواصل")}</label>
        <label>{t("المحصول")}<input name="crop" /></label><label>{t("الصنف")}<input name="variety" /></label>
        <label>{t("مرحلة النمو")}<input name="growth_stage" /></label><label>{t("الري")}<input name="irrigation" /></label>
        <label>{t("المساحة (فدان)")}<input name="area_feddan" type="number" step="0.01" /></label>
        <label>{t("الباقة")}<select name="package"><option value="basic">Basic {t("تحليل تربة")}</option><option value="standard">Standard {t("تحليل + توصية")}</option><option value="premium">Premium + {t("توريد ومتابعة")}</option></select></label>
        <button>{t("إنشاء")}</button></form></section>}
    </main></>);
}
