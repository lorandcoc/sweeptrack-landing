import { legalMetadata } from "@/lib/social";
import { cookies } from "next/headers";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import LegalPage from "@/components/LegalPage";
import { I18nProvider } from "@/lib/i18n";
import { getDictionary, isLocale, type LocaleCode } from "@/lib/getDictionary";

export const metadata = legalMetadata(
  "/terms",
  "Terms of Service",
  "Read the terms for using SweepTrack Pro, including GPS tracking, map access, purchases and your responsibilities when metal detecting.",
);

async function detectLocale(): Promise<LocaleCode> {
  const store = await cookies();
  const value = store.get("st-geo-lang")?.value;
  return value && isLocale(value) ? value : "en";
}

export default async function TermsOfService() {
  const locale = await detectLocale();
  const dict = getDictionary(locale);
  return (
    <I18nProvider initialLocale={locale} initialDict={dict}>
      <Header />
      <LegalPage page="terms" locale={locale} />
      <Footer />
    </I18nProvider>
  );
}
