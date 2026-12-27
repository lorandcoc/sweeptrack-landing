import HowItWorks from "@/components/HowItWorks";
import FeaturesAll from "@/components/FeaturesAll";
import Screenshots from "@/components/Screenshots";
import type { ProductProps } from "@/lib/products/copy";

export default function Features({ locale }: ProductProps<"features">) {
  return (
    <>
      <HowItWorks locale={locale} overview />

      <FeaturesAll />
      <Screenshots />
    </>
  );
}
