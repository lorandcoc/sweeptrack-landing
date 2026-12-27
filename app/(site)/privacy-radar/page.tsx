import type { Metadata } from "next";
import { cookies } from "next/headers";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import policy from "@/legal/privacy-radar/en.md";
import LegalPage from "@/components/LegalPage";
import { I18nProvider } from "@/lib/i18n";
import { getDictionary, isLocale, type LocaleCode } from "@/lib/getDictionary";

export const metadata: Metadata = {
  title: "SweepTrack Radar Privacy Policy",
  description:
    "How SweepTrack Radar shares location during a trip, handles purchases and diagnostics, and lets you request deletion.",
  alternates: { canonical: "/privacy-radar" },
};

async function detectLocale(): Promise<LocaleCode> {
  const store = await cookies();
  const value = store.get("st-geo-lang")?.value;
  return value && isLocale(value) ? value : "en";
}

export default async function RadarPrivacyPolicy() {
  const locale = await detectLocale();
  const dict = getDictionary(locale);
  return (
    <I18nProvider initialLocale={locale} initialDict={dict}>
      <Header />
      <LegalPage page="privacy-radar" initialText={policy} />
      <Footer />
    </I18nProvider>
  );
}
