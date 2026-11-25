import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GooglePlayButton from "@/components/GooglePlayButton";
import FeaturesAll from "@/components/FeaturesAll";
import Screenshots from "@/components/Screenshots";
import { FeatureShot, PageHero, PageSection } from "@/components/PageSection";
import { I18nProvider } from "@/lib/i18n";
import { getDictionary } from "@/lib/getDictionary";

const URL = "https://sweeptrack.pro/features";
const TITLE = "Every Feature in the SweepTrack Pro Metal Detecting App | SweepTrack Pro";
const DESCRIPTION =
  "The full toolkit in SweepTrack 2.0: GPS tracking, map overlays, Finds Intelligence, the Detecting Forecast, offline maps for the US, Radar, the Permission Vault and 45 smaller tools, with Free and Pro marked.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { title: "Every feature in the SweepTrack Pro metal detecting app", description: DESCRIPTION, url: URL, siteName: "SweepTrack Pro", type: "website" },
  twitter: { card: "summary_large_image", title: "Every feature in SweepTrack Pro", description: DESCRIPTION },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebPage", "@id": `${URL}#webpage`, url: URL, name: TITLE, description: DESCRIPTION, isPartOf: { "@type": "WebSite", name: "SweepTrack Pro", url: "https://sweeptrack.pro" }, about: { "@id": "https://sweeptrack.pro/#app" }, mainEntity: { "@id": "https://sweeptrack.pro/#app" }, inLanguage: "en" },
    { "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://sweeptrack.pro" },
      { "@type": "ListItem", position: 2, name: "Features", item: URL },
    ] },
  ],
};

export default function FeaturesPage() {
  const dict = getDictionary("en");
  return (
    <I18nProvider initialLocale="en" initialDict={dict}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header />
      <main>
        <PageHero title="Every tool in the metal detecting app" actions={<GooglePlayButton />} note="Android only.">
          <p>The forecast first, then the 45 smaller tools in version 2.0, grouped by where you use them. The big ones have their own pages.</p>
        </PageHero>

        <PageSection>
          <FeatureShot
            title={dict["spotlight.forecast_title"]}
            desc={dict["spotlight.forecast_desc"]}
            bullets={["b1", "b2", "b3", "b4"].map((b) => dict[`spotlight.forecast_${b}`])}
            src="/screenshots/forecast.webp"
            alt={dict["screenshots.alt_forecast"]}
            tier="Free"
          />
        </PageSection>

        <FeaturesAll />
        <Screenshots />
      </main>
      <Footer />
    </I18nProvider>
  );
}
