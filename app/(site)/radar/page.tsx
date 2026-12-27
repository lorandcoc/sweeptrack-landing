import ProductPage from "@/components/products/ProductPage";
import { productMetadata } from "@/lib/products/metadata";

export const metadata = productMetadata("radar", "en");

export default function Page() {
  return <ProductPage page="radar" locale="en" />;
}
