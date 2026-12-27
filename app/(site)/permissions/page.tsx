import ProductPage from "@/components/products/ProductPage";
import { productMetadata } from "@/lib/products/metadata";

export const metadata = productMetadata("permissions", "en");

export default function Page() {
  return <ProductPage page="permissions" locale="en" />;
}
