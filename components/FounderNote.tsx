"use client";

import { useI18n } from "@/lib/i18n";

export default function FounderNote() {
  const { t } = useI18n();
  return (
    <details className="mt-5 max-w-sm text-sm">
      <summary className="font-semibold">{t("foundernote.heading")}</summary>
      <blockquote className="mt-3 leading-relaxed text-muted">{t("foundernote.quote")}</blockquote>
      <a href="https://lorand.cc/" target="_blank" rel="noopener noreferrer"
        className="mt-3 inline-block underline underline-offset-4">Lorand</a>
    </details>
  );
}
