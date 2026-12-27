import SiteDocument from "@/app/SiteDocument";
import { isLocale } from "@/lib/getDictionary";
import { notFound } from "next/navigation";

export { metadata, viewport } from "@/app/SiteDocument";

export default async function LocaleLayout({
  params,
  children,
}: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale) || locale === "en") notFound();

  return <SiteDocument language={locale}>{children}</SiteDocument>;
}
