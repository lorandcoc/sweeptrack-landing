/**
 * Canonical blog post list — single source of truth for slug, SEO title, and
 * published date. Imported by:
 *   - app/blog/feed.xml/route.ts  (RSS feed)
 *   - app/sitemap.ts              (XML sitemap)
 *   - app/blog/page.tsx           (index, for the slug list — UI titles/excerpts
 *                                  stay local to the index since cards use shorter
 *                                  card-friendly variants)
 *
 * Title and publishedDate here MUST match the TITLE and PUBLISHED constants
 * inside each app/blog/<slug>/page.tsx so feed and sitemap stay in lockstep
 * with what the post page actually renders.
 */

import { FIELD_NOTES } from "./fieldNotes";

export type BlogCategory =
  | "tutorials"
  | "guides"
  | "tips"
  | "location"
  | "beach"
  | "beginners"
  | "gear";

export interface PostMeta {
  slug: string;
  title: string;
  publishedDate: string;
  /** Set when a post is substantially rewritten; drives sitemap lastmod and dateModified. */
  updatedDate?: string;
  category: BlogCategory;
}

export const POSTS: readonly PostMeta[] = [
  ...FIELD_NOTES,
  { slug: "metal-detecting-laws-in-germany", title: "Metal Detecting in Germany by Federal State", publishedDate: "2026-12-29", category: "location" },
  // Guides
  { slug: "choosing-a-metal-detecting-app", title: "How to Choose a Field Companion App for Metal Detecting", publishedDate: "2026-12-29", category: "guides" },
  { slug: "how-to-use-old-maps-for-metal-detecting", title: "Old Maps for Metal Detecting: Where to Find Them Free", publishedDate: "2026-02-28", updatedDate: "2026-12-29", category: "guides" },
  { slug: "metal-detecting-permission-letter-template", title: "Metal Detecting Permission Letter: Free Printable Template (PDF)", publishedDate: "2026-03-18", updatedDate: "2026-09-29", category: "guides" },
  { slug: "how-to-track-metal-detecting-sessions-gps", title: "How to Track Your Metal Detecting Sessions with GPS", publishedDate: "2026-02-25", updatedDate: "2026-12-27", category: "guides" },
  { slug: "detecting-as-a-group-with-radar", title: "Detecting as a Group: Live Positions with Radar", publishedDate: "2026-06-24", updatedDate: "2026-12-28", category: "guides" },

  // Beginners
  { slug: "metal-detecting-for-beginners", title: "Metal Detecting for Beginners: What You Need to Know", publishedDate: "2026-03-06", category: "beginners" },

  // Tips
  { slug: "best-weather-conditions-for-metal-detecting", title: "Best Weather Conditions for Metal Detecting (And When to Stay Home)", publishedDate: "2026-02-04", updatedDate: "2026-11-25", category: "tips" },

  // Beach
  { slug: "beach-metal-detecting-tide-timing", title: "Beach Metal Detecting: The Best Tide Times and Where to Search", publishedDate: "2026-01-14", updatedDate: "2026-11-25", category: "beach" },

  // Tutorials
  { slug: "detecting-forecast-guide", title: "Detecting Forecast: Plan Every Session by the Numbers", publishedDate: "2026-02-13", updatedDate: "2026-11-25", category: "tutorials" },
  { slug: "setting-up-perimeter-guard", title: "Setting Up Perimeter Guard: Stay Within Your Permitted Zone", publishedDate: "2026-03-27", updatedDate: "2026-11-25", category: "tutorials" },
  { slug: "using-the-permission-vault", title: "Using the Permission Vault to Manage Landowner Permissions", publishedDate: "2026-04-08", updatedDate: "2026-11-25", category: "tutorials" },
  { slug: "downloading-offline-maps", title: "Downloading Offline Maps for Metal Detecting Without Cell Service", publishedDate: "2026-02-16", updatedDate: "2026-11-25", category: "tutorials" },
  { slug: "using-track-overlay", title: "Using Track Overlay to See Where You Already Walked", publishedDate: "2026-04-11", updatedDate: "2026-12-29", category: "tutorials" },
  { slug: "cloud-backup-google-drive", title: "Cloud Backup: Never Lose Your Detecting Data", publishedDate: "2026-02-07", updatedDate: "2026-11-25", category: "tutorials" },
  { slug: "night-vision-mode", title: "Night Vision Mode for Dawn and Dusk Detecting", publishedDate: "2026-03-21", updatedDate: "2026-11-25", category: "tutorials" },
  { slug: "logging-finds-photo-video-audio", title: "Logging Finds with Photos, Videos, and Audio Notes", publishedDate: "2026-03-03", updatedDate: "2026-11-25", category: "tutorials" },
  { slug: "comparing-sessions-overlay-split", title: "Comparing Sessions: Overlay and Split View", publishedDate: "2026-02-10", updatedDate: "2026-11-25", category: "tutorials" },
  { slug: "exporting-sessions-gpx-kml-csv", title: "Exporting Sessions as GPX, KML, or CSV", publishedDate: "2026-02-19", updatedDate: "2026-11-25", category: "tutorials" },
  { slug: "understanding-session-statistics", title: "Understanding Your Session Statistics", publishedDate: "2026-04-02", updatedDate: "2026-11-25", category: "tutorials" },
  { slug: "share-card", title: "Share Card: A Vertical Summary of Your Session", publishedDate: "2026-03-30", updatedDate: "2026-11-25", category: "tutorials" },
  { slug: "import-and-georeference-your-own-maps", title: "Import and Align Your Own Maps Over Satellite", publishedDate: "2026-06-24", updatedDate: "2026-11-25", category: "tutorials" },
  { slug: "finds-intelligence-dashboard", title: "Finds Intelligence: See What Your Data Is Telling You", publishedDate: "2026-06-24", updatedDate: "2026-11-25", category: "tutorials" },
  { slug: "using-the-tide-table", title: "Using the Tide Table to Time Beach Sessions", publishedDate: "2026-06-24", updatedDate: "2026-11-25", category: "tutorials" },
  { slug: "marking-sites-with-waypoints", title: "Marking Sites with Waypoints You Can Navigate Back To", publishedDate: "2026-06-24", category: "tutorials" },
  { slug: "reading-session-elevation-profiles", title: "Reading the Elevation Profile of a Session", publishedDate: "2026-06-24", updatedDate: "2026-11-25", category: "tutorials" },
  { slug: "browsing-your-finds-photo-gallery", title: "Browsing Every Find Photo in One Gallery", publishedDate: "2026-06-24", updatedDate: "2026-11-25", category: "tutorials" },

  // Location / Laws
  { slug: "best-places-to-metal-detect-in-texas", title: "Best Places to Metal Detect in Texas", publishedDate: "2026-01-29", updatedDate: "2026-12-29", category: "location" },
  { slug: "best-places-to-metal-detect-in-florida", title: "Best Places to Metal Detect in Florida", publishedDate: "2026-01-23", updatedDate: "2026-12-29", category: "location" },
  { slug: "best-places-to-metal-detect-in-ohio", title: "Best Places to Metal Detect in Ohio", publishedDate: "2026-01-26", updatedDate: "2026-12-29", category: "location" },
  { slug: "best-places-to-metal-detect-in-virginia", title: "Best Places to Metal Detect in Virginia", publishedDate: "2026-02-01", updatedDate: "2026-12-29", category: "location" },
  { slug: "best-places-to-metal-detect-in-california", title: "Best Places to Metal Detect in California", publishedDate: "2026-01-20", updatedDate: "2026-12-29", category: "location" },
  { slug: "metal-detecting-laws-in-the-uk", title: "Metal Detecting in the UK by Nation", publishedDate: "2026-03-12", updatedDate: "2026-12-29", category: "location" },
  { slug: "metal-detecting-laws-in-the-us", title: "Metal Detecting Laws in the US by State", publishedDate: "2026-03-15", updatedDate: "2026-12-29", category: "location" },
  { slug: "metal-detecting-laws-in-australia", title: "Metal Detecting in Australia and Fossicking Rules", publishedDate: "2026-03-09", updatedDate: "2026-12-29", category: "location" },
  { slug: "where-to-metal-detect-near-me", title: "Places to Metal Detect Near Me – Park Maps and Permissions", publishedDate: "2026-04-14", updatedDate: "2026-12-29", category: "location" },

  // Gear
  { slug: "best-metal-detectors-under-500", title: "Best Metal Detectors Under $500 in 2026: 9 Picks Compared", publishedDate: "2026-01-17", updatedDate: "2026-09-29", category: "gear" },
];

export const POSTS_BY_SLUG: ReadonlyMap<string, PostMeta> = new Map(
  POSTS.map((p) => [p.slug, p]),
);
