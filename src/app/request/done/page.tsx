import Brand from "@/app/Brand";
import Link from "next/link";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import LangSwitch from "@/app/LangSwitch";
import { getLang } from "@/lib/i18n";
import { copy } from "@/lib/copy";
import { getDb } from "@/lib/db";
export const dynamic = "force-dynamic";

export default async function Done({ searchParams }: { searchParams: Promise<{ t?: string }> }) {
  const { t } = await searchParams;
  const db = await getDb();
  const [r] = t ? await db.query("SELECT code, status_token FROM farm_requests WHERE status_token=$1", [t]) : [];
  if (!r) notFound();
  const lang = await getLang(); const c = copy(lang);
  const h = await headers(); const host = h.get("x-forwarded-host") ?? h.get("host") ?? "";
  const proto = h.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https");
  const url = `${proto}://${host}/s/${r.status_token}`;
  return (<div className="pub"><div className="top"><Brand name={c("brand")} /><LangSwitch /></div>
    <h1>{c("done_title")}</h1><p>{c("done_body")}</p>
    <p>{c("your_code")}: <b>{r.code}</b></p>
    <p>{c("status_link")}:</p><div className="linkbox">{url}</div><p className="note">{c("copy_hint")}</p>
    <Link className="btn" href={`/s/${r.status_token}`}>{c("open_status")}</Link></div>);
}
