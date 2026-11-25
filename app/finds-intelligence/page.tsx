import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GooglePlayButton from "@/components/GooglePlayButton";
import InfoCard from "@/components/InfoCard";
import { FeatureShot, ItemGrid, PageClosing, PageHero, PageSection, PlanCompare, TextLink } from "@/components/PageSection";
import { I18nProvider } from "@/lib/i18n";
import { getDictionary } from "@/lib/getDictionary";
import Badge from "@/components/Badge";

const URL = "https://sweeptrack.pro/finds-intelligence";
const TITLE = "Finds Intelligence: Know Where to Dig Next | SweepTrack Pro";
const DESCRIPTION =
  "Finds Intelligence reads every find you've logged: finds per hour, your best time of day, breakdowns by type, detector and site, collection value by month, and a hot-zone map weighted by value. Android, Pro.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { title: "Finds Intelligence: know where to dig next", description: DESCRIPTION, url: URL, siteName: "SweepTrack Pro", type: "website" },
  twitter: { card: "summary_large_image", title: "Finds Intelligence for metal detecting", description: DESCRIPTION },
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
          badges={<><Badge tone="premium">Pro</Badge><Badge tone="free">Find logging is free</Badge></>}
          title="What your find log says about where to dig"
          actions={<GooglePlayButton />}
          note="A Pro feature. Android only."
        >
          <p>
            Finds Intelligence reads every find you have logged and shows what is working: your finds per hour, the
            time of day you do best, and which sites pay off, so your next Saturday goes to ground that produces.
          </p>
        </PageHero>

        <PageSection>
          <FeatureShot
            title={dict["spotlight.findsintel_title"]}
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
              <TextLink href="/coverage">Track and coverage</TextLink>
            </>
          }
        >
          Finds Intelligence is part of SweepTrack Pro. Install the app free, log your finds, and the dashboard fills in
          as your history grows.
        </PageClosing>
      </main>
      <Footer />
    </I18nProvider>
  );
}
