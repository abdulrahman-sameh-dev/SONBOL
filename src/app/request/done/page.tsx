import Brand from "@/app/Brand";
import Link from "next/link";
import { notFound } from "next/navigation";
import LangSwitch from "@/app/LangSwitch";
import { getLang } from "@/lib/i18n";
import { copy } from "@/lib/copy";
import { getDb } from "@/lib/db";
import { getOrigin } from "@/lib/origin";
import ShareButtons from "@/app/ShareButtons";
export const dynamic = "force-dynamic";

export default async function Done({ searchParams }: { searchParams: Promise<{ t?: string }> }) {
  const { t } = await searchParams;
  const db = await getDb();
  const [r] = t ? await db.query("SELECT code, status_token FROM farm_requests WHERE status_token=$1", [t]) : [];
  if (!r) notFound();
  const lang = await getLang(); const c = copy(lang);
  const url = `${await getOrigin()}/s/${r.status_token}`;
  return (<div className="pub"><div className="top"><Brand name={c("brand")} /><LangSwitch /></div>
    <h1>{c("done_title")}</h1><p>{c("done_body")}</p>
    <p>{c("your_code")}: <b>{r.code}</b></p>
    <p>{c("status_link")}:</p><div className="linkbox">{url}</div><p className="note">{c("copy_hint")}</p>
    <ShareButtons url={url} code={r.code} receiptHref={`/s/${r.status_token}/receipt`} l={{ copyLink: c("b_copy_link"), copyCode: c("b_copy_code"), copied: c("b_copied"), wa: c("b_wa"), pdf: c("b_pdf"), waText: c("wa_text") }} />
    <Link className="btn" href={`/s/${r.status_token}`}>{c("open_status")}</Link></div>);
}
