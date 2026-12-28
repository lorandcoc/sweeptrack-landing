import guard from "@/public/screenshots/perimeter-guard.webp";
import GooglePlayButton from "@/components/GooglePlayButton";
import InfoCard from "@/components/InfoCard";
import { FeatureShot, ItemGrid, PageClosing, PageHero, PageSection, TextLink } from "@/components/PageSection";
import Badge from "@/components/Badge";
import FieldDemo, { MobileDemoLink } from "@/components/FieldDemo";
import type { ProductProps } from "@/lib/products/copy";
import Inline from "./Inline";

export default function Permissions({ copy, dict, link }: ProductProps<"permissions">) {
  return (
    <>
      <PageHero
        id="field-history"
        badges={<><Badge tone="free">{copy.item1PermissionFree}</Badge><Badge tone="premium">{copy.drawBoundariesWithPro}</Badge></>}
        title={copy.heading}
        actions={<><GooglePlayButton /><TextLink href={link("/coverage#return-here")}>{copy.returnToASavedPin}</TextLink></>}
        note={copy.onTheLiveMapVisits}
        aside={<FieldDemo id="field-history" priority />}
      >
        <MobileDemoLink id="field-history" />
        <p><Inline text={copy.youRememberTheFieldBut} /></p>
        <p><Inline text={copy.fieldHistoryGroupsYourVisits} /></p>
      </PageHero>

      <PageSection>
        <FeatureShot
          title={dict["spotlight.vault_title"]}
          desc={dict["spotlight.vault_desc"]}
          bullets={["b1", "b2", "b3", "b4"].map((b) => dict[`spotlight.vault_${b}`])}
          src="/screenshots/vault-entry.webp"
          alt={copy.aPermissionVaultEntryPermit}
        />
      </PageSection>

      <PageSection>
        <FeatureShot
          title={dict["spotlight.perim_title"]}
          desc={dict["spotlight.perim_desc"]}
          bullets={["b1", "b2", "b3", "b4"].map((b) => dict[`spotlight.perim_${b}`])}
          src={guard.src}
          width={guard.width}
          height={guard.height}
          alt={copy.perimeterGuardDuringASession}
          tier="Pro"
          reverse
        />
      </PageSection>

      <PageSection title={copy.managingMetalDetectingPermissions}>
        <ItemGrid cols={3}>
          <InfoCard tier="Free" title={copy.theVault} body={copy.everyPermissionWithItsStatus} />
          <InfoCard tier="Free" title={copy.expiryReminders} body={copy.putAPermissionsExpiryDate} />
          <InfoCard tier="Free" title={copy.keptPrivate} body={copy.theVaultIsEncryptedOn} />
          <InfoCard tier="Pro" title={copy.siteBoundaries} body={copy.drawEachSitesBoundaryPoint} />
          <InfoCard tier="Pro" title={copy.permissionLetter} body={copy.aRequestOrThankYou} />
          <InfoCard tier="Pro" title={copy.perimeterGuard} body={copy.whileYouRecordThePhone} />
        </ItemGrid>
      </PageSection>

      <PageClosing
        title={copy.detectWhereYoureWelcome}
        actions={
          <>
            <GooglePlayButton />
            <TextLink href={link("/trust")}>{copy.howYourDataIsHandled}</TextLink>
          </>
        }
      >{copy.checkTheExpiryDateAnd}</PageClosing>
    </>
  );
}
