import ComingSoonButton from "@/components/ComingSoonButton";
import { PageHero, TextLink } from "@/components/PageSection";
import type { ProductProps } from "@/lib/products/copy";

export default function Iphone({ copy, link }: ProductProps<"iphone">) {
  return (
    <>
      <PageHero
        title={copy.heading}
        actions={<ComingSoonButton size="large" />}
        note={
          <>
            {copy.onAndroid}{" "}<TextLink href={link("/")}>{copy.seeTheApp}</TextLink>
          </>
        }
      >
        <p>{copy.straightAnswerSweeptrackProIs}</p>
        <p className="text-base">{copy.joinTheWaitlistAndYou}</p>
      </PageHero>
    </>
  );
}
