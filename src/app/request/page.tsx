import Brand from "@/app/Brand";
import Link from "next/link";
import LangSwitch from "@/app/LangSwitch";
import { getLang } from "@/lib/i18n";
import { copy, type CopyKey } from "@/lib/copy";
import { IRRIGATION } from "@/lib/requests";
import { submitRequest } from "../actions";

export default async function RequestPage({ searchParams }: { searchParams: Promise<{ err?: string }> }) {
  const { err } = await searchParams;
  const lang = await getLang(); const c = copy(lang);
  const ek = err ? (`err_${err}` as CopyKey) : null;
  return (<div className="pub">
    <div className="top"><Brand name={c("brand")} /><LangSwitch /></div>
    <h1>{c("form_title")}</h1><p>{c("form_sub")}</p>
    {ek && <div className="err">{c(ek)}</div>}
    <form action={submitRequest}>
      <input type="hidden" name="lang" value={lang} />
      <div className="hp" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <label>{c("f_name")}</label><input name="name" required maxLength={120} autoComplete="name" />
      <label>{c("f_phone")}</label><input name="phone" type="tel" inputMode="tel" required autoComplete="tel" />
      <label>{c("f_gov")}</label><input name="governorate" required defaultValue={lang === "ar" ? "المنيا" : "Minya"} />
      <label>{c("f_village")}</label><input name="village" />
      <label>{c("f_area")}</label><input name="area_feddan" type="number" inputMode="decimal" step="0.01" min="0" />
      <label>{c("f_crop")}</label><input name="crop" required />
      <label>{c("f_irr")}</label><select name="irrigation" defaultValue="unsure">{IRRIGATION.map((i) => <option key={i} value={i}>{c(`irr_${i}` as CopyKey)}</option>)}</select>
      <label>{c("f_concern")}</label><textarea name="concern" rows={3} maxLength={1000} />
      <label style={{ fontWeight: 400 }}><input type="checkbox" name="consent" style={{ width: "auto" }} /> {c("f_consent")}</label>
      <button style={{ width: "100%", padding: ".9rem" }}>{c("submit")}</button>
    </form></div>);
}
