import { login } from "../actions";
export default async function Login({ searchParams }: { searchParams: Promise<{ err?: string }> }) {
  const { err } = await searchParams;
  return (<main><section><h1>سنبل</h1>
    {err && <div className="err">بيانات الدخول غير صحيحة</div>}
    <form action={login}><label>البريد الإلكتروني<input name="email" type="email" required /></label>
      <label>كلمة المرور<input name="password" type="password" required /></label>
      <button>دخول</button></form></section></main>);
}
