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

const URL = "https://sweeptrack.pro/permissions";
const TITLE = "Metal Detecting Permissions and Field History | SweepTrack Pro";
const DESCRIPTION =
  "Keep your landowner permissions with the field boundary. Open Visits here to see past metal detecting sessions by date, with GPS routes and finds.";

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
      { "@type": "ListItem", position: 2, name: "Permissions & Boundaries", item: URL },
    ] },
  ],
};

export default function PermissionsPage() {
  const dict = getDictionary("en");
  return (
    <I18nProvider initialLocale="en" initialDict={dict}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header />
      <main>
        <PageHero
          id="field-history"
          badges={<><Badge tone="free">1 permission free</Badge><Badge tone="premium">Draw boundaries with Pro</Badge></>}
          title="Which visit turned up the silver dime?"
          actions={<><GooglePlayButton /><TextLink href="/coverage#return-here">Return to a saved pin</TextLink></>}
          note="On the live map, Visits here also shows nearby sessions within 250 m. A saved boundary narrows the search to your field."
          aside={<FieldDemo id="field-history" priority />}
        >
          <MobileDemoLink id="field-history" />
          <p>
            You remember the field, but was it October or November? Open <strong>More</strong>, then <strong>Permission Vault</strong>.
            Choose a permission with a saved boundary and tap <strong>Visits here</strong>.
          </p>
          <p>
            <strong>Field History</strong> groups your visits by date. Choose one to see the route and the finds you
            logged that day. In West Field, October brings up a button and a penny. Open the November visit
            and tap pin D to see the photo of the dime.
          </p>
        </PageHero>

        <PageSection>
          <FeatureShot
            title={dict["spotlight.vault_title"]}
            desc={dict["spotlight.vault_desc"]}
            bullets={["b1", "b2", "b3", "b4"].map((b) => dict[`spotlight.vault_${b}`])}
            src="/screenshots/vault-entry.webp"
            alt="A Permission Vault entry: permit dates, the landowner's notes, the site boundary set with 8 points, and the landowner's signature"
          />
        </PageSection>

        <PageSection>
          <FeatureShot
            title={dict["spotlight.perim_title"]}
            desc={dict["spotlight.perim_desc"]}
            bullets={["b1", "b2", "b3", "b4"].map((b) => dict[`spotlight.perim_${b}`])}
            src="/screenshots/perimeter-guard.webp"
            alt="Perimeter Guard during a session: the permitted field outlined in green on the satellite map, with the guard's shield control"
            tier="Pro"
            reverse
          />
        </PageSection>

        <PageSection title="Managing metal detecting permissions">
          <ItemGrid cols={3}>
            <InfoCard tier="Free" title="The Vault" body="Every permission with its status (approved, ask first or denied), landowner, contact, permit number, dates, notes and the landowner's signature. Free keeps 1 entry; Pro is unlimited." />
            <InfoCard tier="Free" title="Expiry reminders" body="Put a permission's expiry date in your phone's calendar with an alert 14 days before, and see what's running out in the Vault and on the forecast screen." />
            <InfoCard tier="Free" title="Kept private" body="The Vault is encrypted on your phone, and screenshots are blocked on its screens." />
            <InfoCard tier="Pro" title="Site boundaries" body="Draw each site's boundary point by point on a full-screen map. It becomes the guard's line and the map in the letter." />
            <InfoCard tier="Pro" title="Permission letter" body="A request or thank-you letter as an A4 PDF, with a second page showing the boundary over the satellite map. The request leaves a box for the landowner to sign." />
            <InfoCard tier="Pro" title="Perimeter Guard" body="While you record, the phone vibrates harder at 15, 8 and 3 m from the edge, then sounds an alarm and an alert once you step outside." />
          </ItemGrid>
        </PageSection>

        <PageClosing
          title="Detect where you're welcome"
          actions={
            <>
              <GooglePlayButton />
              <TextLink href="/trust">How your data is handled</TextLink>
            </>
          }
        >
          Check the expiry date and the agreed boundary before you head back. If permission has lapsed, ask the landowner again.
        </PageClosing>
      </main>
      <Footer />
    </I18nProvider>
  );
}
