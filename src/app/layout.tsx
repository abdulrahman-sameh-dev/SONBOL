import "./globals.css";
import type { Metadata } from "next";
import { getT } from "@/lib/i18n";
export async function generateMetadata(): Promise<Metadata> {
  const t = await getT();
  return { title: t("سنبل"), description: t("متابعة تحليل التربة والتوصيات") };
}
export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const t = await getT();
  return (<html lang={t.lang} dir={t.lang === "ar" ? "rtl" : "ltr"}><body>{children}</body></html>);
}
