import ProductPage from "@/components/products/ProductPage";
import { productMetadata } from "@/lib/products/metadata";

export const metadata = productMetadata("overlays", "en");

export default function Page() {
  return <ProductPage page="overlays" locale="en" />;
}
