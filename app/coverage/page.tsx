import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GooglePlayButton from "@/components/GooglePlayButton";
import InfoCard from "@/components/InfoCard";
import { FeatureShot, ItemGrid, PageClosing, PageHero, PageSection, TextLink } from "@/components/PageSection";
import Image from "next/image";
import { I18nProvider } from "@/lib/i18n";
import { getDictionary } from "@/lib/getDictionary";
import Badge from "@/components/Badge";

const URL = "https://sweeptrack.pro/coverage";
const TITLE = "GPS Track & Coverage for Metal Detecting | SweepTrack Pro";
const DESCRIPTION =
  "See where you swept and where you missed. SweepTrack draws your GPS track as you walk, autosaves every minute, and with Pro lays past sessions, a coverage heatmap and session comparisons over the live map. Android.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { title: "GPS Track & Coverage for metal detecting", description: DESCRIPTION, url: URL, siteName: "SweepTrack Pro", type: "website" },
  twitter: { card: "summary_large_image", title: "GPS Track & Coverage for metal detecting", description: DESCRIPTION },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebPage", "@id": `${URL}#webpage`, url: URL, name: TITLE, description: DESCRIPTION, isPartOf: { "@type": "WebSite", name: "SweepTrack Pro", url: "https://sweeptrack.pro" }, about: { "@id": "https://sweeptrack.pro/#app" }, mainEntity: { "@id": "https://sweeptrack.pro/#app" }, inLanguage: "en" },
    { "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://sweeptrack.pro" },
      { "@type": "ListItem", position: 2, name: "Track & Coverage", item: URL },
    ] },
  ],
};


export default function CoveragePage() {
  const dict = getDictionary("en");
  return (
    <I18nProvider initialLocale="en" initialDict={dict}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header />
      <main>
        <PageHero
          badges={<Badge tone="free">Free · 10 sessions a month</Badge>}
          title="Never search the same ground twice"
          actions={<GooglePlayButton />}
          note="Tracking is free. Android only."
          aside={
            <div className="flex justify-center md:justify-end">
              <div className="phone-frame w-[220px] sm:w-[250px] md:w-full">
                <Image
                  src="/screenshots/tracking.webp"
                  alt={dict["screenshots.alt_livemap"]}
                  width={1080}
                  height={2340}
                  priority
                  sizes="(max-width: 640px) 220px, 290px"
                  className="block w-full h-auto"
                />
              </div>
            </div>
          }
        >
          <p>
            Your GPS path draws on the satellite map as you walk, so you sweep in lanes instead of circles and the strip
            you missed shows up as a gap. The session saves itself every minute, and if Android stops the app or the
            phone dies, SweepTrack offers you the session back.
          </p>
        </PageHero>

        <PageSection>
          <FeatureShot
            title={dict["spotlight.engine_title"]}
            desc={dict["spotlight.engine_desc"]}
            bullets={["b1", "b2", "b3", "b4"].map((b) => dict[`spotlight.engine_${b}`])}
            src="/screenshots/session-map.webp"
            alt="A finished session in the map viewer: tight parallel lanes across a field, with each find marked where it came up"
          />
        </PageSection>

        <PageSection title="See the ground you already covered" intro="Three ways to read your coverage and find the strip you missed, and a profile of the ground itself.">
          <ItemGrid>
            <InfoCard tier="Pro" title="Past tracks" body="Load up to seven past sessions onto the live map as colored paths, or a GPX or KML file, so covered ground stays visible while you detect." />
            <InfoCard tier="Pro" title="Coverage heatmap" body="The ground you've walked this session, from blue where you passed once to red where you went over it again and again." />
            <InfoCard tier="Pro" title="Session comparison" body="Two to four sessions side by side, or on top of each other with a blend slider, to show the gaps between visits." />
            <InfoCard tier="Free" title="Elevation profile" body="A chart of the session's terrain with its minimum, maximum, range, ascent, descent and average, in meters or feet." />
          </ItemGrid>
        </PageSection>

        <PageSection title="What every session keeps">
          <ItemGrid cols={3}>
            <InfoCard tier="Free" title="A summary against your average" body="Distance, time, speed and climb, each set against your other sessions, with the path, the finds and the weather when you set out." />
            <InfoCard tier="Free" title="History at a glance" body="Every session by date, finds, distance or time, with a line on top: when you were last out, your last find, and sessions this week." />
            <InfoCard tier="Free" title="The map viewer" body="Replay a session on the map, colored by speed or as a heatmap, and open its elevation profile." />
          </ItemGrid>
        </PageSection>

        <PageClosing
          title="Export it, back it up"
          actions={
            <>
              <GooglePlayButton />
              <TextLink href="/overlays">Maps and overlays</TextLink>
            </>
          }
        >
          Every session is stored on your phone. With Pro it exports to SweepTrack JSON, GPX, KML or CSV, and backs up to
          your own Google Drive, encrypted with a passphrase only you hold if you turn that on.
        </PageClosing>
      </main>
      <Footer />
    </I18nProvider>
  );
}
