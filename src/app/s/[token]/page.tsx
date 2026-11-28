import Brand from "@/app/Brand";
import { getT, getLang } from "@/lib/i18n";
import { copy } from "@/lib/copy";
import LangSwitch from "@/app/LangSwitch";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getDb } from "@/lib/db";
import { getOrigin } from "@/lib/origin";
import ShareButtons from "@/app/ShareButtons";
import { GATES, GATE_LABELS_AR, REC_SECTIONS_TO_WRITE, REC_SECTION_LABELS_AR, farmerVisible, type Gate } from "@/lib/gates";
export const dynamic = "force-dynamic";

// Public status link for the farmer. Works for a request token (before a case exists) and a case token.
// Shows progress, and the recommendation ONLY after engineer approval (G3).
export default async function Status({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const t = await getT(); const c0 = copy(await getLang());
  const db = await getDb();
  const [req] = await db.query("SELECT code, name, status, case_id FROM farm_requests WHERE status_token=$1", [token]);
  let c = req?.case_id ? (await db.query("SELECT c.id, c.code, f.owner_name FROM cases c JOIN farms f ON f.id=c.farm_id WHERE c.id=$1", [req.case_id]))[0]
    : (await db.query("SELECT c.id, c.code, f.owner_name FROM cases c JOIN farms f ON f.id=c.farm_id WHERE c.status_token=$1", [token]))[0];
  if (!c && !req) notFound();
  const url = `${await getOrigin()}/s/${token}`;
  const code = req?.code ?? c?.code;
  const share = <ShareButtons url={url} code={code} receiptHref={`/s/${token}/receipt`} l={{ copyLink: c0("b_copy_link"), copyCode: c0("b_copy_code"), copied: c0("b_copied"), wa: c0("b_wa"), pdf: c0("b_pdf"), waText: c0("wa_text") }} />;
  const top = <div className="top"><Brand name={c0("brand")} /><LangSwitch /></div>;
  if (!c) {
    const key = req.status === "closed" ? "st_closed" : req.status === "contacted" ? "st_contacted" : "st_new";
    return (<div className="pub">{top}<h1>{c0("st_title")} {req.code}</h1><p>{req.name}</p><div className="step">{c0(key)}</div>{share}</div>);
  }
  const passed = (await db.query("SELECT gate FROM case_gates WHERE case_id=$1", [c.id])).map((r) => r.gate as Gate);
  const vis = farmerVisible({ passed });
  const [rec] = vis.showRecommendation ? await db.query("SELECT version, sections FROM recommendations WHERE case_id=$1 AND status='approved' ORDER BY version DESC LIMIT 1", [c.id]) : [];
  return (<div className="pub">{top}<h1>{c0("st_title")} {req?.code ?? c.code}</h1><p>{c.owner_name}</p>{share}
    <div className="chips">{GATES.map((g) => <span key={g} className={"chip" + (passed.includes(g) ? " ok" : "")}>{t(GATE_LABELS_AR[g])}</span>)}</div>
    {req && passed.length === 0 && <div className="step">{c0("st_new")}</div>}
    {rec ? <section><h2>{t("التوصية المعتمدة (نسخة")} {rec.version})</h2>{REC_SECTIONS_TO_WRITE.map((k) => <p key={k}><b>{t(REC_SECTION_LABELS_AR[k])}</b><br />{(rec.sections as any)[k]}</p>)}</section>
      : <div className="step">{t("التوصية لم تُعتمد من المهندس بعد")}.</div>}</div>);
}
