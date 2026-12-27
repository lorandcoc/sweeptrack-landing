"use client";

import { usePathname } from "next/navigation";
import { languageDestination, localHref } from "@/lib/productPaths";
import { useRef, useEffect, useSyncExternalStore } from "react";
import { useI18n, LOCALES, type LocaleCode } from "@/lib/i18n";

// Explicit per-country React component imports. The `/react/3x2` entrypoint
// returns proper JSX SVGs, so no dangerouslySetInnerHTML is needed — that
// dodges the audit concern about a future package fork shipping malicious
// strings. Individual subpath imports also let the bundler tree-shake the
// 200+ unused flags.
import GB from "country-flag-icons/react/3x2/GB";
import RO from "country-flag-icons/react/3x2/RO";
import DE from "country-flag-icons/react/3x2/DE";
import ES from "country-flag-icons/react/3x2/ES";
import FR from "country-flag-icons/react/3x2/FR";
import NL from "country-flag-icons/react/3x2/NL";
import PL from "country-flag-icons/react/3x2/PL";
import IT from "country-flag-icons/react/3x2/IT";
import PT from "country-flag-icons/react/3x2/PT";
import SE from "country-flag-icons/react/3x2/SE";
import TR from "country-flag-icons/react/3x2/TR";
import DK from "country-flag-icons/react/3x2/DK";
import HU from "country-flag-icons/react/3x2/HU";
import RU from "country-flag-icons/react/3x2/RU";

// Use the package's inferred FlagComponent type by anchoring on one of the
// imports. country-flag-icons defines `(props: Props) => JSX.Element` where
// `Props` extends `HTMLAttributes<HTMLSVGElement>` — a custom intersection
// that doesn't match React.SVGProps. Anchoring keeps us aligned with
// whatever the package decides next.
const FLAGS: Record<string, typeof GB> = {
  GB, RO, DE, ES, FR, NL, PL, IT, PT, SE, TR, DK, HU, RU,
};

function Flag({ country, className }: { country: string; className?: string }) {
  const Component = FLAGS[country];
  if (!Component) return null;
  return (
    <span className={className}>
      <Component />
    </span>
  );
}

const homePath = (code: LocaleCode) => code === "en" ? "/" : "/" + code;

function remember(code: LocaleCode) {
  document.cookie = "st-geo-lang=" + code + "; path=/; max-age=31536000; samesite=lax";
}

function preferredLanguage() {
  const saved = document.cookie.match(/(?:^|;\s*)st-geo-lang=([a-z]{2})(?:;|$)/)?.[1];
  const choices = [saved, ...navigator.languages.map((tag) => tag.split("-")[0])];
  for (const code of choices) {
    const match = LOCALES.find((l) => l.code === code);
    if (match) return match.code;
  }
  return "en";
}

const subscribe = () => () => {};

// A suggestion only. The English URL remains readable for everyone.
export function LanguageHint() {
  const { locale } = useI18n();
  const code = useSyncExternalStore(subscribe, preferredLanguage, () => "en" as const);
  const preferred = LOCALES.find((l) => l.code === code);
  if (locale !== "en" || code === "en" || !preferred) return null;
  return (
    <a className="block w-fit mt-2 sm:mt-0 sm:ml-3 sm:inline-block text-accent underline underline-offset-4"
      lang={code} hrefLang={code} href={homePath(code)} onClick={() => remember(code)}>
      {preferred.label} <span aria-hidden="true">→</span>
    </a>
  );
}

export default function LanguageToggle() {
  const { locale, t } = useI18n();
  const ref = useRef<HTMLDetailsElement>(null);
  const destination = languageDestination(usePathname() || "/", locale);
  const current = LOCALES.find((l) => l.code === locale) || LOCALES[0];

  useEffect(() => {
    const picker = ref.current;
    if (!picker) return;
    function closeOutside(event: Event) {
      if (picker?.open && !picker.contains(event.target as Node)) picker.open = false;
    }
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape" && picker?.open) {
        picker.open = false;
        picker.querySelector("summary")?.focus();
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
  }, []);

  return (
    <details ref={ref} className="group relative">
      <summary aria-label={t("language.aria_label") + " · " + current.label}
        className="flex min-h-10 cursor-pointer list-none items-center gap-1.5 rounded-lg border border-hairline px-2.5 text-xs font-medium text-muted hover:text-foreground [&::-webkit-details-marker]:hidden">
        <Flag country={current.country} className="inline-flex [&>svg]:w-4 [&>svg]:h-3 shrink-0" />
        <span className="uppercase">{current.code}</span>
        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor"
          strokeWidth="2.5" className="group-open:rotate-180" aria-hidden="true">
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </summary>
      <nav aria-label={t("language.sheet_heading")}
        className="absolute right-0 top-full z-50 mt-1.5 max-h-[min(70dvh,26rem)] w-48 overflow-y-auto overscroll-contain rounded-[10px] border border-hairline bg-surface py-1">
        {LOCALES.map(({ code, country, label }) => (
          <a key={code} href={localHref(code, destination)} hrefLang={code} lang={code}
            aria-current={code === locale ? "true" : undefined}
            onClick={(event) => {
              if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
              remember(code);
              if (ref.current) ref.current.open = false;
              if (window.location.hash && (destination !== "/" || LOCALES.some((l) => homePath(l.code) === window.location.pathname))) {
                event.currentTarget.hash = window.location.hash;
              }
            }}
            className={`flex min-h-11 items-center gap-2.5 px-3 text-sm hover:bg-surface-variant ${code === locale ? "text-accent" : "text-muted hover:text-foreground"}`}>
            <Flag country={country} className="inline-flex [&>svg]:w-5 [&>svg]:h-3.5 shrink-0" />
            <span className="flex-1">{label}</span>
            {code === locale && <span aria-hidden="true">✓</span>}
          </a>
        ))}
      </nav>
    </details>
  );
}
