import GooglePlayButton from "@/components/GooglePlayButton";
import InfoCard from "@/components/InfoCard";
import { FeatureShot, ItemGrid, PageClosing, PageHero, PageSection, PlanCompare, TextLink } from "@/components/PageSection";
import Badge from "@/components/Badge";
import FieldDemo, { MobileDemoLink } from "@/components/FieldDemo";
import type { ProductProps } from "@/lib/products/copy";
import Inline from "./Inline";

export default function FindsIntelligence({ copy, dict, link }: ProductProps<"finds-intelligence">) {
  return (
    <>
      <PageHero
        id="unsorted-review"
        badges={<Badge tone="free">{copy.freeFindLogging}</Badge>}
        title={copy.heading}
        actions={<><GooglePlayButton /><TextLink href="#finds-intelligence">{copy.exploreFindsIntelligence}</TextLink></>}
        note={copy.aQuickDropSavesThe}
        aside={<FieldDemo id="unsorted-review" priority />}
      >
        <MobileDemoLink id="unsorted-review" />
        <p><Inline text={copy.tooMuchDirtToTell} /></p>
        <p><Inline text={copy.inUnsortedReviewTapCoin} /></p>
      </PageHero>

      <PageSection id="finds-intelligence">
        <FeatureShot
          title={copy.findsIntelligenceShowsWhichSites}
          desc={dict["spotlight.findsintel_desc"]}
          bullets={["b1", "b2", "b3", "b4"].map((b) => dict[`spotlight.findsintel_${b}`])}
          src="/screenshots/finds-intelligence.webp"
          alt={copy.findsIntelligence62FindsWorth}
          tier="Pro"
        />
      </PageSection>

      <PageSection title={copy.whatItReadsFromYour} intro={copy.everyFigureIsComputedFrom}>
        <ItemGrid cols={3}>
          <InfoCard title={copy.findsPerHour} body={copy.yourTrueRateSoYou} />
          <InfoCard title={copy.bestTimeOfDay} body={copy.yourFindsByHourOf} />
          <InfoCard title={copy.byTypeDetectorAndSite} body={copy.whichTargetTypesWhichMachine} />
          <InfoCard title={copy.collectionValueByMonth} body={copy.whatYourLoggedFindsAre} />
          <InfoCard title={copy.hotZones} body={copy.aHeatmapOfWhereYour} />
          <InfoCard title={copy.builtFromRealRecords} body={copy.everyMetricComesFromYour} />
        </ItemGrid>
      </PageSection>

      <PageSection title={copy.itOnlyWorksIfYou} intro={copy.loggingIsQuickAndThe}>
        <PlanCompare
          free={{ label: copy.freeRecord, items: [copy.typeOneOfSix, copy.nameAndNotes, copy.onePhoto, copy.pinnedWhereYouStood] }}
          paid={{
            label: copy.proRecord,
            items: [
              copy.everythingInTheFreeRecord,
              copy.valueWeightAndDepthOn,
              copy.vdiSignalStrength0To,
              copy.anAudioNoteUpTo,
            ],
          }}
          note={copy.typeDetectorSiteAndTime}
        />
      </PageSection>

      <PageSection>
        <FeatureShot
          title={copy.loggingTakesAFewTaps}
          desc={copy.tapLogFindWhereThe}
          bullets={[
            copy.saveAndLogAnotherFor,
            copy.quickDropWhileRecordingOne,
            copy.eachFindRecordsTheDetector,
            copy.photosYouShareLeaveWithout,
          ]}
          src="/screenshots/find-logger.webp"
          alt={copy.theFindLoggersDetailsStep}
          reverse
        />
      </PageSection>

      <PageClosing
        title={copy.startLoggingOnYourNext}
        actions={
          <>
            <GooglePlayButton />
            <TextLink href={link("/coverage#return-here")}>{copy.returnToAFind}</TextLink>
          </>
        }
      >{copy.youCanRecordFindsAnd}</PageClosing>
    </>
  );
}
