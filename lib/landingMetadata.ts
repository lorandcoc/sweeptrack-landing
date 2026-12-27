import { socialImage } from "@/lib/social";
import type { Metadata } from "next";
import { getDictionary, LOCALES, localeUrl, type LocaleCode } from "./getDictionary";

/**
 * Open Graph locale tag for each supported language. Used in the og:locale meta.
 */
const OG_LOCALE: Record<LocaleCode, string> = {
  en: "en_US",
  ro: "ro_RO",
  de: "de_DE",
  es: "es_ES",
  fr: "fr_FR",
  nl: "nl_NL",
  pl: "pl_PL",
  it: "it_IT",
  pt: "pt_PT",
  sv: "sv_SE",
  tr: "tr_TR",
  da: "da_DK",
  hu: "hu_HU",
  ru: "ru_RU",
};

export function landingMetadata(locale: LocaleCode): Metadata {
  const url = localeUrl(locale);
  const dict = getDictionary(locale);
  const title = dict["seo.title"];
  const description = dict["seo.description"];
  const languages: Record<string, string> = {};
  for (const l of LOCALES) {
    languages[l] = localeUrl(l);
  }
  languages["x-default"] = localeUrl("en");

  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: url,
      languages,
      types: { "application/rss+xml": "https://sweeptrack.pro/blog/feed.xml" },
    },
    openGraph: {
      images: [socialImage],
      title,
      description,
      url,
      siteName: "SweepTrack Pro",
      type: "website",
      locale: OG_LOCALE[locale],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}
