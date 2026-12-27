import { socialImage } from "@/lib/social";
import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { I18nProvider } from "@/lib/i18n";
import { getDictionary } from "@/lib/getDictionary";
import Badge from "@/components/Badge";
import { sitePlayUrl } from "@/lib/playStore";
import InfoCard, { StepCard } from "@/components/InfoCard";
import { ButtonLink, ItemGrid, PageClosing, PageHero, PageSection, PlanCompare, TextLink } from "@/components/PageSection";

const URL = "https://sweeptrack.pro/clubs";
const TITLE = "Live GPS Map for Metal Detecting Clubs";
const DESCRIPTION =
  "Run a metal detecting club? With Radar in SweepTrack Pro, every member sees the whole group live on one map on dig days, with an SOS, a shared base, shared pins and a countdown to dark. Members join free; the organizer starts the group with Pro.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: {
    images: [socialImage],
    title: "SweepTrack for detecting clubs: your whole club on one live map",
    description: DESCRIPTION,
    url: URL,
    siteName: "SweepTrack Pro",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SweepTrack for detecting clubs",
    description: DESCRIPTION,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: TITLE,
  description: DESCRIPTION,
  url: URL,
  isPartOf: { "@type": "WebSite", name: "SweepTrack Pro", url: "https://sweeptrack.pro" },
  about: {
    "@type": "SoftwareApplication",
    name: "SweepTrack Pro",
    operatingSystem: "Android",
    applicationCategory: "UtilitiesApplication",
    url: "https://sweeptrack.pro",
  },
  publisher: { "@type": "Organization", name: "Loriba", url: "https://sweeptrack.pro" },
};

// Pre-filled inquiry so an officer can tell us about their club in one tap.
const CLUB_MAILTO =
  "mailto:support@sweeptrack.pro" +
  "?subject=" +
  encodeURIComponent("SweepTrack club program: [your club name]") +
  "&body=" +
  encodeURIComponent(
    [
      "Club name:",
      "Region / area:",
      "Approx. members:",
      "Your role (organizer / president / officer):",
      "Do you run group digs or rallies?:",
      "",
      "We'd like to try Radar for our club's dig days.",
    ].join("\n"),
  );



export default function ClubsPage() {
  const dict = getDictionary("en");
  return (
    <I18nProvider initialLocale="en" initialDict={dict}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header />
      <main>
        <PageHero
          badges={<><Badge tone="free">Members join free</Badge><Badge tone="premium">The organizer hosts with Pro</Badge></>}
          title="Put your whole club on one live map"
          actions={<ButtonLink href={CLUB_MAILTO}>Tell us about your club</ButtonLink>}
          note="Members join free from SweepTrack Pro; the organizer starts the group with Pro. Android only."
        >
          <p>
            On a club dig or a weekend rally, Radar shows every member live on one shared map: who is where and how far
            out, with an SOS, a shared base for the cars, and a chip that says when to head back before dark.
          </p>
          <p className="text-base">
            You start the group, and members join free with a code or QR. There&apos;s no account to set up: they
            install SweepTrack Pro, type the code and they&apos;re on the map.
          </p>
        </PageHero>

        <PageSection
          title="A club dig is a lot of people on a lot of ground"
          intro="Radar keeps the group accounted for without anyone shouting across a field or losing a new member behind a hedge."
        >
          <ItemGrid>
            <InfoCard title="Nobody gets lost" body="Every member is a live marker with their name, and the member list flags anyone who has stopped updating. New members and solo wanderers stay accounted for all day." />
            <InfoCard title="Safety the group can see" body="SOS alerts the whole group with the member's location. The shared base and the guide arrow get everyone back to the cars." />
            <InfoCard title="Coordinate the dig" body="Drop shared pins (Dig, Find, Rally point, Hazard) and send quick messages such as Let's meet up, Found something! or Heading back." />
            <InfoCard title="Beat the sunset" body="A daylight chip tells each member when to start back, from how far they are from the base." />
          </ItemGrid>
        </PageSection>

        <PageSection title="Your club is on the map in a minute" intro="One organizer hosts. Everyone else joins free. That is the whole setup.">
          <ItemGrid cols={3}>
            <StepCard n="1" title="An organizer starts it" body="A club officer on SweepTrack Pro taps the Radar button and starts a group, and gets an 8-character code, a QR code and a share link." />
            <StepCard n="2" title="Members join free" body="Send the code or QR to the club. Members install SweepTrack Pro free and join in seconds. No account and no cost." />
            <StepCard n="3" title="The whole club is live" body="Everyone shows up on one shared live map, refreshing about every 30 seconds, with names, distance and every safety and teamwork tool. A group lasts 12 hours, and the organizer can extend it." />
          </ItemGrid>
        </PageSection>

        <PageSection title="The officer kit" intro="Tell us about your club and we'll send what you need to bring the members on board.">
          <ItemGrid>
            <InfoCard title="A one-pager to forward" body="A clear How our club uses Radar explainer you can drop straight into your group chat or email list." />
            <InfoCard title="A join card with QR" body="A printable code-and-QR card to post in your Facebook group or hand out at the next meet." />
            <InfoCard title="Paste-in group copy" body="Ready-to-send wording for your group chat so members know exactly what to install and why." />
            <InfoCard title="Help for the organizer" body="Members join free; the organizer starts the group with SweepTrack Pro. Get in touch and we will help you get set up." />
          </ItemGrid>
          <div className="mt-10">
            <ButtonLink href={CLUB_MAILTO}>Tell us about your club</ButtonLink>
          </div>
        </PageSection>

        <PageSection
          title="Free for the club, Pro for the organizer"
          intro="Joining a group and every safety tool are free for good. One organizer hosts the group with SweepTrack Pro, which also unlocks the full field toolkit for them."
        >
          <PlanCompare
            free={{
              label: "Every member, free",
              items: [
                "Join the group by code or QR, no account",
                "Every member live on the map, by name",
                "SOS, the guide arrow and the daylight chip",
                "Shared pins and quick messages",
                "Private spots saved on their own phone",
              ],
            }}
            paid={{
              label: "The organizer, on Pro",
              items: [
                "Start your club's groups and extend them",
                "The full SweepTrack Pro field toolkit",
                "Coverage heatmaps and session comparison",
                "Offline USGS maps (US) and the Old Map layer",
                "Encrypted backup of the club's records you keep",
              ],
            }}
            note="Pro is a one-time purchase for lifetime access. The price in your local currency is shown in Google Play and in the app. Talk to us about getting your club organizers set up."
          />
        </PageSection>

        <PageSection
          title="Who can see the club's positions"
          intro="Detectorists guard their permissions. Radar is built so live location is shared with your group and nobody else."
        >
          <div className="max-w-4xl">
            <ItemGrid cols={2}>
              <InfoCard title="Visible only to your group" body="Live positions are shown only to members who joined with your code. Nothing is public, and a guessed code will not quietly scrape locations." />
              <InfoCard title="No account, ever" body="Radar signs in anonymously. No name, email, or phone number required for a member to join the map." />
              <InfoCard title="Built to expire" body="Groups expire on their own, and a member's entry drops off the moment they leave. We keep no running history of where the club has been. If a group is abandoned mid-dig, its last shared pins stay locked to the members inside that expired group until it's deleted." />
              <InfoCard title="Shared only while in a group" body="A member shares their position only while they're in a group, with the screen on or off and a notification showing. They can pause sharing or leave at any time." />
            </ItemGrid>
          </div>
          <p className="mt-10 text-muted">
            Read the <TextLink href="/privacy-radar">Radar privacy policy</TextLink>, or see{" "}
            <TextLink href="/radar">how Radar works</TextLink>.
          </p>
        </PageSection>

        <PageClosing
          title="Before your next club dig"
          actions={
            <>
              <ButtonLink href={CLUB_MAILTO}>Tell us about your club</ButtonLink>
              <TextLink href={sitePlayUrl("clubs")}>Get SweepTrack Pro</TextLink>
            </>
          }
        >
          Tell us your club name, where you detect, and how many of you there are. We will help your organizers get set
          up.
        </PageClosing>
      </main>
      <Footer />
    </I18nProvider>
  );
}
