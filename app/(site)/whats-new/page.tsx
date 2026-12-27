import type { Metadata } from "next";
import { fieldFeatures, fieldIds } from "@/lib/fieldFeatures";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { PageHero, PageSection } from "@/components/PageSection";
import Badge from "@/components/Badge";
import { I18nProvider } from "@/lib/i18n";
import { getDictionary } from "@/lib/getDictionary";

export const metadata: Metadata = {
  title: { absolute: "What’s New in SweepTrack Pro for Android" },
  description: "See what changed in build 82, including Continue Session, Return Here, Field History and Unsorted Review. Watch each feature in a recorded session.",
  alternates: { canonical: "/whats-new" },
};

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
    <ul className="rows max-w-3xl border-y border-hairline">
      {items.map((it) => (
        <li key={it.title} className="py-5">
          <h3 className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-semibold text-lg">
            {it.title}
            {it.pro && <Badge tone="premium">Pro</Badge>}
          </h3>
          <p className="mt-1 text-muted leading-relaxed [text-wrap:pretty]">{it.body}</p>
        </li>
      ))}
    </ul>
  );
}

export default function WhatsNew() {
  const dict = getDictionary("en");
  return (
    <I18nProvider initialLocale="en" initialDict={dict}>
      <Header />
      <main>
        <PageHero title="What’s new in SweepTrack Pro">
          <p>Version 2.0 for Android · Build 82</p>
          <ul className="rows border-y border-hairline">
            {fieldIds.map((id) => (
              <li key={id} className="py-5">
                <h2 className="font-semibold text-foreground">
                  <a className="underline underline-offset-4 decoration-outline hover:decoration-current" href={fieldFeatures[id].page + "#" + id}>
                    {fieldFeatures[id].name} <span aria-hidden="true">→</span>
                  </a>
                </h2>
                <p className="mt-1 text-base">{dict["visits." + id + ".body"]}</p>
              </li>
            ))}
          </ul>
        </PageHero>
        <PageSection title="Earlier in version 2.0" intro="Build 80 · November 15, 2026">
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
