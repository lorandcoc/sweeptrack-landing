import type { Metadata } from "next";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GooglePlayButton from "@/components/GooglePlayButton";
import MapCompareSlider from "@/components/MapCompareSlider";
import InfoCard, { StepCard } from "@/components/InfoCard";
import { FeatureShot, ItemGrid, PageClosing, PageHero, PageSection, PlanCompare, TextLink } from "@/components/PageSection";
import { I18nProvider } from "@/lib/i18n";
import { getDictionary } from "@/lib/getDictionary";
import Badge from "@/components/Badge";

const URL = "https://sweeptrack.pro/overlays";
const TITLE = "Custom Map Overlays for Metal Detecting: Import & Align Your Own Maps | SweepTrack Pro";
const DESCRIPTION =
  "Import your own scanned maps, old plats and aerial photos and pin them to the live satellite map in SweepTrack Pro. Control-point alignment with the error in meters, the Old Map layer with old USGS topo maps, coverage heatmaps and offline USGS maps for the US. Android.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { title: "Custom Map Overlays: pin your own maps to the ground", description: DESCRIPTION, url: URL, siteName: "SweepTrack Pro", type: "website" },
  twitter: { card: "summary_large_image", title: "Custom Map Overlays for metal detecting", description: DESCRIPTION },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebPage", "@id": `${URL}#webpage`, url: URL, name: TITLE, description: DESCRIPTION, isPartOf: { "@type": "WebSite", name: "SweepTrack Pro", url: "https://sweeptrack.pro" }, about: { "@id": "https://sweeptrack.pro/#app" }, mainEntity: { "@id": "https://sweeptrack.pro/#app" }, inLanguage: "en" },
    { "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://sweeptrack.pro" },
      { "@type": "ListItem", position: 2, name: "Maps & Overlays", item: URL },
    ] },
  ],
};

const LAYERS = [
  { tier: "Free" as const, title: "Base maps", body: "Satellite, Normal and Terrain. Pick the one that reads best on the ground you're working." },
  { tier: "Pro" as const, title: "Old Map", body: "Old USGS topo maps over the live map in the US, or three historical series in Romania, with a slider to fade between old and new." },
  { tier: "Pro" as const, title: "Your own overlays", body: "Import a scanned map, plat or aerial photo and pin it to the live satellite map." },
  { tier: "Pro" as const, title: "Precision align", body: "Match features to their real spots: two points pin the image, a third shows the error in meters." },
  { tier: "Pro" as const, title: "Coverage heatmap", body: "The ground you've walked this session, from one pass to many." },
  { tier: "Pro" as const, title: "Past tracks", body: "Past sessions as colored paths, or an imported GPX or KML file. Up to 7 at once." },
  { tier: "Pro" as const, title: "Session comparison", body: "Two to four past sessions side by side, or overlaid with a blend slider." },
  { tier: "Pro" as const, title: "Offline maps", body: "Download USGS imagery and USGS topo maps for offline use in the United States." },
];

export default function OverlaysPage() {
  const dict = getDictionary("en");
  return (
    <I18nProvider initialLocale="en" initialDict={dict}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header />
      <main>
        <PageHero
          badges={<><Badge tone="premium">Pro</Badge><Badge tone="neutral">Import your own maps</Badge></>}
          title="Detect with an old map lined up under your track"
          actions={<GooglePlayButton />}
          note="A Pro feature. Android only."
          aside={
            <div className="flex justify-center md:justify-end">
              <div className="phone-frame w-[220px] sm:w-[250px] md:w-full">
                <Image
                  src="/screenshots/custom-overlay.webp"
                  alt="A farm plat aligned over the satellite map in SweepTrack Pro, with the live track and finds on top"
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
            Import a scanned map, an old parcel plat or an aerial photo and align it on the live satellite map, right
            under your GPS track. Then detect with your own reference layer beneath your feet.
          </p>
          <p className="text-base">
            Overlays sit on top of a whole map system: three base maps, the Old Map layer, coverage and past tracks, and
            offline USGS maps for the US when there&apos;s no signal.
          </p>
        </PageHero>

        <PageSection title="The layers" intro="Every layer below lives on the same live map, and you switch them on in Layers as you need them.">
          <ItemGrid>
            {LAYERS.map((l) => (
              <InfoCard key={l.title} tier={l.tier} title={l.title} body={l.body} />
            ))}
          </ItemGrid>
        </PageSection>

        <PageSection title="Importing your own map" intro="Take any map that lives on paper or in a photo and lay it over the real world at true scale.">
          <ItemGrid cols={3}>
            <StepCard n="1" title="Import an image" body="A PNG, JPG or WebP: a scanned old map, a parcel sketch or an aerial photo. PDF isn't supported, so save the page as an image first. Very large scans are reduced to 8,192 px on the long side." />
            <StepCard n="2" title="Line it up by hand" body="Drag to move, pinch to scale, twist to rotate, while the map underneath stays put. Set the opacity anywhere from 10 to 100 percent so the ground reads through." />
            <StepCard n="3" title="Detect on top of it" body="Your overlay stays pinned as you walk, under your live GPS track and your finds." />
          </ItemGrid>
          <div className="mt-12 max-w-4xl">
            <ItemGrid cols={2}>
              <InfoCard title="Stack as many as you like" body="Keep several overlays, name and rename them, show or hide each one, and use a master switch to hide them all. Pro has no limit on how many you pin." />
              <InfoCard title="No location data kept" body="Imported images are stored without their location metadata, and you choose which overlay the opacity control adjusts." />
            </ItemGrid>
          </div>
        </PageSection>

        <PageSection>
          <FeatureShot
            title={dict["spotlight.mapoverlay_title"]}
            desc={dict["spotlight.mapoverlay_desc"]}
            bullets={["b1", "b2", "b3", "b4"].map((b) => dict[`spotlight.mapoverlay_${b}`])}
            src="/screenshots/custom-overlay.webp"
            alt="A plat of the Hollister farm aligned over the live satellite map, with past tracks and finds on top"
            tier="Pro"
          />
        </PageSection>

        <PageSection title="Precision align" intro="When a hand-align isn't tight enough, place control points and let SweepTrack do the math.">
          <ItemGrid cols={3}>
            <InfoCard title="Match features" body="Tap a corner, crossroads or building on your image, then tap the same spot on the real map." />
            <InfoCard title="See the fit in meters" body="Two points fix the image exactly. Add a third and SweepTrack shows the leftover error as an RMS readout in meters." />
            <InfoCard title="Move, scale and rotate only" body="The fit is a similarity transform. It doesn't warp or rubber-sheet the image, so straight roads stay straight." />
          </ItemGrid>
        </PageSection>

        <PageSection>
          <FeatureShot
            title={dict["spotlight.precision_title"]}
            desc={dict["spotlight.precision_desc"]}
            bullets={["b1", "b2", "b3", "b4"].map((b) => dict[`spotlight.precision_${b}`])}
            src="/screenshots/overlay-align.webp"
            alt="The precision align editor: control points matched between the plat and the satellite map, the accuracy line and an opacity slider"
            tier="Pro"
            reverse
          />
        </PageSection>

        <PageSection
          title="The Old Map layer"
          intro="Old Map is a map type in Layers. Switch to it and the old map lies over today's satellite, so vanished homesteads, schools and roads show up where they once stood."
        >
          <div className="max-w-4xl">
            <ItemGrid cols={2}>
              <InfoCard title="United States" body="Old USGS topographic maps, served by Esri's USA Topo layer, across the country." />
              <InfoCard title="Romania" body="Three eHarta series: Soviet 1:50k, Firing Plans 1:20k and Austrian 1:200k. Old Map shows up in Layers when you're inside one of these regions." />
            </ItemGrid>
          </div>
        </PageSection>

        <MapCompareSlider />

        <PageSection title="Free and Pro" intro="The base maps and field tools are free. The overlay system is where Pro earns its keep.">
          <PlanCompare
            free={{
              label: "Free",
              items: [
                "Satellite, Normal and Terrain maps",
                "Compass, ruler, measure and Go To",
                "Up to 5 waypoints on the map",
                "Overlays you saved earlier keep showing",
              ],
            }}
            paid={{
              label: "Pro",
              items: [
                "Import your own overlays, as many as you like",
                "Precision align with the error in meters",
                "The Old Map layer",
                "Coverage heatmap and past tracks",
                "Session comparison, overlaid or side by side",
                "Offline USGS imagery and topo maps (US only)",
              ],
            }}
            note="Pro is a one-time purchase for lifetime access, with no subscription. Google Play and the app show the price in your local currency."
          />
        </PageSection>

        <PageClosing
          title="Try it with a map of your own"
          actions={
            <>
              <GooglePlayButton />
              <TextLink href="/coverage">Track and coverage</TextLink>
            </>
          }
        >
          Overlays are part of SweepTrack Pro. Install the app free and upgrade when you want the map tools.
        </PageClosing>
      </main>
      <Footer />
    </I18nProvider>
  );
}
