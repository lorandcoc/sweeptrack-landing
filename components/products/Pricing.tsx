import PricingTable from "@/components/PricingTable";
import { PageHero } from "@/components/PageSection";
import Badge from "@/components/Badge";
import type { ProductProps } from "@/lib/products/copy";

export default function Pricing({ copy }: ProductProps<"pricing">) {
  return (
    <>
      <PageHero badges={<Badge tone="free">{copy.trackingIsFree}</Badge>} title={copy.heading}>
        <p>{copy.trackingIsFreeForGood}</p>
      </PageHero>
      <PricingTable heading={false} />
    </>
  );
}
