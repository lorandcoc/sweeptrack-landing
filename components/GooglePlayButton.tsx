"use client";

import { usePathname } from "next/navigation";
import { useI18n } from "@/lib/i18n";
import { RADAR_PLAY_URL, playCampaignForPath, sitePlayUrl } from "@/lib/playStore";

/**
 * Play URL tagged with the current page, for client components. Server
 * Components call sitePlayUrl("<page>") from @/lib/playStore instead.
 */
export function useSitePlayUrl(): string {
  return sitePlayUrl(playCampaignForPath(usePathname()));
}

export default function GooglePlayButton({
  app,
  className = "",
  size = "default",
}: {
  app?: "pro" | "radar";
  className?: string;
  size?: "default" | "large";
}) {
  const { t } = useI18n();
  const proUrl = useSitePlayUrl();
  const href = app === "radar" ? RADAR_PLAY_URL : proUrl;
  const label = app === "radar" ? t("radar.download") : app === "pro" ? "SweepTrack Pro" : t("cta.google_play");
  const padClass = size === "large" ? "px-7 py-4 text-lg" : "px-5 py-3.5 text-[15px]";

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`press text-center inline-flex items-center justify-center gap-2.5 ${padClass} rounded-md bg-foreground text-white font-semibold hover:bg-black ${className}`}
    >
      <svg width="22" height="24" className="shrink-0" viewBox="0 0 24 26" aria-hidden="true">
        <path d="M1 1 13 13 1 25Q.3 24.7.3 23.6V2.4Q.3 1.4 1 1" fill="#42b6f5" />
        <path d="M1 1Q1.8.25 3.2 1L18 9.5 13 13Z" fill="#42c379" />
        <path d="m1 25 12-12 5 3.5L3.2 25q-1.4.75-2.2 0" fill="#ff5151" />
        <path d="m13 13 4.1-4 5 2.8q1.9 1.2 0 2.4l-5 2.8Z" fill="#ffca42" />
      </svg>
      {label}
    </a>
  );
}
