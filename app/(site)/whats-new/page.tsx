import ProductPage from "@/components/products/ProductPage";
import { productMetadata } from "@/lib/products/metadata";

export const metadata = productMetadata("whats-new", "en");

export default function Page() {
  return <ProductPage page="whats-new" locale="en" />;
}
