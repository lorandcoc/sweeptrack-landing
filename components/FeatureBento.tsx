"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import trackImg from "@/public/screenshots/tracking.webp";
import overlayImg from "@/public/screenshots/custom-overlay.webp";
import findsImg from "@/public/screenshots/finds-intelligence.webp";
import radarImg from "@/public/screenshots/radar.webp";
import vaultImg from "@/public/screenshots/permission-vault.webp";
import Badge from "./Badge";
import Reveal from "./Reveal";
import { localHref } from "@/lib/productPaths";
import { useI18n, type TranslationKey } from "@/lib/i18n";

/*
 * The homepage feature hierarchy, after the old-map comparison: the five big
 * areas of the app as rows of a spec sheet, each with the real screen, then
 * every other tool as one plain line linking to /features. Tags follow the
 * Free / Pro split in components/PricingTable.tsx (and the app's paywall).
 */
type Row = {
  key: "coverage" | "overlays" | "finds" | "radar" | "permissions";
  href: string;
  shot: StaticImageData;
  alt: TranslationKey;
  /** One key, or two joined with " · " (a tier and its limit). */
  tag: TranslationKey[];
  pro: boolean;
};

const ROWS: Row[] = [
  { key: "coverage", href: "/coverage", shot: trackImg, alt: "screenshots.alt_livemap", tag: ["bento.badge_free_track"], pro: false },
  { key: "overlays", href: "/overlays", shot: overlayImg, alt: "featuresall.sec_mapoverlay_title", tag: ["pricing.pro_label"], pro: true },
  { key: "finds", href: "/finds-intelligence", shot: findsImg, alt: "featuresall.sec_findsintel_title", tag: ["pricing.pro_label"], pro: true },
  { key: "radar", href: "/radar", shot: radarImg, alt: "screenshots.alt_livegroup", tag: ["radar.pill"], pro: false },
  { key: "permissions", href: "/permissions", shot: vaultImg, alt: "screenshots.alt_permission", tag: ["pricing.free_label", "pricing.feat_vault_free"], pro: false },
];

const TOOLS: TranslationKey[] = [
  "featuretag.offline",
  "featuretag.cloud",
  "featuretag.perimeter",
  "featuretag.forecast",
  "featuretag.tide",
  "featuretag.waypoints",
  "featuretag.measure",
  "featuretag.presets",
  "featuretag.compare",
  "featuretag.heatmap",
  "featuretag.nightvision",
  "featuretag.export",
  "featuretag.languages",
];

function FeatureRow({ row }: { row: Row }) {
  const { t, locale } = useI18n();
  return (
    <article className="grid grid-cols-[88px_minmax(0,1fr)] gap-x-5 gap-y-5 py-8 sm:grid-cols-[120px_minmax(0,1fr)] md:grid-cols-[140px_minmax(0,1fr)_minmax(0,300px)] md:gap-x-10 md:py-10">
      <Link href={localHref(locale, row.href)} className="block self-start" tabIndex={-1} aria-hidden="true">
        <div className="phone-frame phone-frame--small">
          <Image
            src={row.shot}
            alt={t(row.alt)}
            className="block w-full h-auto"
            placeholder="blur"
            sizes="(max-width: 640px) 88px, 140px"
          />
        </div>
      </Link>
      <div className="min-w-0">
        <Badge tone={row.pro ? "premium" : "free"}>{row.tag.map((k) => t(k)).join(" · ")}</Badge>
        <h3 className="mt-3 font-display text-2xl leading-tight md:text-[1.75rem]">
          <Link href={localHref(locale, row.href)} className="group inline-flex items-baseline gap-2 hover:text-accent">
            {t(`outcomes.${row.key}_title` as TranslationKey)}
            <ArrowRight size={18} className="shrink-0 self-center text-muted transition-colors group-hover:text-accent" aria-hidden="true" />
          </Link>
        </h3>
        <p className="mt-3 max-w-xl text-muted leading-relaxed [text-wrap:pretty]">{t(`outcomes.${row.key}_desc` as TranslationKey)}</p>
      </div>
      <ul className="rows col-span-2 border-y border-hairline text-[15px] leading-snug text-foreground/90 md:col-span-1 md:self-start">
        {(["b1", "b2", "b3", "b4"] as const).map((b) => (
          <li key={b} className="py-2.5">
            {t(`outcomes.${row.key}_${b}` as TranslationKey)}
          </li>
        ))}
      </ul>
    </article>
  );
}

export default function FeatureBento() {
  const { t, locale } = useI18n();
  return (
    <section id="outcomes" className="st-rule py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-6">
        <Reveal>
          <h2 className="accent-rule font-display st-h2 max-w-2xl">{t("outcomes.heading")}</h2>
          <p className="mt-5 text-lg text-muted max-w-2xl leading-relaxed">{t("features.description")}</p>
        </Reveal>

        <div className="rows mt-10 border-b border-hairline">
          {ROWS.map((row) => (
            <Reveal key={row.key}>
              <FeatureRow row={row} />
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="grid gap-4 py-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-baseline md:gap-10">
            <p className="text-[15px] leading-relaxed text-muted">
              <span className="mr-2 font-semibold text-foreground">{t("outcomes.more_title")}:</span>
              {TOOLS.map((k) => t(k)).join(" · ")}
            </p>
            <Link href={localHref(locale, "/features")} className="inline-flex items-center gap-1.5 whitespace-nowrap font-semibold text-accent hover:underline underline-offset-4">
              {t("outcomes.more_link")}
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
