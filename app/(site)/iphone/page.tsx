import ProductPage from "@/components/products/ProductPage";
import { productMetadata } from "@/lib/products/metadata";

export const metadata = productMetadata("iphone", "en");

export default function Page() {
  return <ProductPage page="iphone" locale="en" />;
}
