"use client";

import ScreenZoom from "./ScreenZoom";
import Image from "next/image";
import { ArrowDown, Check } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import meadow from "@/public/screenshots/session-map.webp";
import morning from "@/public/field/morning.webp";
import { LanguageHint } from "./LanguageToggle";
import GooglePlayButton from "./GooglePlayButton";

export default function Hero() {
  const { t } = useI18n();
  const title = t("hero.title");

  return (
    <section className="field-hero">
      <div className="field-landscape">
        <Image src={morning} alt="" fill preload sizes="(max-width: 760px) 200vw, (max-width: 1200px) 140vw, 110vw" placeholder="blur" />
      </div>
      <div className="field-width field-hero-inner">
        <div className="field-intro">
          <p className="field-kicker">{t("hero.eyebrow")}</p>
          <h1 className="font-display" data-long={title.length > 29}>{title}</h1>
          <p className="field-description">{t("hero.subtitle")}</p>
          <div className="field-actions">
            <GooglePlayButton />
            <a href="#visits" className="inline-flex min-h-11 items-center gap-2 font-semibold hover:text-accent">
              {t("hero.cta_secondary")}
              <ArrowDown size={18} aria-hidden="true" />
            </a>
          </div>
          <p className="field-note">
            <Check size={17} strokeWidth={2.2} aria-hidden="true" />
            {t("hero.platform_note")}<LanguageHint />
          </p>
        </div>
        <div className="field-phone">
          <div className="field-screen">
            <ScreenZoom src={meadow.src} width={meadow.width} height={meadow.height} alt={t("hero.mapAlt")} preload
              sizes="(max-width: 760px) 40vw, (max-width: 1440px) 17vw, 252px" />
          </div>
        </div>
      </div>
    </section>
  );
}
