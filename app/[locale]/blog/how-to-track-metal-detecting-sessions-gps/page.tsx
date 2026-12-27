import { notFound } from "next/navigation";
import { GuidePage } from "@/components/products/ProductPage";
import { NON_EN_LOCALES, isLocale } from "@/lib/getDictionary";
import { productMetadata } from "@/lib/products/metadata";

export const dynamicParams = false;
export function generateStaticParams() {
  return NON_EN_LOCALES.map((locale) => ({ locale }));
}

type Props = PageProps<"/[locale]/blog/how-to-track-metal-detecting-sessions-gps">;
async function resolve(params: Props["params"]) {
  const { locale } = await params;
  if (!isLocale(locale) || locale === "en") notFound();
  return locale;
}

export async function generateMetadata({ params }: Props) {
  return productMetadata("gps", await resolve(params));
}

export default async function Page({ params }: Props) {
  return <GuidePage locale={await resolve(params)} />;
}
