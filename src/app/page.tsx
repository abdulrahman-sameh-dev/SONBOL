import Brand from "@/app/Brand";
import Link from "next/link";
import LangSwitch from "@/app/LangSwitch";
import { getLang } from "@/lib/i18n";
import { copy } from "@/lib/copy";
import { Icons, type IconKey } from "@/app/Icons";

// Public landing page for farmers and landowners.
export default async function Landing() {
  const lang = await getLang(); const c = copy(lang);
  const steps = [["s1t", "s1d", "request"], ["s2t", "s2d", "lab"], ["s3t", "s3d", "engineer"], ["s4t", "s4d", "inputs"], ["s5t", "s5d", "follow"]] as const;
  return (<div className="pub">
    <div className="top"><Brand name={c("brand")} /><LangSwitch /></div>
    <div className="hero"><img src="/logo.png" alt="Sonbol سُنبُل" width={240} style={{ display: "block", margin: "0 auto .5rem", maxWidth: "75%", height: "auto" }} /><h1>{c("hero_title")}</h1><p>{c("hero_sub")}</p><p><b>{c("region")}</b></p>
      <Link className="btn" href="/request">{c("cta")}</Link></div>
    <h2>{c("how")}</h2>
    <div className="photos"><img src="/img/soil-check.jpg" alt="" loading="lazy" /><img src="/img/field-drip.jpg" alt="" loading="lazy" /></div>
    <p className="note">{c("photo_note")}</p>
    {steps.map(([a, d, ic]) => <div className="step rowstep" key={a}><span className="ic">{Icons[ic as IconKey]}</span><div><b>{c(a)}</b>{c(d)}</div></div>)}
    <Link className="btn alt2" href="/demo">{c("see_demo")}</Link>
    <Link className="btn" href="/request">{c("cta")}</Link>
    <p className="note">{c("note")}</p>
    <p className="note"><a href="https://commons.wikimedia.org/wiki/File:Soil_Health_(20220420-NRCS-UNK-002).jpg">{c("credits")}: USDA / NRCS</a> · <a href="https://commons.wikimedia.org/wiki/File:Drip_tubes-GAP.jpg">Drip tubes-GAP</a> (Wikimedia Commons, public domain)</p>
    <p className="note"><Link href="/login">{c("staff")}</Link></p>
  </div>);
}
