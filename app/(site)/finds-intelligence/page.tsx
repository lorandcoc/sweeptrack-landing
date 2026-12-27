import ProductPage from "@/components/products/ProductPage";
import { productMetadata } from "@/lib/products/metadata";

export const metadata = productMetadata("finds-intelligence", "en");

export default function Page() {
  return <ProductPage page="finds-intelligence" locale="en" />;
}
