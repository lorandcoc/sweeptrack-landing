import { socialImage } from "@/lib/social";
import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GooglePlayButton from "@/components/GooglePlayButton";
import InfoCard from "@/components/InfoCard";
import { FeatureShot, ItemGrid, PageClosing, PageHero, PageSection, PlanCompare, TextLink } from "@/components/PageSection";
import { I18nProvider } from "@/lib/i18n";
import { getDictionary } from "@/lib/getDictionary";
import Badge from "@/components/Badge";
import FieldDemo, { MobileDemoLink } from "@/components/FieldDemo";

const URL = "https://sweeptrack.pro/finds-intelligence";
const TITLE = "Metal Detecting Find Log and Unsorted Review | SweepTrack Pro";
const DESCRIPTION =
  "Log a metal detecting find with GPS and sort it later. Review photos and notes one find at a time, skip uncertain IDs and see your patterns with Pro.";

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
      { "@type": "ListItem", position: 2, name: "Finds Intelligence", item: URL },
    ] },
  ],
};


export default function FindsIntelligencePage() {
  const dict = getDictionary("en");
  return (
    <I18nProvider initialLocale="en" initialDict={dict}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header />
      <main>
        <PageHero
          id="unsorted-review"
          badges={<Badge tone="free">Free find logging</Badge>}
          title="Mark the spot now and sort your finds at home"
          actions={<><GooglePlayButton /><TextLink href="#finds-intelligence">Explore Finds Intelligence</TextLink></>}
          note="A quick drop saves the spot. Add a photo or a note separately if you want a clue for later."
          aside={<FieldDemo id="unsorted-review" priority />}
        >
          <MobileDemoLink id="unsorted-review" />
          <p>
            Too much dirt to tell if it’s a coin? Tap the lightning bolt while recording to save the GPS position.
            After your session, open <strong>History</strong> and select the outing. With three finds waiting,
            you’ll see <strong>Review 3 unsorted</strong>.
          </p>
          <p>
            In <strong>Unsorted Review</strong>, tap <strong>Coin</strong> for the nickel. The next find opens automatically.
            Unsure about the button? Tap <strong>Skip</strong>. Once you’ve cleaned it and spotted the shank,
            choose <strong>Review skipped</strong> and mark it as a <strong>Relic</strong>.
          </p>
        </PageHero>

        <PageSection id="finds-intelligence">
          <FeatureShot
            title="Finds Intelligence shows which sites paid off"
            desc={dict["spotlight.findsintel_desc"]}
            bullets={["b1", "b2", "b3", "b4"].map((b) => dict[`spotlight.findsintel_${b}`])}
            src="/screenshots/finds-intelligence.webp"
            alt="Finds Intelligence: 62 finds worth $764 at 2.9 an hour, a hot-zone map by value, and collection value by month"
            tier="Pro"
          />
        </PageSection>

        <PageSection title="What it reads from your log" intro="Every figure is computed from the finds you have logged.">
          <ItemGrid cols={3}>
            <InfoCard title="Finds per hour" body="Your true rate, so you can tell a productive site from a slow one." />
            <InfoCard title="Best time of day" body="Your finds by hour of day, in your phone's time zone, with the best three-hour window picked out." />
            <InfoCard title="By type, detector and site" body="Which target types, which machine and which sites carry their weight, by count and by value." />
            <InfoCard title="Collection value by month" body="What your logged finds are worth, month by month over the last year." />
            <InfoCard title="Hot zones" body="A heatmap of where your finds cluster, weighted by value so one gold ring outweighs a pile of pull-tabs. With no values logged, it maps them by count." />
            <InfoCard title="Built from real records" body="Every metric comes from your logged finds. There is no summary score inventing a number." />
          </ItemGrid>
        </PageSection>

        <PageSection title="It only works if you log your finds" intro="Logging is quick, and the free record is enough to start with.">
          <PlanCompare
            free={{ label: "Free record", items: ["Type (one of six)", "Name and notes", "One photo", "Pinned where you stood"] }}
            paid={{
              label: "Pro record",
              items: [
                "Everything in the free record",
                "Value, weight, and depth on a 0 to 40 cm slider",
                "VDI, signal strength (0 to 10) and soil type",
                "An audio note up to 60 s, a video up to 15 s, and up to 5 photos",
              ],
            }}
            note="Type, detector, site and time come from the free record. Value, a Pro field, drives the collection total and the value-weighted hot zones."
          />
        </PageSection>

        <PageSection>
          <FeatureShot
            title="Logging takes a few taps"
            desc="Tap Log find where the target came up and pick its type. The rest is optional: a name, notes and a photo on the free record, and with Pro the depth, value, VDI, signal, soil, an audio note and a video. Everything can be edited later, including the spot on the map."
            bullets={[
              "Save and log another, for a busy patch",
              "Quick drop while recording: one tap now, details later",
              "Each find records the detector you're using",
              "Photos you share leave without their location",
            ]}
            src="/screenshots/find-logger.webp"
            alt="The find logger's details step: name, a depth slider at 8 in, value and weight, notes, the signal diary with VDI, a signal slider and soil type chips"
            reverse
          />
        </PageSection>

        <PageClosing
          title="Start logging on your next outing"
          actions={
            <>
              <GooglePlayButton />
              <TextLink href="/coverage#return-here">Return to a find</TextLink>
            </>
          }
        >
          You can record finds and sort them for free. Upgrade to Pro for the dashboard when you want to compare sites or see your finds per hour.
        </PageClosing>
      </main>
      <Footer />
    </I18nProvider>
  );
}
