"use client";

import type { StaticImageData } from "next/image";
import tracking from "@/public/screenshots/tracking.webp";
import radar from "@/public/screenshots/radar.webp";
import historicalMap from "@/public/screenshots/historical-map.webp";
import measure from "@/public/screenshots/measure.webp";
import permissionVault from "@/public/screenshots/permission-vault.webp";
import waypoints from "@/public/screenshots/waypoints.webp";
import nightVision from "@/public/screenshots/night-vision.webp";
import stats from "@/public/screenshots/stats.webp";
import ScreenZoom from "./ScreenZoom";
import { useI18n, type TranslationKey } from "@/lib/i18n";

/* Native Android captures from the demo emulator. */
const SHOTS = [
  { image: tracking, altKey: "screenshots.alt_livemap", labelKey: "screenshots.shot_livemap", capKey: "screenshots.cap_livemap" },
  { image: radar, altKey: "screenshots.alt_livegroup", labelKey: "screenshots.shot_livegroup", capKey: "screenshots.cap_livegroup" },
  { image: historicalMap, altKey: "mapcompare.alt_historical", labelKey: "screenshots.shot_oldmap", capKey: "screenshots.cap_oldmap" },
  { image: measure, altKey: "screenshots.alt_measure", labelKey: "screenshots.shot_measure", capKey: "screenshots.cap_measure" },
  { image: permissionVault, altKey: "screenshots.alt_permission", labelKey: "screenshots.shot_permission", capKey: "screenshots.cap_permission" },
  { image: waypoints, altKey: "screenshots.alt_waypoints", labelKey: "screenshots.shot_waypoints", capKey: "screenshots.cap_waypoints" },
  { image: nightVision, altKey: "screenshots.alt_nightvision", labelKey: "screenshots.shot_nightvision", capKey: "screenshots.cap_nightvision" },
  { image: stats, altKey: "screenshots.alt_stats", labelKey: "screenshots.shot_stats", capKey: "screenshots.cap_stats" },
] as const satisfies ReadonlyArray<{
  image: StaticImageData;
  altKey: TranslationKey;
  labelKey: TranslationKey;
  capKey: TranslationKey;
}>;

export default function Screenshots() {
  const { t } = useI18n();

  return (
    <section id="screenshots" className="st-rule py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="font-display st-h2 mb-10 md:mb-14">
          {t("screenshots.heading")}
          {t("screenshots.heading_accent")}
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-12 md:gap-x-10">
          {SHOTS.map((shot) => (
            <figure key={shot.image.src}>
              <div className="phone-frame phone-frame--small max-w-[240px]">
                <ScreenZoom
                  src={shot.image.src}
                  alt={t(shot.altKey)}
                  width={shot.image.width}
                  height={shot.image.height}
                  sizes="(max-width: 768px) 45vw, 240px"
                />
              </div>
              <figcaption className="mt-4 max-w-[260px]">
                <span className="block font-semibold text-foreground">{t(shot.labelKey)}</span>
                <span className="mt-1 block text-sm text-muted leading-relaxed">{t(shot.capKey)}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
