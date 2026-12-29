import { legalMetadata } from "@/lib/social";
import { cookies } from "next/headers";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import LegalPage from "@/components/LegalPage";
import { I18nProvider } from "@/lib/i18n";
import { getDictionary, isLocale, type LocaleCode } from "@/lib/getDictionary";

export const metadata = legalMetadata(
  "/data-deletion",
  "Data Deletion Request",
  "Delete SweepTrack Pro data from your phone and Google Drive. Find out how to request removal of purchase, diagnostic or waitlist records.",
);

async function detectLocale(): Promise<LocaleCode> {
  const store = await cookies();
  const value = store.get("st-geo-lang")?.value;
  return value && isLocale(value) ? value : "en";
}

export default async function DataDeletion() {
  const locale = await detectLocale();
  const dict = getDictionary(locale);
  return (
    <I18nProvider initialLocale={locale} initialDict={dict}>
      <Header />
      <aside className="mx-auto mt-8 max-w-2xl px-5 text-sm">
        Using the standalone Radar app?{" "}
        <Link className="text-accent underline" href="/radar/data-deletion">Request SweepTrack Radar data deletion</Link>
      </aside>
      <LegalPage page="data-deletion" locale={locale} />
      <Footer />
    </I18nProvider>
  );
}
