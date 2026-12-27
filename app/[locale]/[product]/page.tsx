import { notFound } from "next/navigation";
import ProductPage from "@/components/products/ProductPage";
import { NON_EN_LOCALES, isLocale } from "@/lib/getDictionary";
import { PRODUCTS, isProduct } from "@/lib/productPaths";
import { productMetadata } from "@/lib/products/metadata";

export const dynamicParams = false;
export function generateStaticParams() {
  return NON_EN_LOCALES.flatMap((locale) => PRODUCTS.map((product) => ({ locale, product })));
}

type Props = PageProps<"/[locale]/[product]">;
async function resolve(params: Props["params"]) {
  const { locale, product } = await params;
  if (!isLocale(locale) || locale === "en" || !isProduct(product)) notFound();
  return { locale, product };
}

export async function generateMetadata({ params }: Props) {
  const { locale, product } = await resolve(params);
  return productMetadata(product, locale);
}

export default async function Page({ params }: Props) {
  const { locale, product } = await resolve(params);
  return <ProductPage page={product} locale={locale} />;
}
