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

  return (<><header><Link href="/">← الحالات</Link><b>{c.code}</b></header><main>
    {err && <div className="err">{err}</div>}
    <section><h1>{c.owner_name} · {c.farm_code}/{c.plot_code}</h1>
      <p>{c.village} · {c.crop} {c.variety} · {c.growth_stage} · ري: {c.irrigation} · {c.area_feddan ?? "?"} فدان · باقة {c.package}</p>
      <p>رابط متابعة المزارع: <code>/s/{c.status_token}</code></p>
      <div className="chips">{GATES.map((g) => <span key={g} className={"chip" + (snap.passed.includes(g) ? " ok" : "")}>{g} {GATE_LABELS_AR[g]}</span>)}</div></section>

    <section><h2>1) العينة (G1)</h2>
      <form action={A.saveSample}>{hidden("case_id", id)}
        <label>كود العينة<input name="sample_code" defaultValue={sample?.sample_code ?? ""} required /></label>
        <label>تاريخ الجمع<input name="collected_at" type="datetime-local" defaultValue={dt(sample?.collected_at)} /></label>
        <label>العمق (سم)<input name="depth_cm" defaultValue={sample?.depth_cm ?? ""} /></label>
        <label>عدد النقاط<input name="points" type="number" defaultValue={sample?.points ?? ""} /></label>
        <label>المعمل<input name="lab_name" defaultValue={sample?.lab_name ?? ""} /></label>
        <label>تاريخ الإرسال للمعمل<input name="dispatched_at" type="datetime-local" defaultValue={dt(sample?.dispatched_at)} /></label>
        <label>تاريخ استلام المعمل<input name="received_at" type="datetime-local" defaultValue={dt(sample?.received_at)} /></label>
        <label>ملاحظات سلسلة الحيازة<textarea name="custody_note" defaultValue={sample?.custody_note ?? ""} /></label>
        <label><input type="checkbox" name="identity_ok" defaultChecked={sample?.identity_ok} style={{ width: "auto" }} /> هوية العينة مؤكدة</label>
        <label><input type="checkbox" name="custody_ok" defaultChecked={sample?.custody_ok} style={{ width: "auto" }} /> سلسلة الحيازة سليمة</label>
        <label><input type="checkbox" name="lab_accepted" defaultChecked={sample?.lab_accepted} style={{ width: "auto" }} /> المعمل قبل العينة</label>
        <button>حفظ</button></form>
      <GateButton gate="G1" id={id} snap={snap} me={me} allowSelf={allowSelf} /></section>

    <section><h2>2) تقرير المعمل (G2)</h2>
      <form action={A.saveLabReport} encType="multipart/form-data">{hidden("case_id", id)}
        <label>تاريخ التقرير<input name="report_date" type="date" defaultValue={d(lab?.report_date)} /></label>
        <label>طرق التحليل<input name="methods" defaultValue={lab?.methods ?? ""} /></label>
        <label>النتائج (مع الوحدات)<textarea name="results" defaultValue={lab?.results ?? ""} /></label>
        <label>ملف التقرير (PDF أو صورة، حتى 5 ميجا){lab?.file_name && <> · الحالي: <a href={`/api/reports/${lab.id}`}>{lab.file_name}</a></>}<input name="file" type="file" accept="application/pdf,image/png,image/jpeg" /></label>
        <label><input type="checkbox" name="right_sample" defaultChecked={lab?.right_sample} style={{ width: "auto" }} /> التقرير يخص العينة الصحيحة</label>
        <label><input type="checkbox" name="tests_complete" defaultChecked={lab?.tests_complete} style={{ width: "auto" }} /> التحاليل مكتملة</label>
        <label><input type="checkbox" name="units_checked" defaultChecked={lab?.units_checked} style={{ width: "auto" }} /> الوحدات تمت مراجعتها</label>
        <button>حفظ</button></form>
      <GateButton gate="G2" id={id} snap={snap} me={me} allowSelf={allowSelf} /></section>

    <section><h2>3) التوصية (G3: اعتماد المهندس إجباري)</h2>
      {rec && <p>النسخة {rec.version} · الحالة: {rec.status}</p>}
      {isEng && !locked ? (<form action={A.saveRecommendation}>{hidden("case_id", id)}
        {REC_SECTIONS_TO_WRITE.map((k) => <label key={k}>{REC_SECTION_LABELS_AR[k]}<textarea name={k} defaultValue={secs[k] ?? ""} /></label>)}
        <button name="intent" value="draft">حفظ مسودة</button> <button name="intent" value="submit">حفظ وإرسال للاعتماد</button></form>)
        : rec && (<div>{REC_SECTIONS_TO_WRITE.map((k) => <p key={k}><b>{REC_SECTION_LABELS_AR[k]}</b><br />{secs[k]}</p>)}</div>)}
      {locked && me.role === "engineer" && <form action={A.reviseAction}>{hidden("case_id", id)}<button className="alt">إصدار نسخة جديدة (يلغي الاعتماد)</button></form>}
      <GateButton gate="G3" id={id} snap={snap} me={me} allowSelf={allowSelf} label="اعتماد التوصية" /></section>

    <section><h2>4) طلب المنتج (G4 و G5) · السماد يُباع ولا يُصنّع · بدون أسعار</h2>
      {!locked ? <p>لا يمكن إنشاء طلب قبل اعتماد التوصية.</p> : (
      <form action={A.saveOrder}>{hidden("case_id", id)}
        <label>المنتج<input name="product_name" defaultValue={order?.product_name ?? ""} required /></label>
        <label>المورد<input name="supplier_name" defaultValue={order?.supplier_name ?? ""} /></label>
        <label>الكمية<input name="quantity" defaultValue={order?.quantity ?? ""} /></label>
        <label>الحالة<select name="status" defaultValue={order?.status ?? "requested"}><option value="requested">مطلوب</option><option value="confirmed">مؤكد</option><option value="delivered">تم التسليم</option></select></label>
        <label>تاريخ التسليم<input name="delivery_date" type="date" defaultValue={d(order?.delivery_date)} /></label>
        <label><input type="checkbox" name="docs_checked" defaultChecked={order?.docs_checked} style={{ width: "auto" }} /> مستندات المنتج تمت مراجعتها</label>
        <label>ملاحظات<textarea name="note" defaultValue={order?.note ?? ""} /></label><button>حفظ</button></form>)}
      <GateButton gate="G4" id={id} snap={snap} me={me} allowSelf={allowSelf} /> <GateButton gate="G5" id={id} snap={snap} me={me} allowSelf={allowSelf} /></section>

    <section><h2>5) المتابعة والمشكلات (G6)</h2>
      <table><tbody>{fus.map((f) => <tr key={f.id}><td>{f.kind}</td><td>{d(f.due_at)}</td><td>{f.note}</td><td>{f.farmer_feedback}</td><td>{f.done_at ? "تمت" : <form action={A.markFollowUpDone}>{hidden("case_id", id)}{hidden("fu_id", f.id)}<button className="alt">تمت</button></form>}</td></tr>)}</tbody></table>
      <form action={A.addFollowUp}>{hidden("case_id", id)}
        <label>النوع<select name="kind"><option value="call">مكالمة</option><option value="visit">زيارة</option><option value="reanalysis">إعادة تحليل</option></select></label>
        <label>الموعد<input name="due_at" type="date" /></label><label>ملاحظات<textarea name="note" /></label>
        <label>رأي المزارع<textarea name="farmer_feedback" /></label>
        <label><input type="checkbox" name="done" style={{ width: "auto" }} /> تمت بالفعل</label><button>إضافة متابعة</button></form>
      <h3>المشكلات</h3>
      <table><tbody>{issues.map((i) => <tr key={i.id}><td>{i.kind}{i.critical ? " (حرجة)" : ""}</td><td>{i.description}</td><td>{i.status === "closed" ? i.disposition : <form action={A.closeIssue}>{hidden("case_id", id)}{hidden("issue_id", i.id)}<input name="disposition" placeholder="التصرف" /><button className="alt">إغلاق</button></form>}</td></tr>)}</tbody></table>
      <form action={A.addIssue}>{hidden("case_id", id)}
        <label>النوع<select name="kind"><option value="complaint">شكوى</option><option value="safety">سلامة</option><option value="compliance">امتثال</option><option value="other">أخرى</option></select></label>
        <label>الوصف<textarea name="description" required /></label>
        <label><input type="checkbox" name="critical" style={{ width: "auto" }} /> حرجة (تمنع إطلاق الطلب)</label><button>تسجيل مشكلة</button></form>
      <GateButton gate="G6" id={id} snap={snap} me={me} allowSelf={allowSelf} /></section>

    <section><h2>السجل</h2><ul>{log.map((l, i) => <li key={i}>{dt(l.at)} · {l.name ?? "-"} · {l.action} {l.entity}</li>)}</ul></section>
  </main></>);
}

function GateButton({ gate, id, snap, me, allowSelf, label }: { gate: Gate; id: number; snap: any; me: any; allowSelf: boolean; label?: string }) {
  if (snap.passed.includes(gate)) return <p className="chip ok">{gate} تحققت</p>;
  if (!canPassGate(me.role, gate)) return <p className="chip">{gate} {GATE_LABELS_AR[gate]}: لا تملك صلاحية</p>;
  const r = checkGate(gate, snap, { approverId: me.id, allowSelfApproval: allowSelf });
  return (<form action={A.passGateAction}><input type="hidden" name="case_id" value={id} /><input type="hidden" name="gate" value={gate} />
    {!r.ok && <p style={{ fontSize: ".85rem" }}>ناقص: {r.missing.join("، ")}</p>}
    <button disabled={!r.ok}>{label ?? `تمرير ${gate}: ${GATE_LABELS_AR[gate]}`}</button></form>);
}
