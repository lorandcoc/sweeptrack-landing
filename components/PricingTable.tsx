"use client";

import { useState } from "react";
import Link from "next/link";
import { localHref } from "@/lib/productPaths";
import { ArrowRight, Check, ChevronDown } from "lucide-react";
import { useSitePlayUrl } from "./GooglePlayButton";
import Badge from "./Badge";
import { useI18n, type TranslationKey } from "@/lib/i18n";

/*
 * Free vs Pro, read off the 2.0 app rather than written for the site:
 *  - the limits come from SubscriptionService.kt (FREE_SESSIONS_PER_MONTH = 10,
 *    FREE_WAYPOINT_LIMIT = 5, FREE_VAULT_ENTRY_LIMIT = 1, FREE_PRESET_LIMIT = 1;
 *    the presets roster holds 10, DetectorRepository.MAX_SLOTS) and are the
 *    same four rows as the app's own "What you get" table (PaywallScreen.kt);
 *  - every other split is checked where the app checks it (the paywall's
 *    feature list and the gates at the point of use). Map overlays have no
 *    free allowance (FREE_OVERLAY_LIMIT = 0). Session export, JSON included,
 *    is Pro; waypoint export is free. The forecast is free for today and
 *    tomorrow, Pro for seven days.
 * Pro is one Google Play purchase. Keep pricing.pro_price, pro_sublabel and
 * faq.a8 in step across all 14 dictionaries and the homepage JSON-LD offer.
 */
type Cell = boolean | TranslationKey;
type FeatureRow = { key: string; free: Cell; pro: Cell };
type FeatureGroup = { labelKey: TranslationKey; rows: FeatureRow[] };

const v = (k: string) => `pricing.feat_${k}` as TranslationKey;

const groups: FeatureGroup[] = [
  {
    labelKey: "pricing.group_limits",
    rows: [
      { key: "sessions", free: v("sessions_free"), pro: v("sessions_pro") },
      { key: "waypoints", free: v("waypoints_free"), pro: v("waypoints_pro") },
      { key: "vault", free: v("vault_free"), pro: v("vault_pro") },
      { key: "presets", free: v("presets_free"), pro: v("presets_pro") },
    ],
  },
  {
    labelKey: "pricing.group_map",
    rows: [
      { key: "gps", free: true, pro: true },
      { key: "basemaps", free: true, pro: true },
      { key: "compass", free: true, pro: true },
      { key: "ruler", free: true, pro: true },
      { key: "locationsearch", free: true, pro: true },
      { key: "measure", free: v("measure_free"), pro: v("measure_pro") },
      { key: "historicalmap", free: false, pro: true },
      { key: "mapoverlay", free: false, pro: true },
      { key: "offline", free: false, pro: true },
      { key: "heatmap", free: false, pro: true },
      { key: "track", free: false, pro: true },
      { key: "backtostart", free: false, pro: true },
      { key: "perimeter", free: false, pro: true },
      { key: "nightvision", free: false, pro: true },
    ],
  },
  {
    labelKey: "pricing.group_finds",
    rows: [
      { key: "findtypes", free: true, pro: true },
      { key: "pindrop", free: true, pro: true },
      { key: "photo", free: v("photo_free"), pro: v("photo_pro") },
      { key: "depth", free: false, pro: true },
      { key: "audio", free: false, pro: true },
      { key: "findsearch", free: true, pro: true },
      { key: "gallery", free: true, pro: true },
      { key: "findsheatmap", free: false, pro: true },
      { key: "findsintel", free: false, pro: true },
    ],
  },
  {
    labelKey: "pricing.group_sessions",
    rows: [
      { key: "summaryscore", free: true, pro: true },
      { key: "elevation", free: true, pro: true },
      { key: "sessionmerge", free: true, pro: true },
      { key: "sharecard", free: true, pro: true },
      { key: "careerstats", free: true, pro: true },
      { key: "advancedstats", free: false, pro: true },
      { key: "sessioncompare", free: false, pro: true },
      { key: "export", free: false, pro: true },
      { key: "waypointexport", free: true, pro: true },
    ],
  },
  {
    labelKey: "pricing.group_research",
    rows: [
      { key: "forecast", free: v("forecast_free"), pro: v("forecast_pro") },
      { key: "tidetable", free: false, pro: true },
      { key: "permitreminder", free: true, pro: true },
      { key: "permissionletter", free: false, pro: true },
    ],
  },
  {
    labelKey: "pricing.group_safety",
    rows: [
      { key: "livegroup_join", free: true, pro: true },
      { key: "livegroup_host", free: false, pro: true },
      { key: "cloudbackup", free: false, pro: true },
    ],
  },
  {
    labelKey: "pricing.group_polish",
    rows: [
      { key: "themes", free: v("themes_free"), pro: v("themes_pro") },
      { key: "displaymodes", free: true, pro: true },
      { key: "languages", free: true, pro: true },
      { key: "founder", free: false, pro: true },
    ],
  },
];

/* Collapsed view: the four limits, then the Pro tools people ask about first. */
const highlightKeys = [
  "sessions", "waypoints", "vault", "presets",
  "depth", "findsintel", "historicalmap", "mapoverlay", "offline", "perimeter", "forecast", "cloudbackup",
];

const allRows = groups.flatMap((g) => g.rows);
const rowByKey = new Map(allRows.map((r) => [r.key, r]));
const highlightRows = highlightKeys.map((k) => rowByKey.get(k)).filter((r): r is FeatureRow => Boolean(r));
const totalCount = allRows.length;

function CellValue({ value, pro }: { value: Cell; pro: boolean }) {
  const { t } = useI18n();
  if (value === true)
    return <Check size={17} className="inline-block" style={{ color: pro ? "var(--gold)" : "var(--accent)" }} aria-label="✓" />;
  if (value === false) return <span className="text-outline" aria-label="–">&ndash;</span>;
  return <span className="readout text-sm text-foreground/90">{t(value)}</span>;
}

type PlanItem = { label: TranslationKey; value?: TranslationKey };

const LIMITS: { label: TranslationKey; free: TranslationKey; pro: TranslationKey }[] = [
  { label: "pricing.feat_sessions", free: "pricing.feat_sessions_free", pro: "pricing.feat_sessions_pro" },
  { label: "pricing.feat_waypoints", free: "pricing.feat_waypoints_free", pro: "pricing.feat_waypoints_pro" },
  { label: "pricing.feat_vault", free: "pricing.feat_vault_free", pro: "pricing.feat_vault_pro" },
  { label: "pricing.feat_presets", free: "pricing.feat_presets_free", pro: "pricing.feat_presets_pro" },
];

const FREE_ITEMS: PlanItem[] = [
  { label: "pricing.plan_free_finds" },
  { label: "pricing.feat_forecast", value: "pricing.feat_forecast_free" },
  { label: "pricing.feat_livegroup_join" },
];
const PRO_ITEMS: PlanItem[] = [
  { label: "pricing.plan_findrecord" },
  { label: "pricing.feat_findsintel" },
  { label: "pricing.plan_maps" },
  { label: "pricing.feat_offline" },
  { label: "pricing.feat_perimeter" },
  { label: "pricing.feat_cloudbackup" },
  { label: "pricing.feat_livegroup_host" },
  { label: "pricing.feat_founder" },
];

function PlanList({ items, color }: { items: PlanItem[]; color: string }) {
  const { t } = useI18n();
  return (
    <ul className="mt-5 space-y-2.5 text-[15px] text-foreground/90 leading-snug">
      {items.map((item) => (
        <li key={item.label} className="flex gap-3">
          <Check size={17} className="mt-0.5 shrink-0" style={{ color }} aria-hidden="true" />
          <span>
            {t(item.label)}
            {item.value && <span className="text-muted"> · {t(item.value)}</span>}
          </span>
        </li>
      ))}
    </ul>
  );
}

function LimitRows({ side }: { side: "free" | "pro" }) {
  const { t } = useI18n();
  return (
    <dl className="rows mt-6 border-y border-hairline">
      {LIMITS.map((l) => (
        <div key={l.label} className="flex items-baseline justify-between gap-4 py-2.5">
          <dt className="text-[15px] text-foreground/90">{t(l.label)}</dt>
          <dd className={`readout text-[15px] ${side === "pro" ? "text-foreground" : "text-muted"}`}>{t(l[side])}</dd>
        </div>
      ))}
    </dl>
  );
}

function PlanCards({ compact }: { compact: boolean }) {
  const { t } = useI18n();
  const playUrl = useSitePlayUrl();
  const btn = "press inline-flex min-h-12 w-full items-center justify-center rounded-lg px-6 py-3 font-semibold";

  return (
    <div className="grid gap-5 md:grid-cols-2 md:items-stretch">
      <div className="panel flex flex-col p-6 sm:p-7">
        <h3 className="st-label">{t("pricing.free_label")}</h3>
        <div className="font-display mt-4 text-5xl">{t("pricing.free_price")}</div>
        <p className="mt-2 text-sm text-muted">{t("pricing.free_sublabel")}</p>
        <LimitRows side="free" />
        <PlanList items={compact ? FREE_ITEMS.slice(0, 1) : FREE_ITEMS} color="var(--accent)" />
        <div className="mt-auto pt-8">
          <a href={playUrl} target="_blank" rel="noopener noreferrer" className={`${btn} border border-outline text-foreground hover:border-foreground`}>
            {t("pricing.cta_free")}
          </a>
        </div>
      </div>

      <div className="panel flex flex-col p-6 sm:p-7 !border-[var(--st-gold-edge)]">
        <div className="flex items-center justify-between gap-3">
          <h3 className="st-label st-label--gold">{t("pricing.pro_label")}</h3>
          <Badge tone="premium">{t("pricing.pro_frequency")}</Badge>
        </div>
        <div className="font-display mt-4 text-5xl">{t("pricing.pro_price")}</div>
        <p className="mt-2 text-sm text-muted">{t("pricing.pro_sublabel")}</p>
        <LimitRows side="pro" />
        <PlanList items={compact ? [{ label: "pricing.plan_maps" }, { label: "pricing.plan_findrecord" }] : PRO_ITEMS} color="var(--gold)" />
        <div className="mt-auto pt-8">
          <a href={playUrl} target="_blank" rel="noopener noreferrer" className={`${btn} bg-accent text-on-accent hover:bg-accent-dim`}>
            {t("pricing.cta_pro")}
          </a>
        </div>
      </div>
    </div>
  );
}

export default function PricingTable({ heading = true, compact = false }: { heading?: boolean; compact?: boolean }) {
  const { t, locale } = useI18n();
  const [expanded, setExpanded] = useState(false);

  const grid = "grid grid-cols-[minmax(0,1fr)_84px_84px] sm:grid-cols-[minmax(0,1fr)_130px_130px] items-baseline gap-x-2";

  function renderRow(f: FeatureRow) {
    return (
      <div key={f.key} className={`${grid} px-4 sm:px-5 py-2.5 border-t border-hairline`}>
        <div className="text-[15px] text-foreground/90">{t(`pricing.feat_${f.key}` as TranslationKey)}</div>
        <div className="text-center"><CellValue value={f.free} pro={false} /></div>
        <div className="text-center"><CellValue value={f.pro} pro /></div>
      </div>
    );
  }

  return (
    <section id="pricing" className={heading ? "st-rule py-20 md:py-28" : "pb-20 md:pb-28"}>
      <div className="max-w-5xl mx-auto px-6">
        {heading && <h2 className="accent-rule font-display st-h2 mb-10 md:mb-14">{t("pricing.heading")}</h2>}

        <PlanCards compact={compact} />

        {compact ? (
          <Link href={localHref(locale, "/pricing")} className="mt-8 inline-flex items-center gap-2 font-semibold text-accent underline-offset-4 hover:underline">
            {t("pricing.compare_heading")} <ArrowRight size={18} aria-hidden="true" />
          </Link>
        ) : (
          <div className="mt-16 md:mt-20">
            <h3 className="font-display text-2xl md:text-3xl mb-6">{t("pricing.compare_heading")}</h3>
            <div className="panel overflow-hidden">
              <div className={`${grid} px-4 sm:px-5 py-2.5 bg-surface-variant text-sm font-semibold`}>
                <div className="text-muted">{t("pricing.col_feature")}</div>
                <div className="text-center text-muted">{t("pricing.col_free")}</div>
                <div className="text-center text-[var(--gold-ink)]">{t("pricing.col_pro")}</div>
              </div>

              {expanded
                ? groups.map((g) => (
                    <div key={g.labelKey}>
                      <div className="border-t border-hairline px-4 sm:px-5 pt-6 pb-2.5">
                        <span className="st-label">{t(g.labelKey)}</span>
                      </div>
                      {g.rows.map((f) => renderRow(f))}
                    </div>
                  ))
                : highlightRows.map((f) => renderRow(f))}

              <button
                onClick={() => setExpanded((e) => !e)}
                className="press w-full flex items-center justify-center gap-2 px-4 py-3.5 text-sm font-semibold text-foreground hover:bg-surface-variant border-t border-hairline"
                aria-expanded={expanded}
              >
                {expanded ? t("pricing.show_less") : t("pricing.show_all").replace("{count}", String(totalCount))}
                <ChevronDown size={16} className={`transition-transform duration-200 ${expanded ? "rotate-180" : ""}`} aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
