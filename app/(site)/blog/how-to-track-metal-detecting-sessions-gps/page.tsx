import Image from "next/image";
import Link from "next/link";
import { blogMeta, articleJsonLd } from "@/lib/blog-meta";
import BlogPostFrame from "@/components/BlogPostFrame";

const SLUG = "how-to-track-metal-detecting-sessions-gps";
const TITLE = "How to Track Your Metal Detecting Sessions with GPS";
const DESCRIPTION = "See where you already went metal detecting. Compare GPS tracks from two visits, spot the gap and use Continue Session to cover it on your next trip."
const IMAGE = "/demos/continue-session.webp";
const PUBLISHED = "2026-02-25";
const UPDATED = "2026-12-27";

export const metadata = blogMeta({ slug: SLUG, title: TITLE, description: DESCRIPTION, publishedDate: PUBLISHED, updatedDate: UPDATED });

export default function Post() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd({ slug: SLUG, title: TITLE, description: DESCRIPTION, image: IMAGE, publishedDate: PUBLISHED, updatedDate: UPDATED })) }}
      />
      <BlogPostFrame
        title={TITLE}
        category="guides"
        readTime="4 min"
        publishedDate={PUBLISHED}
        updatedDate={UPDATED}
        relatedGuides={[
          { href: "/blog/how-to-use-old-maps-for-metal-detecting", title: "How to Use Old Maps for Metal Detecting" },
          { href: "/blog/understanding-session-statistics", title: "Understanding Your Session Statistics" },
        ]}
      >
        <p>
          You worked the fence line two Sundays ago. Last week you came in from the other side of the field.
          Did the two passes meet? Open both GPS tracks on the same map before you switch on your detector.
        </p>

        <h2>How do I see where I’ve already detected?</h2>
        <p>
          In this example from West Field in Maryland, the blue dashes show December 6. The orange dashes
          show December 13. Follow the inside edge of each route. There’s a strip down the middle with no
          track through it. That’s where to start on December 20.
        </p>
        <figure>
          <div className="mx-auto grid max-w-[34rem] grid-cols-2 gap-3 sm:gap-6">
            <Image src={IMAGE} alt="Green GPS passes filling the strip between the earlier blue and orange routes"
              width={760} height={1520} sizes="(max-width: 600px) 43vw, 260px" className="phone-frame w-full h-auto" />
            <Image src="/demos/visit-summary.webp" alt="The December 20 summary with the December 6 and 13 tracks and totals across all three visits"
              width={760} height={1520} sizes="(max-width: 600px) 43vw, 260px" className="phone-frame w-full h-auto" />
          </div>
          <figcaption>
            Simulated visits to West Field. The solid green line is your third visit on the live map (left)
            and in the finished session (right).
          </figcaption>
        </figure>

        <h2>How to continue a session on Android</h2>
        <ol>
          <li>On your first visit, record a GPS session and stop it when you leave. Give it a name you will recognize, such as West Field.</li>
          <li>When you come back, go to <strong>History</strong> in SweepTrack Pro and open that session. Tap <strong>Continue session</strong>, then <strong>Start</strong>.</li>
          <li>Walk toward the gap between your old tracks. Use a fence post or the edge of a path to keep your bearings while you sweep.</li>
          <li>Stop the recording and check the summary. Next time, open the most recent visit and continue from there to keep the routes together.</li>
        </ol>
        <p>
          <Link href="/coverage#continue-session">Watch the 28-second Continue Session demo</Link> to see
          the third visit fill the gap. If you already saved the sessions separately, you can use the
          <Link href="/blog/using-track-overlay">Tracks layer</Link> with Pro to load up to seven previous routes.
        </p>
        <p className="post-note">
          Your GPS records the phone’s path. The coil may have reached farther, and the GPS fix can drift.
          A narrow gap is worth checking on the ground. A line on the map can’t tell you how much the sweeps overlapped.
        </p>

        <h2>What if I only remember the field or the find?</h2>
        <p>
          If the field has a saved boundary in Permission Vault, tap <strong>Visits here</strong>.
          <Link href="/permissions#field-history">Field History</Link> lets you pick a date and see the route
          with that day’s finds. Open a pin to check the photo you saved.
        </p>
        <p>
          If you already know the find, open it in Find Log and tap <Link href="/coverage#return-here">Return here</Link>.
          The arrow and distance take you close to the pin. Sweep around it once you’re within the GPS accuracy radius.
        </p>

        <h2>How to avoid a gap in the recording</h2>
        <p>
          Check your phone’s power saving settings before you set out. Some phones stop GPS updates when the screen
          goes dark. On your first outing, turn the screen off for a short stretch, then wake it and check that
          the track followed you. If SweepTrack shows a battery warning, use its shortcut to review the setting.
        </p>
        <p>
          You can put the screen to sleep between finds. For long days, bring a power bank.
          With Pro you can also export the recorded route as GPX or KML and inspect it in Google Earth.
        </p>
      </BlogPostFrame>
    </>
  );
}
