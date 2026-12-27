import ProductPage from "@/components/products/ProductPage";
import { productMetadata } from "@/lib/products/metadata";

export const metadata = productMetadata("pricing", "en");

export default function Page() {
  return <ProductPage page="pricing" locale="en" />;
}
