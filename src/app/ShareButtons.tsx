"use client";
import { useState } from "react";
export interface ShareLabels { copyLink: string; copyCode: string; copied: string; wa: string; pdf: string; waText: string }
async function copyText(t: string) {
  try { await navigator.clipboard.writeText(t); return true; } catch {
    const ta = document.createElement("textarea"); ta.value = t; ta.style.position = "fixed"; ta.style.opacity = "0"; document.body.appendChild(ta); ta.select();
    const ok = document.execCommand("copy"); document.body.removeChild(ta); return ok;
  }
}
export default function ShareButtons({ url, code, receiptHref, l }: { url: string; code: string; receiptHref: string; l: ShareLabels }) {
  const [done, setDone] = useState<"" | "link" | "code">("");
  const doCopy = async (what: "link" | "code") => { if (await copyText(what === "link" ? url : code)) { setDone(what); setTimeout(() => setDone(""), 1800); } };
  const wa = `https://wa.me/?text=${encodeURIComponent(`${l.waText} ${code}\n${url}`)}`;
  return (<div className="share">
    <button type="button" onClick={() => doCopy("link")}>{done === "link" ? "✓ " + l.copied : l.copyLink}</button>
    <button type="button" onClick={() => doCopy("code")}>{done === "code" ? "✓ " + l.copied : l.copyCode}</button>
    <a className="sbtn" href={wa} target="_blank" rel="noopener noreferrer">{l.wa}</a>
    <a className="sbtn" href={receiptHref}>{l.pdf}</a>
  </div>);
}
