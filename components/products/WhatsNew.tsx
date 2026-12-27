import { fieldFeatures, fieldIds } from "@/lib/fieldFeatures";
import { PageHero, PageSection } from "@/components/PageSection";
import Badge from "@/components/Badge";
import type { ProductProps } from "@/lib/products/copy";

type Item = { title: string; body: string; pro?: boolean };

function List({ items }: { items: Item[] }) {
  return (
    <ul className="rows max-w-3xl border-y border-hairline">
      {items.map((it) => (
        <li key={it.title} className="py-5">
          <h3 className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-semibold text-lg">
            {it.title}
            {it.pro && <Badge tone="premium">Pro</Badge>}
          </h3>
          <p className="mt-1 text-muted leading-relaxed [text-wrap:pretty]">{it.body}</p>
        </li>
      ))}
    </ul>
  );
}

export default function WhatsNew({ copy, dict, link }: ProductProps<"whats-new">) {
  const NEW: Item[] = [
    { title: copy.aRedesignedApp, body: copy.everyScreenWasRebuiltAs },
    { title: copy.controlsThatAnswerYourTouch, body: copy.tapsAreFeltThroughYour },
    { title: copy.offlineMapsForTheUs, pro: true, body: copy.downloadUsgsImageryAndUsgs },
    { title: copy.fourSharedPinTypesIn, body: copy.markASpotForThe },
    { title: copy.aNewStartUpAnimation, body: copy.theSweeptrackMarkIsDrawn },
    { title: copy.shareCardsAndPermissionLetter, body: copy.theSessionAndMeasurementCards },
  ];

  const IMPROVED: Item[] = [
    { title: copy.steadierGpsTracking, body: copy.theTrackIsRecordedFrom },
    { title: copy.theRecordingHudShowsYour, body: copy.distanceAndSpeedOnThe },
    { title: copy.radarYouCanRelyOn, body: copy.groupsReconnectAfterADropped },
    { title: copy.backups, body: copy.longBackupsFinishEvenIf },
    { title: copy.yourOwnMaps, body: copy.importedMapImagesAreStored },
    { title: copy.statisticsAndFindsIntelligence, body: copy.statisticsWereRebuiltAndFinds },
    { title: copy.language, body: copy.theAppFollowsYourPhones },
  ];

  const FIXED: Item[] = [
    { title: copy.finds, body: copy.editsAndDeletesMadeDuring },
    { title: copy.permissionVault, body: copy.savedPermissionsAreNeverWiped },
    { title: copy.forecastAndTides, body: copy.pressureIsShownAtSea },
    { title: copy.detectorPresetsAndWaypoints, body: copy.yourActiveDetectorIsRestored },
    { title: copy.measureAndPerimeterGuard, body: copy.theAppAsksBeforeReplacing },
    { title: copy.textFields, body: copy.fieldsNoLongerCutOff },
  ];

  return (
    <>
      <PageHero title={copy.heading}>
        <p>{copy.version20ForAndroid}</p>
        <ul className="rows border-y border-hairline">
          {fieldIds.map((id) => (
            <li key={id} className="py-5">
              <h2 className="font-semibold text-foreground">
                <a className="underline underline-offset-4 decoration-outline hover:decoration-current" href={link(fieldFeatures[id].page + "#" + id)}>
                  {dict["visits." + id]} <span aria-hidden="true">→</span>
                </a>
              </h2>
              <p className="mt-1 text-base">{dict["visits." + id + ".body"]}</p>
            </li>
          ))}
        </ul>
      </PageHero>
      <PageSection title={copy.earlierInVersion20} intro={copy.build80November152026}>
        <List items={NEW} />
      </PageSection>
      <PageSection title={copy.improved}>
        <List items={IMPROVED} />
      </PageSection>
      <PageSection title={copy.fixed}>
        <List items={FIXED} />
      </PageSection>
    </>
  );
}
