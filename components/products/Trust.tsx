import InfoCard from "@/components/InfoCard";
import { ItemGrid, PageHero, PageSection } from "@/components/PageSection";
import Badge from "@/components/Badge";
import type { ProductProps } from "@/lib/products/copy";
import Inline from "./Inline";

export default function Trust({ copy, link }: ProductProps<"trust">) {
  const MATRIX: [string, string, string, string, string, string][] = [
    [
      copy.sessionsGpsTracks,
      copy.yourLocationAndThePath,
      copy.onYourDevicePlusYour,
      copy.noOneADriveBackup,
      copy.untilYouDeleteIt,
      copy.exportOrDeleteAnytime,
    ],
    [
      copy.findsPhotosVideoAudio,
      copy.theFindDetailsAndMedia,
      copy.onYourDevicePlusBackup,
      copy.noOnePhotosAndVideos,
      copy.untilYouDeleteIt,
      copy.editOrDeleteAnytime,
    ],
    [
      copy.radarLiveGroup,
      copy.yourLivePositionWhileYoure,
      copy.aTemporaryGroupOnOur,
      copy.onlyPeopleWhoJoinedWith,
      copy.theGroupExpiresAfter12,
      copy.pauseSharingOrLeaveThe,
    ],
    [
      copy.radarSavedSpots,
      copy.coordinatesYouSaveForYourself,
      copy.onYourDeviceOnly,
      copy.noOne,
      copy.untilYouDeleteThem,
      copy.privateToYouNeverShared,
    ],
    [
      copy.mapOverlays,
      copy.theMapImagesYouImport,
      copy.onYourDevicePlusBackup,
      copy.noOne,
      copy.untilYouDeleteThem,
      copy.deleteAnytime,
    ],
    [
      copy.permissionVault,
      copy.landownerDetailsDatesSignatureAnd,
      copy.onYourDeviceEncryptedPlus,
      copy.noOneUnlessYouShare,
      copy.untilYouDeleteIt,
      copy.editDeleteOrExportScreenshots,
    ],
    [
      copy.weatherTideForecast,
      copy.anApproximateLocationPerRequest,
      copy.notStoredByUs,
      copy.theWeatherProviderOpenMeteo,
      copy.perRequest,
      copy.skipTheForecastAndTide,
    ],
    [
      copy.diagnosticsOptional,
      copy.anonymizedCoordinateScrubbedCrashAnd,
      copy.offUntilYouTurnIt,
      copy.theDiagnosticsProviderWithoutYour,
      copy.perTheProvidersPolicy,
      copy.staysOffByDefaultToggle,
    ],
    [
      copy.proPurchase,
      copy.yourPurchaseCheckedWithAn,
      copy.googlePlayAndRevenuecat,
      copy.googleAndRevenuecatToConfirm,
      copy.perTheirPolicies,
      copy.manageInGooglePlay,
    ],
  ];


  const PRINCIPLES = [
    { title: copy.onYourDeviceFirst, body: copy.yourSessionsFindsAndTheir },
    { title: copy.noAdsNoAdTrackers, body: copy.noAdvertisingNoThirdParty },
    { title: copy.diagnosticsAreOptIn, body: copy.crashAndUsageDiagnosticsAre },
    { title: copy.backupsOnlyYouCanOpen, body: copy.aBackupWritesToYour },
  ];

  return (
    <>
      <PageHero badges={<Badge tone="accent">{copy.noAccountNoAds}</Badge>} title={copy.heading}>
        <p>{copy.detectoristsGuardTheirSpotsSo}</p>
      </PageHero>

      <PageSection>
        <ItemGrid>
          {PRINCIPLES.map((p) => (
            <InfoCard key={p.title} title={p.title} body={p.body} />
          ))}
        </ItemGrid>
      </PageSection>

      <PageSection
        title={copy.whereEachPieceOfData}
        intro={copy.oneRowPerFeatureIf}
      >
        <div className="panel overflow-x-auto">
          <table className="w-full min-w-[820px] text-left text-sm border-collapse">
            <thead>
              <tr className="bg-surface-variant">
                {[copy.feature, copy.dataUsed, copy.whereItsStored, copy.sharedWith, copy.retention, copy.yourControl].map((h) => (
                  <th key={h} className="px-4 py-3 font-semibold text-foreground whitespace-nowrap">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {MATRIX.map((row) => (
                <tr key={row[0]} className="border-t border-hairline">
                  <td className="px-4 py-3 align-top font-semibold text-foreground/90">{row[0]}</td>
                  {row.slice(1).map((cell, j) => (
                    <td key={j} className="px-4 py-3 align-top text-muted leading-relaxed">{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </PageSection>

      <PageSection title={copy.whatTheGooglePlayLabels}>
        <div className="max-w-2xl space-y-4 text-muted leading-relaxed">
          <p>{copy.theAppsGooglePlayListing}</p>
          <p>{copy.yourFindsAndTheirLocations}</p>
        </div>
      </PageSection>

      <PageSection title={copy.whatYouControl}>
        <p className="max-w-2xl text-muted text-lg leading-relaxed">{copy.deleteAnySessionFindWaypoint}</p>
        <p className="mt-8 flex flex-wrap gap-x-7 gap-y-3"><Inline text={copy.privacyPolicyRadarPrivacyPolicy} hrefs={[link("/privacy"), link("/privacy-radar"), link("/data-deletion"), link("/terms")]} /></p>
      </PageSection>
    </>
  );
}
