"use client";

import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { localHref } from "@/lib/productPaths";
import { useI18n } from "@/lib/i18n";
import FounderNote from "./FounderNote";
import BackToTop from "./BackToTop";
import RetailPartner from "./RetailPartner";

function scrollToHash(e: React.MouseEvent<HTMLAnchorElement>) {
  const href = e.currentTarget.getAttribute("href") || "";
  const id = href.split("#")[1];
  if (!id) return;
  const target = document.getElementById(id);
  if (!target) return;
  e.preventDefault();
  target.scrollIntoView({ behavior: "smooth", block: "start" });
}

const socials = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/sweeptrackpro/",
    icon: <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>,
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/@SweepTrackPro",
    icon: <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/sweeptrackpro/",
    icon: <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>,
  },
  {
    label: "TikTok",
    href: "https://www.tiktok.com/@sweeptrack_pro",
    icon: <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/></svg>,
  },
];

export default function Footer({ children }: { children?: ReactNode }) {
  const { t, locale } = useI18n();
  return (
    <>
    <footer className="border-t border-hairline pb-24 sm:pb-8 overflow-hidden">
      {children}
      <div className="max-w-6xl mx-auto px-6 pt-14">
        <div className="grid gap-10 mb-12 md:grid-cols-2 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)_auto] lg:gap-8">
          {/* Brand + Description */}
          <div id="community">
            <div className="flex items-center mb-4">
              <Image
                src="/logo.svg"
                alt="SweepTrack Pro"
                width={378}
                height={95}
                className="h-10 w-auto"
              />
            </div>
            <p className="text-muted text-sm leading-relaxed max-w-sm mb-5">
              {t("footer.description")}
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-9 h-9 rounded-lg border border-hairline flex items-center justify-center text-muted hover:text-foreground hover:border-outline transition-colors"
                >
                  {s.icon}
                </a>
              ))}
            </div>
            <FounderNote />
          </div>

          {/* Links */}
          <div>
            <h4 className="text-sm font-semibold mb-4 text-foreground">{t("footer.product")}</h4>
            <div className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm text-muted">
              <Link prefetch={false} href={localHref(locale, "/features")} className="hover:text-foreground transition-colors">{t("footer.features")}</Link>
              <Link prefetch={false} href={localHref(locale, "/coverage")} className="hover:text-foreground transition-colors">{t("footer.coverage")}</Link>
              <Link prefetch={false} href={localHref(locale, "/overlays")} className="hover:text-foreground transition-colors">{t("footer.overlays")}</Link>
              <Link prefetch={false} href={localHref(locale, "/finds-intelligence")} className="hover:text-foreground transition-colors">{t("footer.finds")}</Link>
              <Link prefetch={false} href={localHref(locale, "/permissions")} className="hover:text-foreground transition-colors">{t("footer.permissions")}</Link>
              <Link prefetch={false} href={localHref(locale, "/radar")} className="hover:text-foreground transition-colors">{t("footer.radar")}</Link>
              <Link prefetch={false} href={localHref(locale, "/pricing")} className="hover:text-foreground transition-colors">{t("footer.pricing")}</Link>
              <Link prefetch={false} href={localHref(locale, "/whats-new")} className="hover:text-foreground transition-colors">{t("footer.updates")}</Link>
              <Link prefetch={false} href={localHref(locale, "/iphone")} className="hover:text-foreground transition-colors">{t("footer.iphone")}</Link>
              <Link prefetch={false} href="/blog" className="hover:text-foreground transition-colors">{t("footer.guides")}{locale !== "en" && " (EN)"}</Link>
              <Link prefetch={false} href="/how-a-metal-detector-works" className="hover:text-foreground transition-colors" lang="en">3D detector lab{locale !== "en" && " (EN)"}</Link>
              {locale === "en" && <Link prefetch={false} href="/tools" className="hover:text-foreground transition-colors">Free detecting tools</Link>}
              <a href={locale === "en" ? "/#community" : "/" + locale + "#community"} onClick={scrollToHash} className="hover:text-foreground transition-colors">{t("footer.community")}</a>
            </div>
          </div>

          <div className="min-w-0 max-w-full justify-self-start md:col-start-2 lg:col-start-auto lg:max-w-[310px]">
            <RetailPartner label={t("footer.retailPartner")} newTab={t("footer.newTab")} />
          </div>
        </div>

        {/* Bottom bar */}
        {/* Links wrap as whole words (two rows on a phone), copyright under them on
            small screens and to the left from sm up. */}
        <div className="border-t border-hairline pt-6 flex flex-col-reverse sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted">&copy; {new Date().getFullYear()} SweepTrack Pro</p>
          <div className="flex flex-wrap justify-center sm:justify-end gap-x-5 gap-y-2.5 text-xs text-muted">
            <Link prefetch={false} href={localHref(locale, "/trust")} className="whitespace-nowrap hover:text-foreground transition-colors">{t("footer.trust")}</Link>
            <Link prefetch={false} href="/privacy" className="whitespace-nowrap hover:text-foreground transition-colors">{t("footer.privacy")}</Link>
            <Link prefetch={false} href="/terms" className="whitespace-nowrap hover:text-foreground transition-colors">{t("footer.terms")}</Link>
            <a href="https://lorand.cc/" target="_blank" rel="noopener noreferrer" className="whitespace-nowrap hover:text-foreground transition-colors">by Loriba</a>
          </div>
        </div>
      </div>
    </footer>
    <BackToTop />
    </>
  );
}
