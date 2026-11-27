import Link from "next/link";
import Brand from "@/app/Brand";
import LangSwitch from "@/app/LangSwitch";
import { Icons } from "@/app/Icons";
import { getLang } from "@/lib/i18n";
import { copy } from "@/lib/copy";

// Public DEMO: a clearly fictional sample case. No numbers, no real farm, no real lab result.
export default async function Demo() {
  const c = copy(await getLang());
  const gates = ["g_sample", "g_lab", "g_rec", "g_prod", "g_follow"] as const;
  const params = ["p_ph", "p_ec", "p_om", "p_npk"] as const;
  return (<div className="pub">
    <div className="top"><Brand name={c("brand")} /><LangSwitch /></div>
    <div className="demo-banner">{c("demo_banner")}</div>
    <h1>{c("demo_title")}</h1><p>{c("demo_intro")}</p>
    <div className="step"><b>{c("d_req")} <span className="stamp">DEMO</span></b>{c("d_name")}<br />{c("d_village")}<br />{c("d_crop")}<br /><i>{c("d_concern")}</i></div>
    <div className="step"><b>{c("d_status")}</b><ul className="tl">{gates.map((g) => <li key={g}><span className="dot">✓</span>{c(g)}</li>)}</ul></div>
    <div className="step"><b>{c("d_lab")}</b><table className="lab"><tbody>{params.map((k) => <tr key={k}><td>{c(k)}</td><td className="ph">{c("blank")}</td></tr>)}</tbody></table></div>
    <div className="step rowstep"><span className="ic">{Icons.engineer}</span><div><b>{c("d_rec")}</b>{c("d_rec_txt")}</div></div>
    <div className="step"><b>{c("d_eng")}</b><div className="eng">
      <label><input type="checkbox" defaultChecked disabled />{c("e_check1")}</label>
      <label><input type="checkbox" defaultChecked disabled />{c("e_check2")}</label>
      <label><input type="checkbox" defaultChecked disabled />{c("e_check3")}</label>
      <button disabled>{c("e_btn")}</button><p className="note">{c("e_note")}</p></div></div>
    <div className="step rowstep"><span className="ic">{Icons.follow}</span><div><b>{c("d_follow")}</b>{c("d_follow_txt")}</div></div>
    <Link className="btn" href="/request">{c("cta")}</Link>
    <p className="note"><Link href="/">{c("back_home")}</Link></p>
  </div>);
}
