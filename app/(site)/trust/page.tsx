import ProductPage from "@/components/products/ProductPage";
import { productMetadata } from "@/lib/products/metadata";

export const metadata = productMetadata("trust", "en");

export default function Page() {
  return <ProductPage page="trust" locale="en" />;
}
