import { createElement, type ComponentType, type ReactNode } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import RadarPromo from "@/components/RadarPromo";
import { I18nProvider, type LocaleCode } from "@/lib/i18n";
import { getDictionary } from "@/lib/getDictionary";
import type { Product } from "@/lib/productPaths";
import { propsFor, type ProductProps } from "@/lib/products/copy";
import { productSchema } from "@/lib/products/metadata";
import GpsGuide from "./GpsGuide";
import Features from "./Features";
import Coverage from "./Coverage";
import Overlays from "./Overlays";
import Permissions from "./Permissions";
import FindsIntelligence from "./FindsIntelligence";
import Radar from "./Radar";
import Pricing from "./Pricing";
import WhatsNew from "./WhatsNew";
import Iphone from "./Iphone";
import Trust from "./Trust";
import Clubs from "./Clubs";

const views: { [K in Product]: ComponentType<ProductProps<K>> } = {
  "features": Features,
  "coverage": Coverage,
  "overlays": Overlays,
  "permissions": Permissions,
  "finds-intelligence": FindsIntelligence,
  "radar": Radar,
  "pricing": Pricing,
  "whats-new": WhatsNew,
  "iphone": Iphone,
  "trust": Trust,
  "clubs": Clubs,
};

function Frame({ locale, children, footer }: { locale: LocaleCode; children: ReactNode; footer?: ReactNode }) {
  return (
    <I18nProvider initialLocale={locale} initialDict={getDictionary(locale)}>
      <Header />
      {children}
      <Footer>{footer}</Footer>
    </I18nProvider>
  );
}

function StructuredData({ page, locale }: { page: Product | "gps"; locale: LocaleCode }) {
  const data = JSON.stringify(productSchema(page, locale)).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: data }} />;
}

export default function ProductPage<K extends Product>({ page, locale }: { page: K; locale: LocaleCode }) {
  const content = createElement<ProductProps<K>>(views[page], propsFor(page, locale));
  return (
    <Frame locale={locale} footer={page === "radar" && <RadarPromo locale={locale} />}>
      <StructuredData page={page} locale={locale} />
      <main>{content}</main>
    </Frame>
  );
}

export function GuidePage({ locale }: { locale: LocaleCode }) {
  const guide = (
    <>
      <StructuredData page="gps" locale={locale} />
      <GpsGuide {...propsFor("gps", locale)} />
    </>
  );
  // The English blog layout already supplies the common header and footer.
  return locale === "en" ? guide : <Frame locale={locale}>{guide}</Frame>;
}
