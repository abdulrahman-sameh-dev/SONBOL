import Brand from "@/app/Brand";
import Link from "next/link";
import LangSwitch from "@/app/LangSwitch";
import { getLang } from "@/lib/i18n";
import { copy } from "@/lib/copy";

// Public landing page for farmers and landowners.
export default async function Landing() {
  const lang = await getLang(); const c = copy(lang);
  const steps = [["s1t", "s1d"], ["s2t", "s2d"], ["s3t", "s3d"], ["s4t", "s4d"], ["s5t", "s5d"]] as const;
  return (<div className="pub">
    <div className="top"><Brand name={c("brand")} /><LangSwitch /></div>
    <div className="hero"><img src="/logo.png" alt="Sonbol سُنبُل" width={240} style={{ display: "block", margin: "0 auto .5rem", maxWidth: "75%", height: "auto" }} /><h1>{c("hero_title")}</h1><p>{c("hero_sub")}</p><p><b>{c("region")}</b></p>
      <Link className="btn" href="/request">{c("cta")}</Link></div>
    <h2>{c("how")}</h2>
    {steps.map(([a, d]) => <div className="step" key={a}><b>{c(a)}</b>{c(d)}</div>)}
    <Link className="btn" href="/request">{c("cta")}</Link>
    <p className="note">{c("note")}</p>
    <p className="note"><Link href="/login">{c("staff")}</Link></p>
  </div>);
}
