import Brand from "@/app/Brand";
import { getT } from "@/lib/i18n";
import LangSwitch from "@/app/LangSwitch";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getDb } from "@/lib/db";
import { requireUser } from "@/lib/session";
import { loadSnapshot } from "@/lib/cases";
import { GATES, GATE_LABELS_AR, REC_SECTIONS_TO_WRITE, REC_SECTION_LABELS_AR, checkGate, canPassGate, type Gate } from "@/lib/gates";
import * as A from "../../actions";
export const dynamic = "force-dynamic";

const d = (v: any) => (v ? new Date(v).toISOString().slice(0, 10) : "");
const dt = (v: any) => (v ? new Date(v).toISOString().slice(0, 16) : "");

export default async function CasePage({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ err?: string }> }) {
  const me = await requireUser();
  const t = await getT();
  const { id: ids } = await params; const { err } = await searchParams;
  const id = Number(ids); if (!id) notFound();
  const db = await getDb();
  const [c] = await db.query("SELECT c.*, f.owner_name, f.phone, f.village, f.code AS farm_code, p.code AS plot_code, p.crop, p.variety, p.growth_stage, p.irrigation, p.area_feddan FROM cases c JOIN farms f ON f.id=c.farm_id JOIN plots p ON p.id=c.plot_id WHERE c.id=$1", [id]);
  if (!c) notFound();
  const snap = await loadSnapshot(db, id);
  const [sample] = await db.query("SELECT * FROM samples WHERE case_id=$1", [id]);
  const [lab] = await db.query("SELECT id, report_date, methods, results, file_name, right_sample, tests_complete, units_checked FROM lab_reports WHERE case_id=$1", [id]);
  const [rec] = await db.query("SELECT * FROM recommendations WHERE case_id=$1 AND status<>'superseded' ORDER BY version DESC LIMIT 1", [id]);
  const [order] = await db.query("SELECT * FROM product_orders WHERE case_id=$1", [id]);
  const fus = await db.query("SELECT * FROM follow_ups WHERE case_id=$1 ORDER BY id", [id]);
  const issues = await db.query("SELECT * FROM issues WHERE case_id=$1 ORDER BY id", [id]);
  const log = await db.query("SELECT a.at, a.action, a.entity, u.name FROM audit_log a LEFT JOIN users u ON u.id=a.user_id WHERE a.entity IN ('case','recommendation','sample','lab_report','product_order') AND a.entity_id=$1 ORDER BY a.id DESC LIMIT 15", [id]);
  const secs = (rec?.sections ?? {}) as Record<string, string>;
  const locked = snap.passed.includes("G3");
  const isEng = me.role === "engineer" || me.role === "admin";
  const hidden = (n: string, v: string | number) => <input type="hidden" name={n} value={v} />;
  const allowSelf = process.env.ALLOW_SELF_APPROVAL === "true";

  return (<><header><Brand name="" href="/admin" /><Link href="/admin">← {t("الحالات")}</Link><b>{c.code}</b><LangSwitch /></header><main>
    {err && <div className="err">{t(err)}</div>}
    <section><h1>{c.owner_name} · {c.farm_code}/{c.plot_code}</h1>
      <p>{c.village} · {c.crop} {c.variety} · {c.growth_stage} · {t("ري")}: {c.irrigation} · {c.area_feddan ?? "?"} {t("فدان")} · {t("باقة")} {c.package}</p>
      <p>{t("رابط متابعة المزارع")}: <code>/s/{c.status_token}</code></p>
      <div className="chips">{GATES.map((g) => <span key={g} className={"chip" + (snap.passed.includes(g) ? " ok" : "")}>{g} {t(GATE_LABELS_AR[g])}</span>)}</div></section>

    <section><h2>1) {t("العينة (G1)")}</h2>
      <form action={A.saveSample}>{hidden("case_id", id)}
        <label>{t("كود العينة")}<input name="sample_code" defaultValue={sample?.sample_code ?? ""} required /></label>
        <label>{t("تاريخ الجمع")}<input name="collected_at" type="datetime-local" defaultValue={dt(sample?.collected_at)} /></label>
        <label>{t("العمق (سم)")}<input name="depth_cm" defaultValue={sample?.depth_cm ?? ""} /></label>
        <label>{t("عدد النقاط")}<input name="points" type="number" defaultValue={sample?.points ?? ""} /></label>
        <label>{t("المعمل")}<input name="lab_name" defaultValue={sample?.lab_name ?? ""} /></label>
        <label>{t("تاريخ الإرسال للمعمل")}<input name="dispatched_at" type="datetime-local" defaultValue={dt(sample?.dispatched_at)} /></label>
        <label>{t("تاريخ استلام المعمل")}<input name="received_at" type="datetime-local" defaultValue={dt(sample?.received_at)} /></label>
        <label>{t("ملاحظات سلسلة الحيازة")}<textarea name="custody_note" defaultValue={sample?.custody_note ?? ""} /></label>
        <label><input type="checkbox" name="identity_ok" defaultChecked={sample?.identity_ok} style={{ width: "auto" }} /> {t("هوية العينة مؤكدة")}</label>
        <label><input type="checkbox" name="custody_ok" defaultChecked={sample?.custody_ok} style={{ width: "auto" }} /> {t("سلسلة الحيازة سليمة")}</label>
        <label><input type="checkbox" name="lab_accepted" defaultChecked={sample?.lab_accepted} style={{ width: "auto" }} /> {t("المعمل قبل العينة")}</label>
        <button>{t("حفظ")}</button></form>
      <GateButton t={t} gate="G1" id={id} snap={snap} me={me} allowSelf={allowSelf} /></section>

    <section><h2>2) {t("تقرير المعمل (G2)")}</h2>
      <form action={A.saveLabReport} encType="multipart/form-data">{hidden("case_id", id)}
        <label>{t("تاريخ التقرير")}<input name="report_date" type="date" defaultValue={d(lab?.report_date)} /></label>
        <label>{t("طرق التحليل")}<input name="methods" defaultValue={lab?.methods ?? ""} /></label>
        <label>{t("النتائج (مع الوحدات)")}<textarea name="results" defaultValue={lab?.results ?? ""} /></label>
        <label>{t("ملف التقرير (PDF أو صورة، حتى 5 ميجا)")}{lab?.file_name && <> · {t("الحالي")}: <a href={`/api/reports/${lab.id}`}>{lab.file_name}</a></>}<input name="file" type="file" accept="application/pdf,image/png,image/jpeg" /></label>
        <label><input type="checkbox" name="right_sample" defaultChecked={lab?.right_sample} style={{ width: "auto" }} /> {t("التقرير يخص العينة الصحيحة")}</label>
        <label><input type="checkbox" name="tests_complete" defaultChecked={lab?.tests_complete} style={{ width: "auto" }} /> {t("التحاليل مكتملة")}</label>
        <label><input type="checkbox" name="units_checked" defaultChecked={lab?.units_checked} style={{ width: "auto" }} /> {t("الوحدات تمت مراجعتها")}</label>
        <button>{t("حفظ")}</button></form>
      <GateButton t={t} gate="G2" id={id} snap={snap} me={me} allowSelf={allowSelf} /></section>

    <section><h2>3) {t("التوصية (G3: اعتماد المهندس إجباري)")}</h2>
      {rec && <p>{t("النسخة")} {rec.version} · {t("الحالة")}: {rec.status}</p>}
      {isEng && !locked ? (<form action={A.saveRecommendation}>{hidden("case_id", id)}
        {REC_SECTIONS_TO_WRITE.map((k) => <label key={k}>{t(REC_SECTION_LABELS_AR[k])}<textarea name={k} defaultValue={secs[k] ?? ""} /></label>)}
        <button name="intent" value="draft">{t("حفظ مسودة")}</button> <button name="intent" value="submit">{t("حفظ وإرسال للاعتماد")}</button></form>)
        : rec && (<div>{REC_SECTIONS_TO_WRITE.map((k) => <p key={k}><b>{t(REC_SECTION_LABELS_AR[k])}</b><br />{secs[k]}</p>)}</div>)}
      {locked && me.role === "engineer" && <form action={A.reviseAction}>{hidden("case_id", id)}<button className="alt">{t("إصدار نسخة جديدة (يلغي الاعتماد)")}</button></form>}
      <GateButton t={t} gate="G3" id={id} snap={snap} me={me} allowSelf={allowSelf} label={t("اعتماد وإصدار التوصية")} /></section>

    <section><h2>4) {t("طلب المنتج (G4 و G5)")} · {t("السماد يُباع ولا يُصنّع")} · {t("بدون أسعار")}</h2>
      {!locked ? <p>{t("لا يمكن إنشاء طلب قبل اعتماد التوصية")}.</p> : (
      <form action={A.saveOrder}>{hidden("case_id", id)}
        <label>{t("المنتج")}<input name="product_name" defaultValue={order?.product_name ?? ""} required /></label>
        <label>{t("المورد")}<input name="supplier_name" defaultValue={order?.supplier_name ?? ""} /></label>
        <label>{t("الكمية")}<input name="quantity" defaultValue={order?.quantity ?? ""} /></label>
        <label>{t("الحالة")}<select name="status" defaultValue={order?.status ?? "requested"}><option value="requested">{t("مطلوب")}</option><option value="confirmed">{t("مؤكد")}</option><option value="delivered">{t("تم التسليم")}</option></select></label>
        <label>{t("تاريخ التسليم")}<input name="delivery_date" type="date" defaultValue={d(order?.delivery_date)} /></label>
        <label><input type="checkbox" name="docs_checked" defaultChecked={order?.docs_checked} style={{ width: "auto" }} /> {t("مستندات المنتج تمت مراجعتها")}</label>
        <label>{t("ملاحظات")}<textarea name="note" defaultValue={order?.note ?? ""} /></label><button>{t("حفظ")}</button></form>)}
      <GateButton t={t} gate="G4" id={id} snap={snap} me={me} allowSelf={allowSelf} /> <GateButton t={t} gate="G5" id={id} snap={snap} me={me} allowSelf={allowSelf} /></section>

    <section><h2>5) {t("المتابعة والمشكلات (G6)")}</h2>
      <table><tbody>{fus.map((f) => <tr key={f.id}><td>{f.kind}</td><td>{d(f.due_at)}</td><td>{f.note}</td><td>{f.farmer_feedback}</td><td>{f.done_at ? t("تمت") : <form action={A.markFollowUpDone}>{hidden("case_id", id)}{hidden("fu_id", f.id)}<button className="alt">{t("تمت")}</button></form>}</td></tr>)}</tbody></table>
      <form action={A.addFollowUp}>{hidden("case_id", id)}
        <label>{t("النوع")}<select name="kind"><option value="call">{t("مكالمة")}</option><option value="visit">{t("زيارة")}</option><option value="reanalysis">{t("إعادة تحليل")}</option></select></label>
        <label>{t("الموعد")}<input name="due_at" type="date" /></label><label>{t("ملاحظات")}<textarea name="note" /></label>
        <label>{t("رأي المزارع")}<textarea name="farmer_feedback" /></label>
        <label><input type="checkbox" name="done" style={{ width: "auto" }} /> {t("تمت بالفعل")}</label><button>{t("إضافة متابعة")}</button></form>
      <h3>{t("المشكلات")}</h3>
      <table><tbody>{issues.map((i) => <tr key={i.id}><td>{i.kind}{i.critical ? ` (${t("حرجة")})` : ""}</td><td>{i.description}</td><td>{i.status === "closed" ? i.disposition : <form action={A.closeIssue}>{hidden("case_id", id)}{hidden("issue_id", i.id)}<input name="disposition" placeholder={t("التصرف")} /><button className="alt">{t("إغلاق")}</button></form>}</td></tr>)}</tbody></table>
      <form action={A.addIssue}>{hidden("case_id", id)}
        <label>{t("النوع")}<select name="kind"><option value="complaint">{t("شكوى")}</option><option value="safety">{t("سلامة")}</option><option value="compliance">{t("امتثال")}</option><option value="other">{t("أخرى")}</option></select></label>
        <label>{t("الوصف")}<textarea name="description" required /></label>
        <label><input type="checkbox" name="critical" style={{ width: "auto" }} /> {t("حرجة (تمنع إطلاق الطلب)")}</label><button>{t("تسجيل مشكلة")}</button></form>
      <GateButton t={t} gate="G6" id={id} snap={snap} me={me} allowSelf={allowSelf} /></section>

    <section><h2>{t("السجل")}</h2><ul>{log.map((l, i) => <li key={i}>{dt(l.at)} · {l.name ?? "-"} · {l.action} {l.entity}</li>)}</ul></section>
  </main></>);
}

function GateButton({ t, gate, id, snap, me, allowSelf, label }: { t: (s: string) => string; gate: Gate; id: number; snap: any; me: any; allowSelf: boolean; label?: string }) {
  if (snap.passed.includes(gate)) return <p className="chip ok">{gate} {t("تحققت")}</p>;
  if (!canPassGate(me.role, gate)) return <p className="chip">{gate} {t(GATE_LABELS_AR[gate])}: {t("لا تملك صلاحية")}</p>;
  const r = checkGate(gate, snap, { approverId: me.id, allowSelfApproval: allowSelf });
  return (<form action={A.passGateAction}><input type="hidden" name="case_id" value={id} /><input type="hidden" name="gate" value={gate} />
    {!r.ok && <p style={{ fontSize: ".85rem" }}>{t("ناقص")}: {r.missing.map(t).join(t("،") + " ")}</p>}
    <button disabled={!r.ok}>{label ?? `${t("تمرير")} ${gate}: ${t(GATE_LABELS_AR[gate])}`}</button></form>);
}
