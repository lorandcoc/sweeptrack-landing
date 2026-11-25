import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GooglePlayButton from "@/components/GooglePlayButton";
import Image from "next/image";
import InfoCard from "@/components/InfoCard";
import { FeatureShot, ItemGrid, PageClosing, PageHero, PageSection, TextLink } from "@/components/PageSection";
import { I18nProvider } from "@/lib/i18n";
import { getDictionary } from "@/lib/getDictionary";
import Badge from "@/components/Badge";

const URL = "https://sweeptrack.pro/permissions";
const TITLE = "Permissions & Boundaries for Metal Detecting | SweepTrack Pro";
const DESCRIPTION =
  "Keep every landowner permission in one place with its dates, boundary and signature, write the request as a PDF letter, get a calendar alert before a permission runs out, and let Perimeter Guard warn you near the boundary. Android.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { title: "Permissions & Boundaries for metal detecting", description: DESCRIPTION, url: URL, siteName: "SweepTrack Pro", type: "website" },
  twitter: { card: "summary_large_image", title: "Permissions & Boundaries for metal detecting", description: DESCRIPTION },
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
          badges={<><Badge tone="free">1 permission free</Badge><Badge tone="premium">Letter PDF, boundary and Guard: Pro</Badge></>}
          title="Permission in writing, and a warning before you cross the line"
          actions={<GooglePlayButton />}
          note="Android only."
          aside={
            <div className="flex justify-center md:justify-end">
              <div className="phone-frame w-[220px] sm:w-[250px] md:w-full">
                <Image
                  src="/screenshots/permission-vault.webp"
                  alt={dict["screenshots.alt_permission"]}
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
            Keep each landowner&apos;s permission with its dates, boundary and signature in one place, write the request
            as a PDF, and let your phone warn you before you cross the line you agreed to.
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

        <PageSection title="The permission tools">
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
          Keep your permissions straight and your boundaries honest, and you keep your access.
        </PageClosing>
      </main>
      <Footer />
    </I18nProvider>
  );
}
