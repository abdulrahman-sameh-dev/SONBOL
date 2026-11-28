import Link from "next/link";
import QRCode from "qrcode";
import { notFound } from "next/navigation";
import Brand from "@/app/Brand";
import PrintButton from "@/app/PrintButton";
import { getLang } from "@/lib/i18n";
import { copy } from "@/lib/copy";
import { getDb } from "@/lib/db";
import { getOrigin } from "@/lib/origin";
export const dynamic = "force-dynamic";

// Print-friendly receipt: code, status link and a QR code of the link. The browser's "Save as PDF" makes the file.
export default async function Receipt({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const db = await getDb();
  const [r] = await db.query("SELECT code, name, created_at FROM farm_requests WHERE status_token=$1", [token]);
  const [cs] = r ? [] : await db.query("SELECT code, created_at FROM cases WHERE status_token=$1", [token]);
  const row = r ?? cs; if (!row) notFound();
  const c = copy(await getLang());
  const url = `${await getOrigin()}/s/${token}`;
  const svg = await QRCode.toString(url, { type: "svg", margin: 1, width: 220, color: { dark: "#123f2a", light: "#ffffff" } });
  const date = new Date(row.created_at).toISOString().slice(0, 10);
  return (<div className="pub receipt">
    <div className="top"><Brand name={c("brand")} /></div>
    <h1>{c("r_title")}</h1>
    {r?.name && <p>{r.name}</p>}
    <p>{c("your_code")}: <b style={{ fontSize: "1.4rem" }}>{row.code}</b></p>
    <p>{c("r_date")}: {date}</p>
    <div style={{ textAlign: "center" }} dangerouslySetInnerHTML={{ __html: svg }} />
    <p style={{ textAlign: "center" }}>{c("r_scan")}</p>
    <p>{c("status_link")}:</p><div className="linkbox">{url}</div>
    <p className="note noprint">{c("r_hint")}</p>
    <PrintButton label={c("b_pdf")} />
    <p className="note noprint"><Link href={`/s/${token}`}>{c("r_back")}</Link></p>
  </div>);
}
