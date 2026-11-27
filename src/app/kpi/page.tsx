import Brand from "@/app/Brand";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getDb } from "@/lib/db";
import { requireUser } from "@/lib/session";
import { computeKpis } from "@/lib/kpi";
import { GATES, GATE_LABELS_AR } from "@/lib/gates";
import { getT } from "@/lib/i18n";
import LangSwitch from "@/app/LangSwitch";
export const dynamic = "force-dynamic";

const EXPORTS = ["cases", "samples", "lab_reports", "recommendations", "orders", "follow_ups", "issues", "audit"];

export default async function Kpi() {
  const me = await requireUser(); const t = await getT();
  if (!["admin", "ops"].includes(me.role)) redirect("/admin");
  const k = await computeKpis(await getDb());
  const v = (x: number | null, unit = "") => (x === null ? t("لا توجد بيانات بعد") : `${x}${unit}`);
  const rows: [string, string][] = [
    [t("إجمالي الحالات"), String(k.cases_total)], [t("الحالات المغلقة"), String(k.cases_closed)],
    [t("زمن التحليل في المعمل (من الإرسال إلى التقرير)"), v(k.lab_turnaround_days, " " + t("يوم"))],
    [t("زمن التوصية (من G2 إلى G3)"), v(k.recommendation_turnaround_days, " " + t("يوم"))],
    [t("زمن الحالة كاملة (من الفتح إلى الإغلاق)"), v(k.case_cycle_days, " " + t("يوم"))],
    [t("نسبة اعتماد التوصيات"), v(k.approval_rate_pct, "%")],
    [t("اكتمال تتبع العينات"), v(k.traceability_complete_pct, "%")],
    [t("المشكلات (الكل / المفتوحة / الحرجة المفتوحة)"), `${k.issues_total} / ${k.issues_open} / ${k.critical_open}`],
    [t("زمن حل الشكاوى"), v(k.complaint_resolution_days, " " + t("يوم"))],
    [t("المتابعات (الكل / المنجزة / المتأخرة)"), `${k.followups_total} / ${k.followups_done} / ${k.followups_overdue}`],
  ];
  return (<><header><Brand name="" href="/admin" /><Link href="/admin">← {t("الحالات")}</Link><b>{t("المؤشرات")}</b><LangSwitch /></header><main>
    <section><p>{t("كل الأرقام محسوبة من التواريخ المسجلة فقط. لا توجد أهداف حتى يتوفر خط أساس.")}</p>
      <h2>{t("البوابات")}</h2><div className="chips">{GATES.map((g) => <span key={g} className="chip">{g} {t(GATE_LABELS_AR[g])}: {k.gate_counts[g] ?? 0}</span>)}</div></section>
    <section><table><tbody>{rows.map(([a, b]) => <tr key={a}><td>{a}</td><td><b>{b}</b></td></tr>)}</tbody></table></section>
    <section><h2>{t("تصدير CSV")}</h2><div className="chips">{EXPORTS.map((e) => <a key={e} className="chip" href={`/api/export/${e}`}>{e}</a>)}</div>
      <p>{t("ملفات تقارير المعمل لا تُصدَّر، فقط بياناتها.")}</p></section></main></>);
}
