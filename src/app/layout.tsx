import type { Metadata } from "next";
import { cookies } from "next/headers";
import "@fontsource-variable/inter";
import "@fontsource/zen-kaku-gothic-new/500.css";
import "@fontsource/zen-kaku-gothic-new/700.css";
import "@fontsource/zen-kaku-gothic-new/900.css";
import "./globals.css";
import { profile } from "@/content/profile";
import { LANG_COOKIE, pick, type Lang } from "@/lib/i18n";
import { LangProvider } from "@/components/lang";

export const metadata: Metadata = {
  title: `tez — ${pick(profile.name, "ja")} / ${pick(profile.name, "en")}`,
  description: pick(profile.description, "ja"),
  openGraph: { title: `tez — ${pick(profile.name, "en")}`, description: pick(profile.description, "en"), type: "profile" },
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const lang: Lang = (await cookies()).get(LANG_COOKIE)?.value === "en" ? "en" : "ja";
  return (
    <html lang={lang}>
      <body>
        <LangProvider initial={lang}>{children}</LangProvider>
      </body>
    </html>
  );
}
