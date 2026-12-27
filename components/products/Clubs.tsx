import Badge from "@/components/Badge";
import { sitePlayUrl } from "@/lib/playStore";
import InfoCard, { StepCard } from "@/components/InfoCard";
import { ButtonLink, ItemGrid, PageClosing, PageHero, PageSection, PlanCompare, TextLink } from "@/components/PageSection";
import type { ProductProps } from "@/lib/products/copy";
import Inline from "./Inline";

export default function Clubs({ copy, dict, locale, link }: ProductProps<"clubs">) {
  const CLUB_MAILTO =
    "mailto:support@sweeptrack.pro" +
    "?subject=" +
    encodeURIComponent(copy.sweeptrackClubProgramYourClub) +
    "&body=" +
    encodeURIComponent(
      [
        copy.clubName,
        copy.regionArea,
        copy.approxMembers,
        copy.yourRoleOrganizerPresidentOfficer,
        copy.doYouRunGroupDigs,
        "",
        copy.wedLikeToTryRadar,
      ].join("\n"),
    );

  return (
    <>
      <PageHero
        badges={<><Badge tone="free">{copy.membersJoinFree}</Badge><Badge tone="premium">{copy.theOrganizerHostsWithPro}</Badge></>}
        title={copy.heading}
        actions={<ButtonLink href={CLUB_MAILTO}>{copy.tellUsAboutYourClub}</ButtonLink>}
        note={copy.membersJoinFreeFromSweeptrack}
      >
        <p>{copy.onAClubDigOr}</p>
        <p className="text-base">{copy.youStartTheGroupAnd}</p>
      </PageHero>

      <PageSection
        title={copy.aClubDigIsA}
        intro={copy.radarKeepsTheGroupAccounted}
      >
        <ItemGrid>
          <InfoCard title={copy.nobodyGetsLost} body={copy.everyMemberIsALive} />
          <InfoCard title={copy.safetyTheGroupCanSee} body={copy.sosAlertsTheWholeGroup} />
          <InfoCard title={copy.coordinateTheDig} body={copy.dropSharedPinsDigFind} />
          <InfoCard title={copy.beatTheSunset} body={copy.aDaylightChipTellsEach} />
        </ItemGrid>
      </PageSection>

      <PageSection title={copy.yourClubIsOnThe} intro={copy.oneOrganizerHostsEveryoneElse}>
        <ItemGrid cols={3}>
          <StepCard n="1" title={copy.anOrganizerStartsIt} body={copy.aClubOfficerOnSweeptrack} />
          <StepCard n="2" title={copy.membersJoinFree} body={copy.sendTheCodeOrQr} />
          <StepCard n="3" title={copy.theWholeClubIsLive} body={copy.everyoneShowsUpOnOne} />
        </ItemGrid>
      </PageSection>

      <PageSection title={copy.theOfficerKit} intro={copy.tellUsAboutYourClub2}>
        <ItemGrid>
          <InfoCard title={copy.aOnePagerToForward} body={copy.aClearHowOurClub} />
          <InfoCard title={copy.aJoinCardWithQr} body={copy.aPrintableCodeAndQr} />
          <InfoCard title={copy.pasteInGroupCopy} body={copy.readyToSendWordingFor} />
          <InfoCard title={copy.helpForTheOrganizer} body={copy.membersJoinFreeTheOrganizer} />
        </ItemGrid>
        <div className="mt-10">
          <ButtonLink href={CLUB_MAILTO}>{copy.tellUsAboutYourClub}</ButtonLink>
        </div>
      </PageSection>

      <PageSection
        title={copy.freeForTheClubPro}
        intro={copy.joiningAGroupAndEvery}
      >
        <PlanCompare
          free={{
            label: copy.everyMemberFree,
            items: [
              copy.joinTheGroupByCode,
              copy.everyMemberLiveOnThe,
              copy.sosTheGuideArrowAnd,
              copy.sharedPinsAndQuickMessages,
              copy.privateSpotsSavedOnTheir,
            ],
          }}
          paid={{
            label: copy.theOrganizerOnPro,
            items: [
              copy.startYourClubsGroupsAnd,
              copy.theFullSweeptrackProField,
              copy.coverageHeatmapsAndSessionComparison,
              copy.offlineUsgsMapsUsAnd,
              copy.encryptedBackupOfTheClubs,
            ],
          }}
          note={copy.proIsAOneTime}
        />
      </PageSection>

      <PageSection
        title={copy.whoCanSeeTheClubs}
        intro={copy.detectoristsGuardTheirPermissionsRadar}
      >
        <div className="max-w-4xl">
          <ItemGrid cols={2}>
            <InfoCard title={copy.visibleOnlyToYourGroup} body={copy.livePositionsAreShownOnly} />
            <InfoCard title={copy.noAccountEver} body={copy.radarSignsInAnonymouslyNo} />
            <InfoCard title={copy.builtToExpire} body={copy.groupsExpireOnTheirOwn} />
            <InfoCard title={copy.sharedOnlyWhileInA} body={copy.aMemberSharesTheirPosition} />
          </ItemGrid>
        </div>
        <p className="mt-10 text-muted"><Inline text={copy.readTheRadarPrivacyPolicy} hrefs={[link("/privacy-radar"), link("/radar")]} /></p>
      </PageSection>

      <PageClosing
        title={copy.beforeYourNextClubDig}
        actions={
          <>
            <ButtonLink href={CLUB_MAILTO}>{copy.tellUsAboutYourClub}</ButtonLink>
            <TextLink href={sitePlayUrl(locale === "en" ? "clubs" : locale + "-clubs")}>{dict["cta.google_play"]}</TextLink>
          </>
        }
      >{copy.tellUsYourClubName}</PageClosing>
    </>
  );
}
