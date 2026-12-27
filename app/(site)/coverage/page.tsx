import { socialImage } from "@/lib/social";
import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GooglePlayButton from "@/components/GooglePlayButton";
import InfoCard from "@/components/InfoCard";
import { FeatureShot, ItemGrid, PageClosing, PageHero, PageSection, TextLink } from "@/components/PageSection";
import { I18nProvider } from "@/lib/i18n";
import { getDictionary } from "@/lib/getDictionary";
import Badge from "@/components/Badge";
import FieldDemo, { MobileDemoLink } from "@/components/FieldDemo";

const URL = "https://sweeptrack.pro/coverage";
const TITLE = "Metal Detecting GPS Tracks and Repeat Visits | SweepTrack Pro";
const DESCRIPTION =
  "Continue a metal detecting session with older GPS tracks in different colors. See gaps on the live map or follow a bearing back to a saved find.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { images: [socialImage], title: TITLE, description: DESCRIPTION, url: URL, siteName: "SweepTrack Pro", type: "website" },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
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
          id="continue-session"
          badges={<Badge tone="free">Free · 10 sessions a month</Badge>}
          title="Find the strip you missed last time"
          actions={<><GooglePlayButton /><TextLink href="#return-here">Go back to a find</TextLink></>}
          note="GPS tracks where you walked. The width of each sweep is up to you."
          aside={<FieldDemo id="continue-session" priority />}
        >
          <MobileDemoLink id="continue-session" />
          <p>
            Back at the same field? Open your last visit in <strong>History</strong>. Tap <strong>Continue session</strong>,
            then <strong>Start</strong>. Your earlier paths appear as dashed lines, each visit in its own color.
          </p>
          <p>
            Here, blue marks your first visit and orange marks your second. The solid green line is where
            you walk today. When you stop, the summary shows all three together. Each visit keeps its own
            time, distance and finds.
          </p>
        </PageHero>

        <PageSection id="return-here">
          <div className="grid items-center gap-10 md:grid-cols-[260px_minmax(0,1fr)] lg:grid-cols-[290px_minmax(0,1fr)] lg:gap-24">
            <div className="md:order-last max-w-2xl">
              <p className="st-label mb-4">Return Here</p>
              <h2 className="accent-rule font-display st-h2">Get back to the spot where you dug that dime</h2>
              <div className="mt-5 md:hidden"><MobileDemoLink id="return-here" /></div>
              <p className="mt-5 text-lg text-muted leading-relaxed">
                Open <strong>Find Log</strong> and choose the dime. Check its photo and map pin, then tap <strong>Return here</strong>.
                Follow the arrow and watch the distance drop as you walk.
              </p>
              <p className="mt-4 text-lg text-muted leading-relaxed">
                When you reach the GPS accuracy radius, put your coil down and sweep around the pin.
                If you only remember the field, <TextLink href="/permissions#field-history">look up the visit by date</TextLink>.
              </p>
              <div className="mt-7"><GooglePlayButton /></div>
              <p className="mt-5 text-sm text-muted">To pick up where you stopped walking, open the session and choose Return to last point.</p>
            </div>
            <FieldDemo id="return-here" />
          </div>
        </PageSection>

        <PageSection>
          <FeatureShot
            title={dict["spotlight.engine_title"]}
            desc={dict["spotlight.engine_desc"]}
            bullets={["b1", "b2", "b3", "b4"].map((b) => dict[`spotlight.engine_${b}`])}
            src="/screenshots/session-map.webp"
            alt="A finished session in the map viewer: tight parallel lanes across a field, with each find marked where it came up"
          />
        </PageSection>

        <PageSection title="Compare separate GPS tracks" intro="Continue Session links visits as you record them. To compare older sessions you recorded separately, use Tracks or Session comparison with Pro.">
          <ItemGrid>
            <InfoCard tier="Pro" title="Tracks" body="Load up to seven past sessions onto the live map as colored paths, or a GPX or KML file, so covered ground stays visible while you detect." />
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
          title="Keep your routes when you change phones"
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
