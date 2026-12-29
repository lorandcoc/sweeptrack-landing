"use client";

import { useEffect } from "react";
import { PLAY_SOURCE, PLAY_URL, playCampaignForPath } from "@/lib/playStore";

type AnalyticsWindow = Window & { gtag?: (...args: unknown[]) => void };

// Supplemental GA4 click event only. Leave navigation and Android attribution
// independent of JavaScript and collect no form fields or query strings.
export default function PlayClickAnalytics() {
  useEffect(() => {
    function record(event: MouseEvent) {
      if (!event.isTrusted || event.defaultPrevented ||
          event.button !== (event.type === "auxclick" ? 1 : 0)) return;
      const link = event.target instanceof Element ? event.target.closest("a[href]") : null;
      if (!(link instanceof HTMLAnchorElement) || !link.href.startsWith(PLAY_URL + "&")) return;
      const path = location.pathname;
      if (!/^\/(?:[a-z]{2}\/)?(?:blog|tools)(?:\/[a-z0-9-]+)?\/?$/.test(path)) return;
      const campaign = playCampaignForPath(path);
      const params = new URL(link.href).searchParams;
      if (params.get("utm_campaign") !== campaign || params.get("utm_source") !== PLAY_SOURCE) return;

      (window as AnalyticsWindow).gtag?.("event", "google_play_click", {
        content_id: campaign,
        page_location: location.origin + path,
        app_package: params.get("id"),
      });
    }
    document.addEventListener("click", record);
    document.addEventListener("auxclick", record);
    return () => {
      document.removeEventListener("click", record);
      document.removeEventListener("auxclick", record);
    };
  }, []);
  return null;
}
