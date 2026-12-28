import summary from "@/public/demos/visit-summary.webp";
import Image from "next/image";
import GooglePlayButton from "@/components/GooglePlayButton";
import MapCompareSlider from "@/components/MapCompareSlider";
import InfoCard, { StepCard } from "@/components/InfoCard";
import { FeatureShot, ItemGrid, PageClosing, PageHero, PageSection, PlanCompare, TextLink } from "@/components/PageSection";
import Badge from "@/components/Badge";
import type { ProductProps } from "@/lib/products/copy";

export default function Overlays({ copy, dict, link }: ProductProps<"overlays">) {
  const LAYERS = [
    { tier: "Free" as const, title: copy.baseMaps, body: copy.satelliteNormalAndTerrainPick },
    { tier: "Pro" as const, title: copy.oldMap, body: copy.oldUsgsTopoMapsOver },
    { tier: "Pro" as const, title: copy.yourOwnOverlays, body: copy.importAScannedMapPlat },
    { tier: "Pro" as const, title: copy.precisionAlign, body: copy.matchFeaturesToTheirReal },
    { tier: "Pro" as const, title: copy.coverageHeatmap, body: copy.theGroundYouveWalkedThis },
    { tier: "Pro" as const, title: copy.pastTracks, body: copy.pastSessionsAsColoredPaths },
    { tier: "Pro" as const, title: copy.sessionComparison, body: copy.twoToFourPastSessions },
    { tier: "Pro" as const, title: copy.offlineMaps, body: copy.downloadUsgsImageryAndUsgs },
  ];

  return (
    <>
      <PageHero
        badges={<><Badge tone="premium">Pro</Badge><Badge tone="neutral">{copy.importYourOwnMaps}</Badge></>}
        title={copy.heading}
        actions={<GooglePlayButton />}
        note={copy.aProFeatureAndroidOnly}
        aside={
          <div className="flex justify-center md:justify-end">
            <div className="phone-frame w-[220px] sm:w-[250px] md:w-full">
              <Image
                src="/screenshots/custom-overlay.webp"
                alt={copy.aFarmPlatAlignedOver}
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
        <p>{copy.theRoadOnYourOld}</p>
        <p className="text-base">{copy.importAScanAParcel}</p>
      </PageHero>

      <PageSection id="repeat-visits">
        <FeatureShot
          title={copy.seeHowFarYouGot}
          desc={copy.whenYouComeBackOpen}
          bullets={[
            copy.openFieldHistoryToFind,
            copy.useReturnHereOnA,
            copy.checkTheSummaryForThe,
          ]}
          src={summary.src}
          width={summary.width}
          height={summary.height}
          alt={copy.threeVisitsAtWestField}
        />
        <div className="mt-7 flex flex-wrap gap-x-7 gap-y-3">
          <TextLink href={link("/coverage#continue-session")}>{copy.watchContinueSession}</TextLink>
          <TextLink href={link("/permissions#field-history")}>{copy.findAPreviousVisit}</TextLink>
        </div>
      </PageSection>

      <PageSection title={copy.theLayers} intro={copy.everyLayerBelowLivesOn}>
        <ItemGrid>
          {LAYERS.map((l) => (
            <InfoCard key={l.title} tier={l.tier} title={l.title} body={l.body} />
          ))}
        </ItemGrid>
      </PageSection>

      <PageSection title={copy.importingYourOwnMap} intro={copy.takeAnyMapThatLives}>
        <ItemGrid cols={3}>
          <StepCard n="1" title={copy.importAnImage} body={copy.aPngJpgOrWebp} />
          <StepCard n="2" title={copy.lineItUpByHand} body={copy.dragToMovePinchTo} />
          <StepCard n="3" title={copy.detectOnTopOfIt} body={copy.yourOverlayStaysPinnedAs} />
        </ItemGrid>
        <div className="mt-12 max-w-4xl">
          <ItemGrid cols={2}>
            <InfoCard title={copy.stackAsManyAsYou} body={copy.keepSeveralOverlaysNameAnd} />
            <InfoCard title={copy.noLocationDataKept} body={copy.importedImagesAreStoredWithout} />
          </ItemGrid>
        </div>
      </PageSection>

      <PageSection>
        <FeatureShot
          title={dict["spotlight.mapoverlay_title"]}
          desc={dict["spotlight.mapoverlay_desc"]}
          bullets={["b1", "b2", "b3", "b4"].map((b) => dict[`spotlight.mapoverlay_${b}`])}
          src="/screenshots/custom-overlay.webp"
          alt={copy.aPlatOfTheHollister}
          tier="Pro"
        />
      </PageSection>

      <PageSection title={copy.precisionAlign} intro={copy.whenAHandAlignIsnt}>
        <ItemGrid cols={3}>
          <InfoCard title={copy.matchFeatures} body={copy.tapACornerCrossroadsOr} />
          <InfoCard title={copy.seeTheFitInMeters} body={copy.twoPointsFixTheImage} />
          <InfoCard title={copy.moveScaleAndRotateOnly} body={copy.theFitIsASimilarity} />
        </ItemGrid>
      </PageSection>

      <PageSection>
        <FeatureShot
          title={dict["spotlight.precision_title"]}
          desc={dict["spotlight.precision_desc"]}
          bullets={["b1", "b2", "b3", "b4"].map((b) => dict[`spotlight.precision_${b}`])}
          src="/screenshots/overlay-align.webp"
          alt={copy.thePrecisionAlignEditorControl}
          tier="Pro"
          reverse
        />
      </PageSection>

      <PageSection
        title={copy.theOldMapLayer}
        intro={copy.oldMapIsAMap}
      >
        <div className="max-w-4xl">
          <ItemGrid cols={2}>
            <InfoCard title={copy.unitedStates} body={copy.oldUsgsTopographicMapsServed} />
            <InfoCard title={copy.romania} body={copy.threeEhartaSeriesSoviet1} />
          </ItemGrid>
        </div>
      </PageSection>

      <MapCompareSlider />

      <PageSection title={copy.freeAndPro} intro={copy.theBaseMapsAndField}>
        <PlanCompare
          free={{
            label: dict["pricing.free_label"],
            items: [
              copy.satelliteNormalAndTerrainMaps,
              copy.compassRulerMeasureAndGo,
              copy.continueSessionWithDashedRoutes,
              copy.upTo5WaypointsOn,
              copy.overlaysYouSavedEarlierKeep,
            ],
          }}
          paid={{
            label: "Pro",
            items: [
              copy.importYourOwnOverlaysAs,
              copy.precisionAlignWithTheError,
              copy.theOldMapLayer,
              copy.coverageHeatmapAndUpTo,
              copy.sessionComparisonOverlaidOrSide,
              copy.offlineUsgsImageryAndTopo,
            ],
          }}
          note={copy.proIsAOneTime}
        />
      </PageSection>

      <PageClosing
        title={copy.tryItWithAMap}
        actions={
          <>
            <GooglePlayButton />
            <TextLink href={link("/coverage")}>{copy.trackAndCoverage}</TextLink>
          </>
        }
      >{copy.overlaysArePartOfSweeptrack}</PageClosing>
    </>
  );
}
