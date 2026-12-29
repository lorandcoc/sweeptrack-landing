import { detectorLanguages } from "@/lib/detectorGuide";
import { I18nProvider } from "@/lib/i18n";
import { getDictionary } from "@/lib/getDictionary";
import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Explorer from "@/components/detectors/Explorer";
import SignalLab from "@/components/detectors/SignalLab";
import Bench from "@/components/detectors/Bench";

const title = "How a Metal Detector Works in 3D | MANTICORE & DEUS II";
const description =
  "Explore the Minelab MANTICORE and XP DEUS II in 3D. Compare dimensions, explore an illustrated coil cutaway and build a detector. Sweep over simulated targets.";
const path = "/how-a-metal-detector-works";
const url = "https://sweeptrack.pro" + path;
const image = {
  url: "/detectors/preview.jpg",
  width: 1200,
  height: 630,
  alt: "Illustrated layers of the MANTICORE search coil in SweepTrack’s 3D detector guide",
};

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path, languages: detectorLanguages },
  openGraph: { type: "website", title, description, url, images: [image] },
  twitter: { card: "summary_large_image", title, description, images: [image.url] },
};

const data = {
  "@context": "https://schema.org",
  "@type": ["WebPage", "LearningResource"],
  name: "How a metal detector works",
  description,
  url,
  inLanguage: "en",
  isAccessibleForFree: true,
  image: "https://sweeptrack.pro" + image.url,
  learningResourceType: "Interactive simulation",
  about: ["Electromagnetic induction", "Minelab MANTICORE", "XP DEUS II"],
  hasPart: [
    ["anatomy", "Detector anatomy"],
    ["signal", "From field to signal"],
    ["compare", "Two ways to read the ground"],
  ].map(([id, name]) => ({ "@type": "WebPageElement", name, url: url + "#" + id })),
};

export default function DetectorPage() {
  return (
    <I18nProvider initialLocale="en" initialDict={getDictionary("en")}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
      <Header />
      <main>
        <Explorer />
        <SignalLab />
        <Bench />
      </main>
      <Footer />
    </I18nProvider>
  );
}
