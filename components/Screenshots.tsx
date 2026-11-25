"use client";

import Image from "next/image";
import { useI18n, type TranslationKey } from "@/lib/i18n";

/* Native Android captures from the November 15 and 25, 2026 screenshot sets. */
const SHOTS = [
  { src: "/screenshots/tracking.webp", altKey: "screenshots.alt_livemap", labelKey: "screenshots.shot_livemap", capKey: "screenshots.cap_livemap" },
  { src: "/screenshots/radar.webp", altKey: "screenshots.alt_livegroup", labelKey: "screenshots.shot_livegroup", capKey: "screenshots.cap_livegroup" },
  { src: "/screenshots/historical-map.webp", altKey: "mapcompare.alt_historical", labelKey: "screenshots.shot_oldmap", capKey: "screenshots.cap_oldmap" },
  { src: "/screenshots/measure.webp", altKey: "screenshots.alt_measure", labelKey: "screenshots.shot_measure", capKey: "screenshots.cap_measure" },
  { src: "/screenshots/permission-vault.webp", altKey: "screenshots.alt_permission", labelKey: "screenshots.shot_permission", capKey: "screenshots.cap_permission" },
  { src: "/screenshots/waypoints.webp", altKey: "screenshots.alt_waypoints", labelKey: "screenshots.shot_waypoints", capKey: "screenshots.cap_waypoints" },
  { src: "/screenshots/night-vision.webp", altKey: "screenshots.alt_nightvision", labelKey: "screenshots.shot_nightvision", capKey: "screenshots.cap_nightvision" },
  { src: "/screenshots/stats.webp", altKey: "screenshots.alt_stats", labelKey: "screenshots.shot_stats", capKey: "screenshots.cap_stats" },
] as const satisfies ReadonlyArray<{
  src: string;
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
            <figure key={shot.src}>
              <div className="phone-frame phone-frame--small max-w-[240px]">
                <Image
                  src={shot.src}
                  alt={t(shot.altKey)}
                  width={1080}
                  height={2340}
                  sizes="(max-width: 768px) 45vw, 240px"
                  className="block w-full h-auto"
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
