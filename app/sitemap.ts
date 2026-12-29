import { detectorLanguages } from "@/lib/detectorGuide";
import type { MetadataRoute } from "next";
import { tools, toolsPath, toolAlternates } from "@/lib/fieldTools";
import { fieldIds } from "@/lib/fieldFeatures";
import { fieldVideo } from "@/lib/fieldVideos";
import { POSTS } from "@/lib/posts";
import { LOCALES, localeUrl } from "@/lib/getDictionary";
import { alternateLanguages } from "@/lib/landingMetadata";
import { PRODUCTS, GPS_GUIDE } from "@/lib/productPaths";

const BASE = "https://sweeptrack.pro";
const SITE_LAST_MODIFIED = "2026-12-27";
const RADAR_PRIVACY_UPDATED = "2026-12-26";
const LEGAL_LAST_MODIFIED = "2026-11-15";

function variants(suffix: string, priority: number, changeFrequency: "weekly" | "monthly" | "yearly" = "weekly"): MetadataRoute.Sitemap {
  const languages = alternateLanguages(suffix);
  return LOCALES.map((locale) => ({
    url: localeUrl(locale, suffix),
    lastModified: !suffix || (locale === "en" && ["/features", "/coverage", "/permissions", "/finds-intelligence"].includes(suffix))
      ? "2026-12-29"
      : suffix === "/radar" || suffix === "/clubs" ? "2026-12-28" : SITE_LAST_MODIFIED,
    changeFrequency,
    priority: !suffix && locale === "en" ? 1 : priority,
    alternates: { languages },
  }));
}

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...[undefined, ...tools].map(tool => ({
      url: BASE + toolsPath + (tool ? "/" + tool.slug : ""),
      lastModified: "2026-12-29",
      alternates: { languages: toolAlternates(tool?.key) },
    })),
    ...variants("", 0.9),
    { url: detectorLanguages.en, lastModified: "2026-12-29", changeFrequency: "monthly", priority: 0.9, alternates: { languages: detectorLanguages } },
    ...PRODUCTS.flatMap((page) => {
      if (page === "trust") return variants("/trust", 0.5, "yearly");
      if (page === "whats-new") return variants("/whats-new", 0.6, "monthly");
      return variants("/" + page, 0.8, page === "clubs" || page === "iphone" ? "monthly" : "weekly");
    }),
    ...fieldIds.map((id) => {
      const video = fieldVideo(id);
      return {
        url: video.url, lastModified: "2026-12-29",
        videos: [{
          title: video.title, description: video.description,
          thumbnail_loc: video.thumbnail, content_loc: video.content,
          duration: video.seconds, publication_date: video.uploaded,
        }],
      };
    }),
    { url: BASE + "/blog", lastModified: "2026-12-29", changeFrequency: "weekly", priority: 0.9 },
    ...variants(GPS_GUIDE, 0.8, "monthly"),
    ...POSTS.filter((post) => "/blog/" + post.slug !== GPS_GUIDE).map((post) => ({
      url: BASE + "/blog/" + post.slug,
      lastModified: post.updatedDate ?? post.publishedDate,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { url: `${BASE}/privacy`, lastModified: LEGAL_LAST_MODIFIED, changeFrequency: "yearly", priority: 0.3 },
    { url: `${BASE}/radar/data-deletion`, lastModified: RADAR_PRIVACY_UPDATED, changeFrequency: "yearly", priority: 0.3 },
    { url: `${BASE}/privacy-radar`, lastModified: RADAR_PRIVACY_UPDATED, changeFrequency: "yearly", priority: 0.3 },
    { url: `${BASE}/terms`, lastModified: LEGAL_LAST_MODIFIED, changeFrequency: "yearly", priority: 0.3 },
    { url: `${BASE}/data-deletion`, lastModified: LEGAL_LAST_MODIFIED, changeFrequency: "yearly", priority: 0.3 },
  ];
}
