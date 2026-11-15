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
    "Release notes for SweepTrack 2.0 for Android: a redesigned app, offline USGS maps in the US, four shared Radar pin types, steadier GPS tracking and fixes from the field.",
  alternates: { canonical: "/whats-new" },
};

async function detectLocale(): Promise<LocaleCode> {
  const store = await cookies();
  const value = store.get("st-geo-lang")?.value;
  return value && isLocale(value) ? value : "en";
}

type Item = { title: string; body: string; pro?: boolean };

const NEW: Item[] = [
  { title: "A redesigned app", body: "Every screen was rebuilt as a field instrument: flat panels, readouts with the unit set apart, and nine accent themes, each on a ground tinted with its own colour. The bundled fonts now cover the letters of all 14 languages." },
  { title: "Controls that answer your touch", body: "Taps are felt through your phone's vibration, buttons give under your finger, readouts roll to their new value, and a sweeping coil shows when something is loading. All of it follows Android's animation and touch-vibration settings." },
  { title: "Offline maps for the US", pro: true, body: "Download USGS imagery and USGS topo maps of your fields and use them with no signal. Downloads cover the US only, from map sources whose terms allow it." },
  { title: "Four shared pin types in Radar", body: "Mark a spot for the whole group as Dig, Find, Rally point or Hazard. The type you picked last is kept for the session." },
  { title: "A new start-up animation", body: "The SweepTrack mark is drawn the way the app records a session, and ends on a find ping." },
  { title: "Share cards and permission letter, redesigned", body: "The session and measurement cards and the permission letter PDF now share one clean layout." },
];

const IMPROVED: Item[] = [
  { title: "Steadier GPS tracking", body: "The track is recorded from the GPS receiver and follows how you actually move instead of jumping with a stray fix. After a signal gap it picks up where you are, and the app tells you if Power saving has switched GPS off." },
  { title: "The recording HUD shows your units", body: "Distance and speed on the live HUD follow your Imperial or Metric setting, like the rest of the app." },
  { title: "Radar you can rely on", body: "Groups reconnect after a dropped connection, joining tells you why it failed, and an SOS or alert that could not be delivered is shown as such." },
  { title: "Backups", body: "Long backups finish even if you leave the screen, encrypted backups are encrypted as they are written, and a restore tells you anything it skipped." },
  { title: "Your own maps", body: "Imported map images are stored without location data and kept at a sensible size, and you choose which overlay the opacity control adjusts." },
  { title: "Statistics and Finds Intelligence", body: "Statistics were rebuilt, and Finds Intelligence reads your finds once and shows consistent numbers." },
  { title: "Language", body: "The app follows your phone's language and Android's per-app language setting." },
];

const FIXED: Item[] = [
  { title: "Finds", body: "Edits and deletes made during a recording are kept when you stop. The gallery plays, shares and zooms properly, photos you share no longer carry their location, and finds gain a share action and the app's own date picker." },
  { title: "Permission Vault", body: "Saved permissions are never wiped, signatures fit any phone, and a generated letter never includes the landowner's stored signature." },
  { title: "Forecast and tides", body: "Pressure is shown at sea level, failures are shown instead of empty tables, times use the place's own time zone, and tide times are shown for the station's location." },
  { title: "Detector presets and waypoints", body: "Your active detector is restored when the app starts, and waypoints gain undo and sorting." },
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
          <p>A redesigned app, offline maps for the US, more ways to mark the field with your group, and steadier GPS tracking.</p>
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
