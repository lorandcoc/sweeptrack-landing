import { socialImage } from "@/lib/social";
import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ComingSoonButton from "@/components/ComingSoonButton";
import GooglePlayButton from "@/components/GooglePlayButton";
import Image from "next/image";
import InfoCard, { StepCard } from "@/components/InfoCard";
import { FeatureShot, ItemGrid, PageClosing, PageHero, PageSection, PlanCompare, TextLink } from "@/components/PageSection";
import { I18nProvider } from "@/lib/i18n";
import { getDictionary } from "@/lib/getDictionary";
import Badge from "@/components/Badge";

const URL = "https://sweeptrack.pro/radar";
const TITLE = "Radar: Your Detecting Group on One Live Map | SweepTrack Pro";
const DESCRIPTION =
  "Radar, built into SweepTrack Pro, puts your whole detecting group on one live map: positions, distance and bearing, shared Dig, Find, Rally point and Hazard pins, quick messages, a guide arrow and an SOS. Joining is free; starting a group needs Pro.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { images: [socialImage], title: "Radar: see your whole detecting group on one live map", description: DESCRIPTION, url: URL, siteName: "SweepTrack Pro", type: "website" },
  twitter: { card: "summary_large_image", title: "Radar: your detecting group on one live map", description: DESCRIPTION },
};

/* Radar is a feature of SweepTrack Pro. The standalone SweepTrack Radar app is
 * not on Google Play (checked 2026-11-25), so it gets no SoftwareApplication
 * node of its own. */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebPage", "@id": `${URL}#webpage`, url: URL, name: TITLE, description: DESCRIPTION, isPartOf: { "@type": "WebSite", name: "SweepTrack Pro", url: "https://sweeptrack.pro" }, about: { "@id": "https://sweeptrack.pro/#app" }, inLanguage: "en" },
    { "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://sweeptrack.pro" },
      { "@type": "ListItem", position: 2, name: "Radar", item: URL },
    ] },
  ],
};

export default function RadarPage() {
  const dict = getDictionary("en");
  return (
    <I18nProvider initialLocale="en" initialDict={dict}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header />
      <main>
        <PageHero
          badges={<><Badge tone="free">Free to join</Badge><Badge tone="premium">Pro to start a group</Badge></>}
          title="See your whole group on one live map"
          actions={<GooglePlayButton />}
          note="Part of SweepTrack Pro on Google Play. Android only."
          aside={
            <div className="flex justify-center md:justify-end">
              <div className="phone-frame w-[220px] sm:w-[250px] md:w-full">
                <Image
                  src="/screenshots/radar.webp"
                  alt={dict["screenshots.alt_livegroup"]}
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
            Radar is the live group map inside SweepTrack Pro. Tap the Radar button on the map, start a group or join one
            with an 8-character code or a QR code, and everyone appears on the same map with their name, distance and
            bearing, updated about every 30 seconds. There&apos;s no account to set up.
          </p>
          <p className="text-base">
            SweepTrack Radar, a free standalone app for friends who don&apos;t use SweepTrack Pro, isn&apos;t on Google
            Play yet. Until it is, everyone joins from SweepTrack Pro, where joining is free.
          </p>
        </PageHero>

        <PageSection>
          <FeatureShot
            title="Find each other, and the spots that matter"
            desc="Tap a teammate, a pin or the base and a guide arrow points the way, with the distance. The member list shows who is online, lagging, stale or paused, with the walking time to each, and warns you when someone has stopped updating."
            bullets={[
              "Shared pins: Dig, Find, Rally point and Hazard",
              "A base where the cars are, set by the group's host",
              "Eight quick messages, from On my way to Found something!",
              "Private spots only you can see, saved on your phone",
            ]}
            src="/screenshots/radar-guide.webp"
            alt="Radar's guide arrow on the map: To Carlos, 0.11 mi south-east, with teammates and shared pins around"
          />
        </PageSection>

        <PageSection title="Up and running in under a minute">
          <ItemGrid cols={3}>
            <StepCard n="1" title="Start a group" body="A SweepTrack Pro owner taps the Radar button and starts a group, and gets an 8-character code, a QR code and a share link." />
            <StepCard n="2" title="Share the code" body="Your detecting buddies type the code or scan the QR in SweepTrack Pro. Joining is free and needs no account." />
            <StepCard n="3" title="Everyone's on the map" body="Each person shows up with their name and the marker they picked (11 icons, 12 colors), updating about every 30 seconds." />
          </ItemGrid>
        </PageSection>

        <PageSection title="What it does on a dig">
          <ItemGrid>
            <InfoCard title="Safety first" body="SOS asks you to confirm, then alerts the whole group with your location. It reaches your group only, not emergency services." />
            <InfoCard title="Find your way back" body="The base marks where the cars are. The guide arrow points to it, to any teammate, to a pin or to one of your private spots." />
            <InfoCard title="Work the site together" body="Drop shared pins and send quick messages: On my way, Wait for me, Heading back, Let's meet up, Found something!, OK, Where are you? and I'm leaving." />
            <InfoCard title="Beat the sunset" body="A daylight chip shows how much light is left and, once a base is set, the time to leave to walk back before dark." />
          </ItemGrid>
        </PageSection>

        <PageSection title="Free and Pro" intro="Joining a group and every safety tool are free. Pro is for whoever starts the group.">
          <PlanCompare
            free={{
              label: "Joining, free",
              items: [
                "Join any group by code or QR",
                "Every member live on your map",
                "Distance, bearing and walking time",
                "SOS, guide arrow and daylight chip",
                "Shared pins and quick messages",
                "Private spots saved on your phone",
              ],
            }}
            paid={{
              label: "Starting a group, Pro",
              items: [
                "Start your own groups",
                "Set the group's base",
                "Extend a group by 12 hours",
                "Everything else in SweepTrack Pro",
              ],
            }}
            note={
              <>
                <span className="text-foreground">SweepTrack Pro</span> is a one-time purchase with no subscription.
                When the free SweepTrack Radar app comes out, Pro owners get its premium features too.
              </>
            }
          />
        </PageSection>

        <PageSection title="Who can see your location">
          <ItemGrid>
            <InfoCard title="No account" body="Radar signs you in anonymously. The only name the group sees is the one you type." />
            <InfoCard title="Only your group" body="Positions are visible only to people who joined with your code. Nothing is public." />
            <InfoCard title="Built to expire" body="A group lasts 12 hours unless its host extends it, and your entry is removed when you leave. If a group is abandoned without anyone leaving, its last positions stay in that expired group until it's deleted. The privacy policy has the details." />
            <InfoCard title="You decide when" body="While you're in a group, SweepTrack keeps sharing your position with the screen off, and a notification says so. Pause sharing at any time, or leave the group." />
          </ItemGrid>
          <p className="mt-10 text-muted">
            Read the <TextLink href="/privacy">privacy policy</TextLink> and the{" "}
            <TextLink href="/privacy-radar">Radar privacy policy</TextLink>, or see how it works{" "}
            <TextLink href="/clubs">for detecting clubs</TextLink>.
          </p>
        </PageSection>

        <PageClosing
          title="Radar is in the app today"
          actions={
            <>
              <GooglePlayButton size="large" />
              <ComingSoonButton />
            </>
          }
        >
          Install SweepTrack Pro, tap the Radar button and join a group free. The standalone SweepTrack Radar app isn&apos;t
          on Google Play yet: join the waitlist and you get the link when it is. Android only for now.
        </PageClosing>
      </main>
      <Footer />
    </I18nProvider>
  );
}
