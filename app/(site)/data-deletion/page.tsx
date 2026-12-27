import type { Metadata } from "next";
import { cookies } from "next/headers";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import LegalPage from "@/components/LegalPage";
import { I18nProvider } from "@/lib/i18n";
import { getDictionary, isLocale, type LocaleCode } from "@/lib/getDictionary";

export const metadata: Metadata = {
  alternates: { canonical: "/data-deletion" },
  title: "Data Deletion Request",
  description:
    "How to delete your SweepTrack Pro data: on-device, Google Drive backups, Firebase opt-in telemetry, RevenueCat purchase records, and waitlist email. Self-service steps plus an email-request path to support@sweeptrack.pro.",
};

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
      <LegalPage page="data-deletion" />
      <Footer />
    </I18nProvider>
  );
}
