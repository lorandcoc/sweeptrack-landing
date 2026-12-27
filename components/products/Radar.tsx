import ComingSoonButton from "@/components/ComingSoonButton";
import GooglePlayButton from "@/components/GooglePlayButton";
import Image from "next/image";
import InfoCard, { StepCard } from "@/components/InfoCard";
import { FeatureShot, ItemGrid, PageClosing, PageHero, PageSection, PlanCompare } from "@/components/PageSection";
import Badge from "@/components/Badge";
import type { ProductProps } from "@/lib/products/copy";
import Inline from "./Inline";

export default function Radar({ copy, dict, link }: ProductProps<"radar">) {
  return (
    <>
      <PageHero
        badges={<><Badge tone="free">{copy.freeToJoin}</Badge><Badge tone="premium">{copy.proToStartAGroup}</Badge></>}
        title={copy.heading}
        actions={<GooglePlayButton />}
        note={copy.partOfSweeptrackProOn}
        aside={
          <div className="flex justify-center md:justify-end">
            <div className="phone-frame w-[220px] sm:w-[250px] md:w-full">
              <Image
                src="/screenshots/radar.webp"
                alt={dict["screenshots.alt_livegroup"]}
                width={1080}
                height={2340}
                priority
                sizes="(max-width: 640px) 220px, 290px"
                className="block w-full h-auto"
              />
            </div>
          </div>
        }
      >
        <p>{copy.radarIsTheLiveGroup}</p>
        <p className="text-base">{copy.sweeptrackRadarAFreeStandalone}</p>
      </PageHero>

      <PageSection>
        <FeatureShot
          title={copy.findEachOtherAndThe}
          desc={copy.tapATeammateAPin}
          bullets={[
            copy.sharedPinsDigFindRally,
            copy.aBaseWhereTheCars,
            copy.eightQuickMessagesFromOn,
            copy.privateSpotsOnlyYouCan,
          ]}
          src="/screenshots/radar-guide.webp"
          alt={copy.radarsGuideArrowOnThe}
        />
      </PageSection>

      <PageSection title={copy.upAndRunningInUnder}>
        <ItemGrid cols={3}>
          <StepCard n="1" title={copy.startAGroup} body={copy.aSweeptrackProOwnerTaps} />
          <StepCard n="2" title={copy.shareTheCode} body={copy.yourDetectingBuddiesTypeThe} />
          <StepCard n="3" title={copy.everyonesOnTheMap} body={copy.eachPersonShowsUpWith} />
        </ItemGrid>
      </PageSection>

      <PageSection title={copy.whatItDoesOnA}>
        <ItemGrid>
          <InfoCard title={copy.safetyFirst} body={copy.sosAsksYouToConfirm} />
          <InfoCard title={copy.findYourWayBack} body={copy.theBaseMarksWhereThe} />
          <InfoCard title={copy.workTheSiteTogether} body={copy.dropSharedPinsAndSend} />
          <InfoCard title={copy.beatTheSunset} body={copy.aDaylightChipShowsHow} />
        </ItemGrid>
      </PageSection>

      <PageSection title={copy.freeAndPro} intro={copy.joiningAGroupAndEvery}>
        <PlanCompare
          free={{
            label: copy.joiningFree,
            items: [
              copy.joinAnyGroupByCode,
              copy.everyMemberLiveOnYour,
              copy.distanceBearingAndWalkingTime,
              copy.sosGuideArrowAndDaylight,
              copy.sharedPinsAndQuickMessages,
              copy.privateSpotsSavedOnYour,
            ],
          }}
          paid={{
            label: copy.startingAGroupPro,
            items: [
              copy.startYourOwnGroups,
              copy.setTheGroupsBase,
              copy.extendAGroupBy12,
              copy.everythingElseInSweeptrackPro,
            ],
          }}
          note={copy.isAOneTimePurchase}
        />
      </PageSection>

      <PageSection title={copy.whoCanSeeYourLocation}>
        <ItemGrid>
          <InfoCard title={copy.noAccount} body={copy.radarSignsYouInAnonymously} />
          <InfoCard title={copy.onlyYourGroup} body={copy.positionsAreVisibleOnlyTo} />
          <InfoCard title={copy.builtToExpire} body={copy.aGroupLasts12Hours} />
          <InfoCard title={copy.youDecideWhen} body={copy.whileYoureInAGroup} />
        </ItemGrid>
        <p className="mt-10 text-muted"><Inline text={copy.readThePrivacyPolicyAnd} hrefs={[link("/privacy"), link("/privacy-radar"), link("/clubs")]} /></p>
      </PageSection>

      <PageClosing
        title={copy.radarIsInTheApp}
        actions={
          <>
            <GooglePlayButton size="large" />
            <ComingSoonButton />
          </>
        }
      >{copy.installSweeptrackProTapThe}</PageClosing>
    </>
  );
}
