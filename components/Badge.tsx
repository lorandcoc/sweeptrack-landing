"use client";

import { useI18n } from "@/lib/i18n";
import type { ReactNode } from "react";

/*
 * A small tag, drawn like the app's StatusTag: sentence case, 4px corners, a
 * 1px edge in the tone's colour and no fill. Pro is always gold, Free the
 * Tactical accent, neutral is for facts that are neither ("US only").
 * Presentational only, so it renders inside server pages.
 */
type Tone = "free" | "premium" | "accent" | "new" | "neutral";

const TONES: Record<Tone, string> = {
  free: "text-accent border-[var(--st-accent-edge)]",
  premium: "text-[var(--gold-ink)] border-[var(--st-gold-edge)]",
  accent: "text-accent border-[var(--st-accent-edge)]",
  new: "text-accent border-[var(--st-accent-edge)]",
  neutral: "text-muted border-outline",
};

export default function Badge({ tone, children }: { tone: Tone; children: ReactNode }) {
  const { t } = useI18n();
  return (
    <span
      className={`inline-flex max-w-full items-center text-balance rounded-[4px] border px-1.5 py-px text-xs font-semibold leading-5 ${TONES[tone]}`}
    >
      {children === "Free" ? t("pricing.free_label") : children}
    </span>
  );
}
