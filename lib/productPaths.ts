import type { LocaleCode } from "./i18n";

// Client-safe. Keep all URLs stable and localize only routes we actually publish.
export const PRODUCTS = [
  "features", "coverage", "overlays", "permissions", "finds-intelligence",
  "radar", "pricing", "whats-new", "iphone", "trust", "clubs",
] as const;
export type Product = (typeof PRODUCTS)[number];
export const GPS_GUIDE = "/blog/how-to-track-metal-detecting-sessions-gps";

export function isProduct(value: string): value is Product {
  return PRODUCTS.some((slug) => slug === value);
}

function translated(path: string) {
  return path === "/" || path === GPS_GUIDE || (path.startsWith("/") && isProduct(path.slice(1)));
}

export function localHref(locale: LocaleCode, href: string): string {
  const path = href.split(/[?#]/, 1)[0];
  if (locale === "en" || !translated(path)) return href;
  return "/" + locale + (path === "/" ? href.slice(1) : href);
}

// On single-language articles the switcher continues to offer the homepages.
export function languageDestination(pathname: string, current: LocaleCode) {
  const prefix = "/" + current;
  const path = pathname.startsWith(prefix + "/") ? pathname.slice(prefix.length) : pathname;
  return translated(path) ? path : "/";
}
