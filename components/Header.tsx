"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Download, Menu, X } from "lucide-react";
import { localHref } from "@/lib/productPaths";
import { useI18n } from "@/lib/i18n";
import LanguageToggle from "./LanguageToggle";
import { useSitePlayUrl } from "./GooglePlayButton";

export default function Header() {
  const { t, locale } = useI18n();
  const path = usePathname();
  const playUrl = useSitePlayUrl();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const home = localHref(locale, "/");
  const links = [
    { label: t("header.nav_home"), href: home },
    { label: t("header.nav_features"), href: localHref(locale, "/features") },
    { label: t("header.nav_overlays"), href: localHref(locale, "/overlays") },
    { label: t("header.nav_radar"), href: localHref(locale, "/radar") },
    { label: t("header.nav_pricing"), href: localHref(locale, "/pricing") },
    { label: t("header.nav_guides") + (locale === "en" ? "" : " (EN)"), href: "/blog" },
  ];

  useEffect(() => {
    if (!menuOpen) return;
    function closeOutside(event: Event) {
      if (!(event.target instanceof Element) || !event.target.closest("#site-nav, #menu-switch")) {
        setMenuOpen(false);
      }
    }
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButton.current?.focus();
      }
    }
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
      document.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const download = (
    <a href={playUrl} target="_blank" rel="noopener noreferrer"
      className="field-download press" onClick={() => setMenuOpen(false)}>
      <Download size={17} aria-hidden="true" />
      {t("pricing.cta_free")}
    </a>
  );

  return (
    <header className="site-header sticky top-0 z-50">
      <div className="field-width">
        <a href={home} className="site-brand">
          <Image src="/logo.svg" alt="SweepTrack Pro" width={378} height={95} preload />
        </a>
        <div className="site-actions">
          <LanguageToggle />
          {download}
          <button type="button" ref={menuButton} id="menu-switch"
            onClick={() => setMenuOpen(!menuOpen)} aria-label={t("product.menu")}
            aria-expanded={menuOpen} aria-controls="site-nav">
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
        <nav id="site-nav" data-open={menuOpen} aria-label={t("product.menu")}>
          {links.map(({ label, href }) => (
            <a key={href} href={href} onClick={() => setMenuOpen(false)}
              aria-current={path === href || (href !== home && path.startsWith(href + "/")) ? "page" : undefined}>
              {label}
            </a>
          ))}
          {download}
        </nav>
      </div>
    </header>
  );
}
