import Link from "next/link";
import { getDb } from "@/lib/db";
import { requireUser } from "@/lib/session";
import { GATES, GATE_LABELS_AR, currentStage, type Gate } from "@/lib/gates";
import { newCase, logout } from "./actions";
export const dynamic = "force-dynamic";

export default async function Home() {
  const me = await requireUser();
  const db = await getDb();
  const cases = await db.query(`SELECT c.id, c.code, c.package, c.created_at, f.owner_name, f.village, p.crop,
    COALESCE((SELECT array_agg(gate) FROM case_gates g WHERE g.case_id=c.id), '{}') AS gates
    FROM cases c JOIN farms f ON f.id=c.farm_id JOIN plots p ON p.id=c.plot_id ORDER BY c.id DESC LIMIT 200`);
  const farms = await db.query("SELECT id, code, owner_name FROM farms ORDER BY id DESC LIMIT 200");
  const canCreate = me.role === "admin" || me.role === "ops";
  const counts: Record<string, number> = {};
  for (const c of cases) { const st = currentStage(c.gates as Gate[]); counts[st] = (counts[st] ?? 0) + 1; }
  return (<><header><b>سنبل</b><span>{me.name} ({me.role})
    {me.role === "admin" && <> · <Link href="/users">المستخدمون</Link></>}
    <form action={logout} style={{ display: "inline" }}> <button className="alt">خروج</button></form></span></header>
    <main>
      <section><h2>الحالات حسب المرحلة التالية</h2><div className="chips">
        {GATES.map((g) => <span className="chip" key={g}>{g} {GATE_LABELS_AR[g]}: {counts[g] ?? 0}</span>)}
        <span className="chip ok">مغلقة: {counts.DONE ?? 0}</span></div></section>
      <section><h2>الحالات</h2><table><thead><tr><th>الكود</th><th>المزارع</th><th>القرية</th><th>المحصول</th><th>الباقة</th><th>المرحلة</th></tr></thead><tbody>
        {cases.map((c) => { const st = currentStage(c.gates as Gate[]); return (<tr key={c.id}><td><Link href={`/cases/${c.id}`}>{c.code}</Link></td><td>{c.owner_name}</td><td>{c.village}</td><td>{c.crop}</td><td>{c.package}</td><td>{st === "DONE" ? "مغلقة" : `${st} ${GATE_LABELS_AR[st]}`}</td></tr>); })}
        {cases.length === 0 && <tr><td colSpan={6}>لا توجد حالات بعد</td></tr>}</tbody></table></section>
      {canCreate && <section><h2>حالة جديدة</h2><form action={newCase}>
        <label>مزرعة موجودة<select name="farm_id"><option value="">مزرعة جديدة</option>{farms.map((f) => <option key={f.id} value={f.id}>{f.code} {f.owner_name}</option>)}</select></label>
        <label>اسم المزارع (لمزرعة جديدة)<input name="owner_name" /></label>
        <label>الهاتف<input name="phone" /></label><label>القرية<input name="village" /></label>
        <label><input type="checkbox" name="consent" style={{ width: "auto" }} /> موافقة المزارع على التسجيل والتواصل</label>
        <label>المحصول<input name="crop" /></label><label>الصنف<input name="variety" /></label>
        <label>مرحلة النمو<input name="growth_stage" /></label><label>الري<input name="irrigation" /></label>
        <label>المساحة (فدان)<input name="area_feddan" type="number" step="0.01" /></label>
        <label>الباقة<select name="package"><option value="basic">Basic تحليل تربة</option><option value="standard">Standard تحليل + توصية</option><option value="premium">Premium + توريد ومتابعة</option></select></label>
        <button>إنشاء</button></form></section>}
    </main></>);
}
