import { getT } from "@/lib/i18n";
import LangSwitch from "@/app/LangSwitch";
import { login } from "../actions";
export default async function Login({ searchParams }: { searchParams: Promise<{ err?: string }> }) {
  const { err } = await searchParams;
  const t = await getT();
  return (<main><section><div style={{ float: "inline-end" }}><LangSwitch /></div><h1>{t("سنبل")}</h1>
    {err && <div className="err">{t("بيانات الدخول غير صحيحة")}</div>}
    <form action={login}><label>{t("البريد الإلكتروني")}<input name="email" type="email" required /></label>
      <label>{t("كلمة المرور")}<input name="password" type="password" required /></label>
      <button>{t("دخول")}</button></form></section></main>);
}
