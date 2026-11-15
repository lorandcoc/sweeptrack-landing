import type { Metadata } from "next";
import { cookies } from "next/headers";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { PageHero, PageSection } from "@/components/PageSection";
import { I18nProvider } from "@/lib/i18n";
import { getDictionary, isLocale, type LocaleCode } from "@/lib/getDictionary";

export const metadata: Metadata = {
  title: "What's new in SweepTrack 2.0",
  description:
    "Release notes for SweepTrack 2.0 for Android: offline USGS maps in the US, four shared Radar pin types, the HUD in your units and fixes from the field.",
  alternates: { canonical: "/whats-new" },
};

async function detectLocale(): Promise<LocaleCode> {
  const store = await cookies();
  const value = store.get("st-geo-lang")?.value;
  return value && isLocale(value) ? value : "en";
}

type Item = { title: string; body: string; pro?: boolean };

const NEW: Item[] = [
  { title: "Offline maps for the US", pro: true, body: "Download USGS imagery and USGS topo maps of your fields and use them with no signal. Downloads cover the US only, from map sources whose terms allow it." },
  { title: "Four shared pin types in Radar", body: "Mark a spot for the whole group as Dig, Find, Rally point or Hazard. The type you picked last is kept for the session." },
  { title: "A new start-up animation", body: "The SweepTrack mark is drawn the way the app records a session, and ends on a find ping." },
  { title: "Share cards and permission letter, redesigned", body: "The session and measurement cards and the permission letter PDF now share one clean layout." },
];

const IMPROVED: Item[] = [
  { title: "The recording HUD shows your units", body: "Distance and speed on the live HUD follow your Imperial or Metric setting, like the rest of the app." },
  { title: "GPS after a signal gap", body: "When the signal comes back, your track picks up where you are, and the find logger tells you how old the last position is." },
  { title: "Your own maps", body: "Imported map images are stored without location data and kept at a sensible size, and you choose which overlay the opacity control adjusts." },
  { title: "Backups", body: "Encrypted backups are encrypted as they are written, and keys and passphrases are cleared from memory sooner." },
  { title: "Language", body: "The app follows your phone's language and Android's per-app language setting." },
];

const FIXED: Item[] = [
  { title: "Finds", body: "Photos and media you share no longer carry their location. Finds gain a share action and the app's own date picker." },
  { title: "Permission Vault", body: "Signatures fit any phone, and a generated letter never includes the landowner's stored signature." },
  { title: "Forecast and tides", body: "Clearer labels, times in the place's own time zone, and tide times shown for the station's location." },
  { title: "Measure and Perimeter Guard", body: "The app asks before replacing a guard boundary or points you have not saved." },
  { title: "Text fields", body: "Fields no longer cut off what you type." },
];

function List({ items }: { items: Item[] }) {
  return (
    <ul className="max-w-3xl divide-y divide-[color:var(--border,rgba(255,255,255,0.1))] border-y border-[color:var(--border,rgba(255,255,255,0.1))]">
      {items.map((it) => (
        <li key={it.title} className="py-5">
          <h3 className="font-semibold text-lg">
            {it.title}
            {it.pro && (
              <span className="ml-2 align-middle rounded border border-current px-1.5 py-0.5 text-xs font-medium text-[color:var(--st-gold,#FFC53D)]">
                Pro
              </span>
            )}
          </h3>
          <p className="mt-1 text-muted leading-relaxed [text-wrap:pretty]">{it.body}</p>
        </li>
      ))}
    </ul>
  );
}

export default async function WhatsNew() {
  const locale = await detectLocale();
  const dict = getDictionary(locale);
  return (
    <I18nProvider initialLocale={locale} initialDict={dict}>
      <Header />
      <main>
        <PageHero title="What's new in SweepTrack 2.0" note="Version 2.0 (80) for Android, released 15 November 2026.">
          <p>Offline maps for the US, more ways to mark the field with your group, and a long list of fixes from the field.</p>
        </PageHero>
        <PageSection title="New">
          <List items={NEW} />
        </PageSection>
        <PageSection title="Improved">
          <List items={IMPROVED} />
        </PageSection>
        <PageSection title="Fixed">
          <List items={FIXED} />
        </PageSection>
      </main>
      <Footer />
    </I18nProvider>
  );
}
