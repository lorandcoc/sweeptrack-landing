import { blogMeta, articleJsonLd } from "@/lib/blog-meta";
import BlogPostFrame from "@/components/BlogPostFrame";

const SLUG = "using-the-tide-table";
const TITLE = "Using the Tide Table to Time Beach Sessions";
const DESCRIPTION =
  "Read high and low tides from the nearest NOAA station inside SweepTrack Pro, so you reach the wet sand and the cuts at the right hour on every beach session.";
const IMAGE = "/screenshots/tides.webp";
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
        readTime="3 min"
        publishedDate={PUBLISHED}
        updatedDate={UPDATED}
        relatedGuides={[
          { href: "/blog/beach-metal-detecting-tide-timing", title: "Beach Detecting: Tide Timing and Where to Search" },
          { href: "/blog/detecting-forecast-guide", title: "Detecting Forecast: Plan Every Session by the Numbers" },
        ]}
      >
          <p>On a beach, timing is most of the battle. The wet sand and the cuts that hold heavy targets open up around low tide, and they close again on the way back in. The U.S. Tide Table shows when those windows fall, using NOAA&apos;s tide predictions for the station nearest your beach.</p>

          <h2>Real predictions from the nearest station</h2>
          <p>Tide data comes from NOAA Tides and Currents, the United States tide authority, so coverage is US beaches. Heights are measured from mean lower low water (MLLW), NOAA&apos;s standard low-water datum, and shown in meters or feet to match your Units setting. The app finds the nearest prediction station within 100 kilometers of your spot and shows how far away it is; the predictions are for that station, not for the exact point you chose. If you are further inland than that, it tells you plainly instead of quoting a station an ocean away.</p>

          <h2>Pick your spot, pick your range</h2>
          <p>Set the location three ways: use your current position, type in a latitude and longitude, or pick a point on the map for a beach you are planning to visit. Then choose how far ahead to look with a 3, 7, or 14 day range. Predictions group by day and list each high and low with its time and height. For your current position the times are on your phone&apos;s clock; for a place you picked, they are in the station&apos;s local time. A note under the station says which clock is used.</p>

          <h2>Built to read at a glance</h2>
          <p>Tides still to come are shown in full color, and the ones already past for the day stay visible but dimmed, so the next one stands out. The full U.S. Tide Table is a Pro feature. The single next-tide reading also appears inside the free Detecting Forecast when a station is within 100 kilometers, so a quick check before you leave the house costs nothing.</p>
      </BlogPostFrame>
    </>
  );
}
