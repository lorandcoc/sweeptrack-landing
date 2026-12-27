import ProductPage from "@/components/products/ProductPage";
import { productMetadata } from "@/lib/products/metadata";

export const metadata = productMetadata("clubs", "en");

export default function Page() {
  return <ProductPage page="clubs" locale="en" />;
}
