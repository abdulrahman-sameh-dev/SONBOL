import { setLang } from "./actions";
import { getLang } from "@/lib/i18n";
export default async function LangSwitch() {
  const lang = await getLang();
  return (<form action={setLang} style={{ display: "inline" }}>
    <input type="hidden" name="lang" value={lang === "en" ? "ar" : "en"} />
    <button className="alt" type="submit">{lang === "en" ? "العربية" : "English"}</button></form>);
}
