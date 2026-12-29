import type { Metadata } from "next";
import { articleJsonLd } from "@/lib/blog-meta";
import { localeUrl, type LocaleCode } from "@/lib/getDictionary";
import { alternateLanguages, OG_LOCALE } from "@/lib/landingMetadata";
import { GPS_GUIDE } from "@/lib/productPaths";
import { socialImage } from "@/lib/social";
import { propsFor, type PageId } from "./copy";

function details(page: PageId, locale: LocaleCode) {
  const suffix = page === "gps" ? GPS_GUIDE : "/" + page;
  const { title, description } = propsFor(page, locale).copy;
  return { url: localeUrl(locale, suffix), suffix, title, description };
}

export function productMetadata(page: PageId, locale: LocaleCode): Metadata {
  const { url, suffix, title, description } = details(page, locale);
  const card = { title, description, images: [socialImage] };
  return {
    title: { absolute: page === "gps" && title.length + " | SweepTrack Pro".length <= 60 ? title + " | SweepTrack Pro" : title },
    description,
    alternates: { canonical: url, languages: alternateLanguages(suffix) },
    openGraph: {
      ...card, url, siteName: "SweepTrack Pro", locale: OG_LOCALE[locale],
      ...(page === "gps"
        ? { type: "article" as const, publishedTime: "2026-02-25", modifiedTime: "2026-12-27", authors: ["Lorand"] }
        : { type: "website" as const }),
    },
    twitter: { ...card, card: "summary_large_image" },
  };
}

export function productSchema(page: PageId, locale: LocaleCode) {
  const { url, title, description } = details(page, locale);
  if (page === "gps") {
    return {
      ...articleJsonLd({
        slug: GPS_GUIDE.slice("/blog/".length), title, description,
        publishedDate: "2026-02-25", updatedDate: "2026-12-27",
        image: "/demos/continue-session.webp",
      }),
      url, inLanguage: locale, mainEntityOfPage: { "@type": "WebPage", "@id": url },
    };
  }
  const { dict } = propsFor(page, locale);
  const app = { "@id": "https://sweeptrack.pro/#app" };
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage", "@id": url + "#webpage", url, name: title, description,
        inLanguage: locale, isPartOf: { "@id": "https://sweeptrack.pro/#website" },
        about: app, mainEntity: app,
      },
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: dict["header.nav_home"], item: localeUrl(locale) },
        { "@type": "ListItem", position: 2, name: title.split(" | ")[0], item: url },
      ] },
    ],
  };
}
