"use client";

import { useI18n } from "@/lib/i18n";
import GooglePlayButton from "./GooglePlayButton";

export default function CTA() {
  const { t } = useI18n();

  return (
    <section id="download" className="st-rule py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-2xl mx-auto text-center">
          <div>
            <h2 className="font-display text-[2.1rem] leading-[1.08] sm:text-5xl sm:leading-[1.05] [text-wrap:balance]">
              {t("cta.heading")}
            </h2>
            <p className="mt-6 text-lg text-muted leading-relaxed [text-wrap:pretty]">{t("cta.description")}</p>
            <div className="mt-9">
              <GooglePlayButton size="large" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
