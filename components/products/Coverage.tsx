import meadow from "@/public/screenshots/session-map.webp";
import GooglePlayButton from "@/components/GooglePlayButton";
import InfoCard from "@/components/InfoCard";
import { FeatureShot, ItemGrid, PageClosing, PageHero, PageSection, TextLink } from "@/components/PageSection";
import Badge from "@/components/Badge";
import FieldDemo, { MobileDemoLink } from "@/components/FieldDemo";
import type { ProductProps } from "@/lib/products/copy";
import Inline from "./Inline";

export default function Coverage({ copy, dict, link }: ProductProps<"coverage">) {
  return (
    <>
      <PageHero
        id="continue-session"
        badges={<Badge tone="free">{copy.free10SessionsAMonth}</Badge>}
        title={copy.heading}
        actions={<><GooglePlayButton /><TextLink href="#return-here">{copy.goBackToAFind}</TextLink></>}
        note={copy.gpsTracksWhereYouWalked}
        aside={<FieldDemo id="continue-session" priority />}
      >
        <MobileDemoLink id="continue-session" />
        <p><Inline text={copy.backAtTheSameField} /></p>
        <p>{copy.hereBlueMarksYourFirst}</p>
      </PageHero>

      <PageSection id="return-here">
        <div className="grid items-center gap-10 md:grid-cols-[260px_minmax(0,1fr)] lg:grid-cols-[290px_minmax(0,1fr)] lg:gap-24">
          <div className="md:order-last max-w-2xl">
            <p className="st-label mb-4">{copy.returnHere}</p>
            <h2 className="accent-rule font-display st-h2">{copy.getBackToTheSpot}</h2>
            <div className="mt-5 md:hidden"><MobileDemoLink id="return-here" /></div>
            <p className="mt-5 text-lg text-muted leading-relaxed"><Inline text={copy.openFindLogAndChoose} /></p>
            <p className="mt-4 text-lg text-muted leading-relaxed"><Inline text={copy.whenYouReachTheGps} hrefs={[link("/permissions#field-history")]} /></p>
            <div className="mt-7"><GooglePlayButton /></div>
            <p className="mt-5 text-sm text-muted">{copy.toPickUpWhereYou}</p>
          </div>
          <FieldDemo id="return-here" />
        </div>
      </PageSection>

      <PageSection>
        <FeatureShot
          title={dict["spotlight.engine_title"]}
          desc={dict["spotlight.engine_desc"]}
          bullets={["b1", "b2", "b3", "b4"].map((b) => dict[`spotlight.engine_${b}`])}
          src={meadow.src}
          width={meadow.width}
          height={meadow.height}
          alt={copy.aFinishedSessionInThe}
        />
      </PageSection>

      <PageSection title={copy.compareSeparateGpsTracks} intro={copy.continueSessionLinksVisitsAs}>
        <ItemGrid>
          <InfoCard tier="Pro" title={copy.tracks} body={copy.loadUpToSevenPast} />
          <InfoCard tier="Pro" title={copy.coverageHeatmap} body={copy.theGroundYouveWalkedThis} />
          <InfoCard tier="Pro" title={copy.sessionComparison} body={copy.twoToFourSessionsSide} />
          <InfoCard tier="Free" title={copy.elevationProfile} body={copy.aChartOfTheSessions} />
        </ItemGrid>
      </PageSection>

      <PageSection title={copy.whatEverySessionKeeps}>
        <ItemGrid cols={3}>
          <InfoCard tier="Free" title={copy.aSummaryAgainstYourAverage} body={copy.distanceTimeSpeedAndClimb} />
          <InfoCard tier="Free" title={copy.historyAtAGlance} body={copy.everySessionByDateFinds} />
          <InfoCard tier="Free" title={copy.theMapViewer} body={copy.replayASessionOnThe} />
        </ItemGrid>
      </PageSection>

      <PageClosing
        title={copy.keepYourRoutesWhenYou}
        actions={
          <>
            <GooglePlayButton />
            <TextLink href={link("/overlays")}>{copy.mapsAndOverlays}</TextLink>
          </>
        }
      >{copy.everySessionIsStoredOn}</PageClosing>
    </>
  );
}
