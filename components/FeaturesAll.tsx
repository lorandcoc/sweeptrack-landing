"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import Badge from "./Badge";
import { localHref } from "@/lib/productPaths";
import { useI18n, type TranslationKey } from "@/lib/i18n";

/* ─── Categories ───
 * Every tile belongs to one category; the filter buttons show one category.
 * PRO lists the tiles that need the one-time purchase, as the app gates them
 * (the facts are in components/PricingTable.tsx). Free tiles carry no tag.
 */

type CategoryId = "map" | "finds" | "research" | "sessions" | "polish";

const CATEGORIES: { id: CategoryId; labelKey: TranslationKey; keys: string[] }[] = [
  {
    id: "map",
    labelKey: "featuresall.cat_map",
    keys: ["mapoverlay", "oldmap", "tracks", "heatmap", "measure", "backtostart", "compass", "ruler", "nightvision"],
  },
  {
    id: "finds",
    labelKey: "featuresall.cat_finds",
    keys: ["findlogger", "pindrop", "colorpins", "signaldiary", "editfinds", "findsearch", "photogallery", "findsintel", "presets"],
  },
  {
    id: "research",
    labelKey: "featuresall.cat_research",
    keys: ["forecast", "verdict", "moon", "tidetable", "waypoints", "locationsearch", "permissionletter", "calendarreminder"],
  },
  {
    id: "sessions",
    labelKey: "featuresall.cat_sessions",
    keys: [
      "careerstats", "summaryscore", "weathersnapshot", "autonamed", "sessiontags",
      "elevation", "sessioncompare", "sessionmerge", "batchactions", "sharecard", "export",
    ],
  },
  {
    id: "polish",
    labelKey: "featuresall.cat_polish",
    keys: ["languages", "colorthemes", "unitstoggle", "onboarding", "oemrationale", "atomicrestore", "about", "feedback"],
  },
];

const PRO = new Set([
  "mapoverlay", "oldmap", "tracks", "heatmap", "backtostart", "nightvision",
  "signaldiary", "findsintel", "tidetable", "permissionletter", "sessioncompare", "export",
]);

const TOTAL_COUNT = CATEGORIES.reduce((n, c) => n + c.keys.length, 0);

/* Collapsed default: a spread across the categories, the Pro headliners first. */
const TOP_PICKS = [
  "findsintel", "mapoverlay", "findlogger", "presets", "tracks",
  "careerstats", "nightvision", "sessioncompare", "permissionletter",
];

/* Tiles with a matching blog guide keep their link */
const GUIDES: Record<string, string> = {
  mapoverlay: "/blog/import-and-georeference-your-own-maps",
  oldmap: "/blog/how-to-use-old-maps-for-metal-detecting",
  tracks: "/blog/using-track-overlay",
  findlogger: "/blog/logging-finds-photo-video-audio",
  pindrop: "/blog/logging-finds-photo-video-audio",
  backtostart: "/blog/how-to-track-metal-detecting-sessions-gps",
  sessioncompare: "/blog/comparing-sessions-overlay-split",
  export: "/blog/exporting-sessions-gpx-kml-csv",
  nightvision: "/blog/night-vision-mode",
  forecast: "/blog/detecting-forecast-guide",
  tidetable: "/blog/beach-metal-detecting-tide-timing",
  heatmap: "/blog/how-to-track-metal-detecting-sessions-gps",
  careerstats: "/blog/understanding-session-statistics",
  permissionletter: "/blog/metal-detecting-permission-letter-template",
  sharecard: "/blog/share-card",
  findsintel: "/blog/finds-intelligence-dashboard",
  waypoints: "/blog/marking-sites-with-waypoints",
  elevation: "/blog/reading-session-elevation-profiles",
  photogallery: "/blog/browsing-your-finds-photo-gallery",
};

/* ─── Tiles ─── */

function Tile({ featureKey, guideLabel, proLabel }: { featureKey: string; guideLabel: string; proLabel: string }) {
  const { t, locale } = useI18n();
  const title = t(`featuresall.sec_${featureKey}_title` as TranslationKey);
  const desc = t(`featuresall.sec_${featureKey}_desc` as TranslationKey);
  const guide = GUIDES[featureKey];

  return (
    <div className="panel flex h-full flex-col p-5">
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-semibold text-foreground text-[17px] leading-snug">{title}</h3>
        {PRO.has(featureKey) && <Badge tone="premium">{proLabel}</Badge>}
      </div>
      <p className="mt-2.5 text-muted text-[15px] leading-relaxed">{desc}</p>
      {guide && (
        <a
          href={localHref(locale, guide)}
          className="mt-auto pt-4 inline-block self-start text-sm font-semibold text-accent underline decoration-transparent underline-offset-4 hover:decoration-current transition-colors"
        >
          {guideLabel}{locale !== "en" && localHref(locale, guide) === guide && " (EN)"}
        </a>
      )}
    </div>
  );
}

function TileGrid({ keys, guideLabel, proLabel }: { keys: string[]; guideLabel: string; proLabel: string }) {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {keys.map((key) => (
        <Tile key={key} featureKey={key} guideLabel={guideLabel} proLabel={proLabel} />
      ))}
    </div>
  );
}

/* ─── Main export ─── */

export default function FeaturesAll() {
  const { t } = useI18n();
  const guideLabel = t("featuresall.guide");
  const proLabel = t("pricing.pro_label");
  const [activeCat, setActiveCat] = useState<CategoryId | "all">("all");
  const [expanded, setExpanded] = useState(false);

  const chips: { id: CategoryId | "all"; label: string; count?: number }[] = [
    { id: "all", label: t("blog.cat_all") },
    ...CATEGORIES.map((c) => ({ id: c.id, label: t(c.labelKey), count: c.keys.length })),
  ];

  const selected = activeCat === "all" ? null : CATEGORIES.find((c) => c.id === activeCat) ?? null;

  return (
    <section id="features" className="st-rule py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-2xl mb-10">
          <h2 className="accent-rule font-display st-h2">
            {t("featuresall.heading_prefix")}
            {t("featuresall.heading_accent")}
          </h2>
          <p className="mt-5 text-muted text-lg leading-relaxed">{t("featuresall.description")}</p>
        </div>

        {/* Category filter */}
        <div className="flex flex-wrap gap-2 mb-8" role="group" aria-label={t("featuresall.label")}>
          {chips.map((chip) => {
            const active = activeCat === chip.id;
            return (
              <button
                key={chip.id}
                type="button"
                aria-pressed={active}
                onClick={() => setActiveCat(chip.id)}
                className={`press inline-flex items-center gap-2 rounded-lg border px-3.5 py-1.5 text-sm font-medium ${
                  active ? "border-accent text-accent" : "border-hairline text-muted hover:text-foreground hover:border-outline"
                }`}
              >
                {chip.label}
                {typeof chip.count === "number" && <span className="readout text-xs opacity-70">{chip.count}</span>}
              </button>
            );
          })}
        </div>

        {selected ? (
          <TileGrid keys={selected.keys} guideLabel={guideLabel} proLabel={proLabel} />
        ) : expanded ? (
          <div className="space-y-12">
            {CATEGORIES.map((cat) => (
              <div key={cat.id}>
                <h3 className="st-label mb-5 !text-base">
                  {t(cat.labelKey)} <span className="readout text-muted text-sm font-normal">{cat.keys.length}</span>
                </h3>
                <TileGrid keys={cat.keys} guideLabel={guideLabel} proLabel={proLabel} />
              </div>
            ))}
          </div>
        ) : (
          <TileGrid keys={TOP_PICKS} guideLabel={guideLabel} proLabel={proLabel} />
        )}

        {/* Expander, only meaningful in the "All" view */}
        {!selected && (
          <div className="mt-10">
            <button
              type="button"
              onClick={() => setExpanded(!expanded)}
              className="press inline-flex items-center gap-1.5 rounded-lg border border-outline px-5 py-2.5 text-sm font-semibold text-foreground hover:border-foreground"
            >
              {expanded ? t("featuresall.show_less") : t("featuresall.show_all").replace("{count}", String(TOTAL_COUNT))}
              <ChevronDown size={14} className={`transition-transform ${expanded ? "rotate-180" : ""}`} aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
