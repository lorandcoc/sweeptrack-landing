"use client";

import { createContext, useContext, useCallback, useEffect } from "react";
import en from "@/dictionaries/en.json";

export type TranslationKey = keyof typeof en;
type Dict = Record<string, string>;

export const LOCALES = [
  { code: "en", label: "English", country: "GB" },
  { code: "ro", label: "Română", country: "RO" },
  { code: "de", label: "Deutsch", country: "DE" },
  { code: "es", label: "Español", country: "ES" },
  { code: "fr", label: "Français", country: "FR" },
  { code: "nl", label: "Nederlands", country: "NL" },
  { code: "pl", label: "Polski", country: "PL" },
  { code: "it", label: "Italiano", country: "IT" },
  { code: "pt", label: "Português", country: "PT" },
  { code: "sv", label: "Svenska", country: "SE" },
  { code: "tr", label: "Türkçe", country: "TR" },
  { code: "da", label: "Dansk", country: "DK" },
  { code: "hu", label: "Magyar", country: "HU" },
  { code: "ru", label: "Русский", country: "RU" },
] as const;

export type LocaleCode = (typeof LOCALES)[number]["code"];

const I18nContext = createContext<{
  t: (key: TranslationKey) => string;
  locale: LocaleCode;
}>({
  t: (key) => key,
  locale: "en",
});

export function I18nProvider({
  children,
  initialLocale,
  initialDict,
}: {
  children: React.ReactNode;
  initialLocale: LocaleCode;
  initialDict: Dict;
}) {
  const locale = initialLocale;
  const dict = initialDict;

  // Cookie-localized legal documents also use this provider.
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const t = useCallback(
    (key: TranslationKey): string => dict[key] || (en as Dict)[key] || key,
    [dict],
  );

  return (
    <I18nContext.Provider value={{ t, locale }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  return useContext(I18nContext);
}
