import { notFound } from "next/navigation";
import { getDb } from "@/lib/db";
import { GATES, GATE_LABELS_AR, REC_SECTIONS_TO_WRITE, REC_SECTION_LABELS_AR, farmerVisible, type Gate } from "@/lib/gates";
export const dynamic = "force-dynamic";

// Public status link for the farmer. Shows progress, and the recommendation ONLY after engineer approval (G3).
export default async function Status({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const db = await getDb();
  const [c] = await db.query("SELECT c.id, c.code, f.owner_name FROM cases c JOIN farms f ON f.id=c.farm_id WHERE c.status_token=$1", [token]);
  if (!c) notFound();
  const passed = (await db.query("SELECT gate FROM case_gates WHERE case_id=$1", [c.id])).map((r) => r.gate as Gate);
  const vis = farmerVisible({ passed });
  const [rec] = vis.showRecommendation ? await db.query("SELECT version, sections FROM recommendations WHERE case_id=$1 AND status='approved' ORDER BY version DESC LIMIT 1", [c.id]) : [];
  return (<main><section><h1>حالة {c.code}</h1><p>{c.owner_name}</p>
    <div className="chips">{GATES.map((g) => <span key={g} className={"chip" + (passed.includes(g) ? " ok" : "")}>{GATE_LABELS_AR[g]}</span>)}</div></section>
    {rec ? <section><h2>التوصية المعتمدة (نسخة {rec.version})</h2>{REC_SECTIONS_TO_WRITE.map((k) => <p key={k}><b>{REC_SECTION_LABELS_AR[k]}</b><br />{(rec.sections as any)[k]}</p>)}</section>
      : <section><p>التوصية لم تُعتمد من المهندس بعد.</p></section>}</main>);
}
