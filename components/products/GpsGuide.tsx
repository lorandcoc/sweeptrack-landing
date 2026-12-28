import continued from "@/public/demos/continue-session.webp";
import summary from "@/public/demos/visit-summary.webp";
import Image from "next/image";
import BlogPostFrame from "@/components/BlogPostFrame";
import type { ProductProps } from "@/lib/products/copy";
import Inline from "./Inline";

export default function GpsGuide({ copy, link }: ProductProps<"gps">) {
  return (
    <BlogPostFrame
        title={copy.title}
        category="guides"
        readTime={copy.readTime}
        publishedDate="2026-02-25"
        updatedDate="2026-12-27"
        relatedGuides={[
          { href: "/blog/how-to-use-old-maps-for-metal-detecting", title: copy.howToUseOldMaps },
          { href: "/blog/understanding-session-statistics", title: copy.understandingYourSessionStatistics },
        ]}
      >
        <p>{copy.youWorkedTheFenceLine}</p>

        <h2>{copy.howDoISeeWhere}</h2>
        <p>{copy.inThisExampleFromWest}</p>
        <figure>
          <div className="mx-auto grid max-w-[34rem] grid-cols-2 gap-3 sm:gap-6">
            <Image src={continued} alt={copy.greenGpsPassesFillingThe}
              sizes="(max-width: 600px) 43vw, 260px" className="phone-frame w-full h-auto" />
            <Image src={summary} alt={copy.theDecember20SummaryWith}
              sizes="(max-width: 600px) 43vw, 260px" className="phone-frame w-full h-auto" />
          </div>
          <figcaption>{copy.simulatedVisitsToWestField}</figcaption>
        </figure>

        <h2>{copy.howToContinueASession}</h2>
        <ol>
          <li>{copy.onYourFirstVisitRecord}</li>
          <li><Inline text={copy.whenYouComeBackGo} /></li>
          <li>{copy.walkTowardTheGapBetween}</li>
          <li>{copy.stopTheRecordingAndCheck}</li>
        </ol>
        <p><Inline text={copy.watchThe28SecondContinue} hrefs={[link("/coverage#continue-session"), link("/blog/using-track-overlay")]} /></p>
        <p className="post-note">{copy.yourGpsRecordsThePhones}</p>

        <h2>{copy.whatIfIOnlyRemember}</h2>
        <p><Inline text={copy.ifTheFieldHasA} hrefs={[link("/permissions#field-history")]} /></p>
        <p><Inline text={copy.ifYouAlreadyKnowThe} hrefs={[link("/coverage#return-here")]} /></p>

        <h2>{copy.howToAvoidAGap}</h2>
        <p>{copy.checkYourPhonesPowerSaving}</p>
        <p>{copy.youCanPutTheScreen}</p>
      </BlogPostFrame>
  );
}
