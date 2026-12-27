import ProductPage from "@/components/products/ProductPage";
import { productMetadata } from "@/lib/products/metadata";

export const metadata = productMetadata("coverage", "en");

export default function Page() {
  return <ProductPage page="coverage" locale="en" />;
}
