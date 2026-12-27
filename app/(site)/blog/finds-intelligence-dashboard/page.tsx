import { blogMeta, articleJsonLd } from "@/lib/blog-meta";
import BlogPostFrame from "@/components/BlogPostFrame";

const SLUG = "finds-intelligence-dashboard";
const TITLE = "Finds Intelligence: See What Your Data Is Telling You";
const DESCRIPTION =
  "Finds Intelligence is a SweepTrack Pro dashboard that reads your logged finds and sessions to show where, when, and with which detector you do your best work.";
const IMAGE = "/screenshots/finds-intelligence.webp";
const PUBLISHED = "2026-06-24";
const UPDATED = "2026-11-25";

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
        category="tutorials"
        readTime="4 min"
        publishedDate={PUBLISHED}
        updatedDate={UPDATED}
        relatedGuides={[
          { href: "/blog/logging-finds-photo-video-audio", title: "Logging Finds with Photos and Audio Notes" },
          { href: "/blog/understanding-session-statistics", title: "Understanding Your Session Statistics" },
        ]}
      >
          <p>Every find you log carries more than a photo. It carries a place, a time, a value, and the detector that found it. Finds Intelligence reads all of that back and turns it into a picture of how you actually do: where your good ground is, what hour pays off, and which machine earns its keep. It is a Pro dashboard, and it needs no setup. It works from the finds you have already logged.</p>

          <h2>The numbers that matter, up top</h2>
          <p>Three figures lead the screen. Total finds is your running count. Total value sums what you have logged across every find type. Finds / hr divides the finds you made while recording by your total recorded time, so you see your real strike rate. Finds logged with no session running are left out of that rate, and it appears once you have at least an hour of recorded time.</p>

          <h2>Hot Zones: where your value comes from</h2>
          <p>The hot-zone map is a heatmap over satellite imagery, weighted by value. A single gold ring pulls more weight than a handful of pull tabs, so the map glows where your best finds came from. The weighting is damped, so one spectacular find can&apos;t drown out every other zone, and a find with no value entered counts as your median valued find. If none of your finds has a value yet, they all weigh the same and the map is titled by number of finds instead. Trash, finds valued at zero, and anything logged without a location are left out, and it needs at least two finds with a location before it draws.</p>

          <h2>Patterns over time and across the day</h2>
          <p>Two charts read your history back to you. Collection value by month draws one bar per month for up to the twelve most recent months with a logged value, so a strong spring or a quiet winter shows at a glance. By time of day sorts your finds into all twenty four hours and, once a clear peak shows, marks the three-hour window where most of them were made. That is how you learn whether your mornings really do beat your afternoons. The hours follow your phone&apos;s current time zone.</p>

          <h2>Three ways to break it down</h2>
          <p>One card holds three views of the same finds. By Type splits them into your find categories. By Detector groups them by the detector you were using, so you can compare machines on your own ground. By Site lists the place names of your sessions, most finds first. Each row shows a count, plus the total value when there is one, and every find sits in exactly one row of each view, so the counts add up to your total.</p>
      </BlogPostFrame>
    </>
  );
}
