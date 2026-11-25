import Header from "@/components/Header";
import Hero from "@/components/Hero";
import MapCompareSlider from "@/components/MapCompareSlider";
import FeatureBento from "@/components/FeatureBento";
import Reveal from "@/components/Reveal";
import HowItWorks from "@/components/HowItWorks";
import FounderNote from "@/components/FounderNote";
import TrustStrip from "@/components/TrustStrip";
import PricingTable from "@/components/PricingTable";
import FAQ from "@/components/FAQ";
import GuidesTeaser from "@/components/GuidesTeaser";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

const jsonLdGraph = [
  {
    "@type": "WebSite",
    "@id": "https://sweeptrack.pro/#website",
    name: "SweepTrack Pro",
    url: "https://sweeptrack.pro",
    publisher: { "@id": "https://sweeptrack.pro/#org" },
    description:
      "Metal detecting app for Android: GPS session tracking, find logging, an Old Map layer, your own map overlays, offline USGS maps for the US, Radar live group positioning, the Permission Vault, Perimeter Guard, a detecting forecast and Google Drive backup.",
    potentialAction: {
      "@type": "SearchAction",
      target: "https://sweeptrack.pro/features",
      "query-input": "required name=search_term_string",
    },
  },
  {
    "@type": "Organization",
    "@id": "https://sweeptrack.pro/#org",
    name: "Loriba",
    legalName: "Coc Lorand-Adrian P.F.A.",
    url: "https://sweeptrack.pro",
    logo: "https://sweeptrack.pro/icon.svg",
    founder: { "@type": "Person", name: "Lorand", url: "https://lorand.cc" },
    sameAs: [
      "https://www.facebook.com/sweeptrackpro",
      "https://www.youtube.com/@SweepTrackPro",
      "https://www.instagram.com/sweeptrackpro",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      email: "support@sweeptrack.pro",
      contactType: "customer support",
    },
  },
  // No aggregateRating/review until real Google Play ratings exist. Fake ratings = Google spam manual action.
  {
    "@type": "SoftwareApplication",
    "@id": "https://sweeptrack.pro/#app",
    name: "SweepTrack Pro",
    applicationCategory: "UtilitiesApplication",
    applicationSubCategory: "Metal Detecting",
    operatingSystem: "Android",
    alternateName: [
      "Metal Detecting App",
      "Metal Detecting App for Android",
      "Metal Detector GPS App",
    ],
    description:
      "Metal detecting GPS app for Android. Record each session on the satellite map and see the ground you covered, log finds where they came up, read your finds with Finds Intelligence, lay old USGS topo maps or your own scanned maps over the live map, detect as a group with Radar, and keep landowner permissions in the Permission Vault.",
    offers: [
      {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
        name: "Free",
        availability: "https://schema.org/InStock",
        priceValidUntil: "2027-12-31",
        description:
          "GPS tracking, 10 sessions a month, finds with a type, name, notes and a photo, 5 waypoints, 1 Permission Vault entry, 1 detector preset, joining Radar groups, the forecast for today and tomorrow, 3 color themes",
      },
      {
        "@type": "Offer",
        price: "39.99",
        priceCurrency: "USD",
        name: "Pro Lifetime",
        availability: "https://schema.org/InStock",
        description: "One-time purchase for lifetime access to every Pro feature, with the in-app Founder badge. No subscription. Google Play shows the price in local currency.",
      },
    ],
    featureList: [
      "GPS session tracking on Satellite, Normal and Terrain maps, with time, distance, speed, finds, altitude, heading, accuracy and top speed on screen",
      "Autosave every minute, with an offer to resume a session after the app was stopped",
      "Old Map layer (Pro): old USGS topographic maps in the US and three historical series in Romania, with an opacity slider",
      "Map overlays (Pro): import a scanned map, plat or aerial photo, align it by hand or with control points, with the fit error in meters",
      "Offline maps (Pro): USGS imagery and USGS topo downloads, United States only",
      "Past tracks on the live map, up to seven at once, and a coverage heatmap of the current session (Pro)",
      "Session comparison of 2 to 4 sessions, overlaid with a blend slider or side by side (Pro)",
      "Find logging: type, name, notes and a photo free; depth, value, weight, VDI, signal strength, soil type, audio, video and up to 5 photos with Pro",
      "Finds Intelligence (Pro): finds per hour, best time of day, breakdowns by type, detector and site, collection value by month, and a hot-zone map",
      "Detector presets: 60 models from 12 brands or a custom machine, with your own notes; each find records the detector used",
      "Waypoints in 11 categories with distance, bearing, navigation and GPX, KML or CSV export (5 free, unlimited with Pro)",
      "Radar live group map: join free with an 8-character code or QR, start a group with Pro; shared Dig, Find, Rally point and Hazard pins, a base, quick messages, a guide arrow, SOS and a daylight countdown",
      "Permission Vault with status, dates, landowner signature and calendar reminders; boundary drawing, a request or thank-you letter PDF and Perimeter Guard with Pro",
      "Perimeter Guard (Pro): warnings at 15, 8 and 3 m from the boundary and an alarm outside it",
      "Measure tool for distance and area in hectares or acres",
      "Detecting Forecast with a 0 to 100 conditions index from soil moisture, wind, temperature and rain; 7 days with Pro",
      "U.S. tide table from NOAA stations, 3, 7 or 14 days (Pro)",
      "Session export to SweepTrack JSON, GPX, KML or CSV (Pro)",
      "Google Drive backup with optional AES-256 passphrase encryption and a daily auto-backup (Pro)",
      "Night Vision red display (Pro), 9 color themes (3 free), Daylight and High Contrast modes",
      "14 languages: English, Romanian, German, Spanish, French, Italian, Portuguese, Dutch, Polish, Russian, Danish, Swedish, Turkish, Hungarian",
      "No ads and no advertising trackers; crash and usage diagnostics are opt-in",
    ],
    url: "https://sweeptrack.pro",
    downloadUrl: "https://play.google.com/store/apps/details?id=com.sweeptrack.native",
    image: "https://sweeptrack.pro/icon-512.png",
    screenshot: [
      "https://sweeptrack.pro/screenshots/tracking.webp",
      "https://sweeptrack.pro/screenshots/offline-maps.webp",
      "https://sweeptrack.pro/screenshots/historical-map.webp",
      "https://sweeptrack.pro/screenshots/permission-vault.webp",
      "https://sweeptrack.pro/screenshots/measure.webp",
      "https://sweeptrack.pro/screenshots/history.webp",
    ],
    inLanguage: ["en", "ro", "de", "es", "fr", "it", "pt", "nl", "pl", "ru", "da", "sv", "tr", "hu"],
    publisher: { "@id": "https://sweeptrack.pro/#org" },
    author: { "@id": "https://sweeptrack.pro/#org" },
  },
  {
    "@type": "WebPage",
    "@id": "https://sweeptrack.pro/#webpage",
    url: "https://sweeptrack.pro",
    name: "Metal Detecting App for Android | SweepTrack Pro",
    isPartOf: { "@id": "https://sweeptrack.pro/#website" },
    about: { "@id": "https://sweeptrack.pro/#app" },
    mainEntity: { "@id": "https://sweeptrack.pro/#app" },
    inLanguage: "en",
  },
];

const breadcrumbLd = {
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://sweeptrack.pro" },
    { "@type": "ListItem", position: 2, name: "Features", item: "https://sweeptrack.pro/features" },
    { "@type": "ListItem", position: 3, name: "Track & Coverage", item: "https://sweeptrack.pro/coverage" },
    { "@type": "ListItem", position: 4, name: "Maps & Overlays", item: "https://sweeptrack.pro/overlays" },
    { "@type": "ListItem", position: 5, name: "Finds Intelligence", item: "https://sweeptrack.pro/finds-intelligence" },
    { "@type": "ListItem", position: 6, name: "Permissions & Boundaries", item: "https://sweeptrack.pro/permissions" },
    { "@type": "ListItem", position: 7, name: "Radar", item: "https://sweeptrack.pro/radar" },
    { "@type": "ListItem", position: 8, name: "Pricing", item: "https://sweeptrack.pro/pricing" },
    { "@type": "ListItem", position: 9, name: "Guides", item: "https://sweeptrack.pro/blog" },
  ],
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [...jsonLdGraph, breadcrumbLd],
};

export default function LandingPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />
      <main>
        <Hero />
        <MapCompareSlider />
        <FeatureBento />
        <Reveal>
          <HowItWorks />
        </Reveal>
        <Reveal>
          <PricingTable />
        </Reveal>
        <Reveal>
          <TrustStrip />
        </Reveal>
        <Reveal>
          <FounderNote />
        </Reveal>
        <Reveal>
          <FAQ />
        </Reveal>
        <Reveal>
          <GuidesTeaser />
        </Reveal>
        <Reveal>
          <CTA />
        </Reveal>
      </main>
      <Footer />
    </>
  );
}
