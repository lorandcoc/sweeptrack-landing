import { GuidePage } from "@/components/products/ProductPage";
import { productMetadata } from "@/lib/products/metadata";

export const metadata = productMetadata("gps", "en");

export default function Page() {
  return <GuidePage locale="en" />;
}
