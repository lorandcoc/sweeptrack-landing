import { blogMeta, articleJsonLd } from "@/lib/blog-meta";
import BlogPostFrame from "@/components/BlogPostFrame";

const SLUG = "reading-session-elevation-profiles";
const TITLE = "Reading the Elevation Profile of a Session";
const DESCRIPTION =
  "Turn a recorded SweepTrack Pro session into a smoothed elevation chart with ascent, descent, and range, so you can read the terrain you covered after the fact.";
const IMAGE = "/screenshots/session-map.webp";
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
          { href: "/blog/understanding-session-statistics", title: "Understanding Your Session Statistics" },
          { href: "/blog/how-to-track-metal-detecting-sessions-gps", title: "How to Track Your Sessions with GPS" },
        ]}
      >
          <p>The ground you cover is rarely flat, and the shape of it tells a story. A creek bank, the brow of a hill, the terrace where a house once stood: all of them show up as elevation. SweepTrack Pro can turn any recorded session into an elevation profile, so you can read the terrain you walked after the fact. The profile is part of the free app.</p>

          <h2>Built from your recorded track</h2>
          <p>The profile works from a finished session in your History, not from a live reading or a place you point at on the map. Open the session, tap its map on the summary screen, then tap Elevation. As long as the session has a recorded path, the app takes up to 100 points spread through its GPS track and looks up the ground height at each one. Heights come from Open-Meteo, a free elevation service, so the profile needs a data connection. The result is kept in memory while the app stays open, so reopening the same session is quick.</p>

          <h2>Smoothed so it reads true</h2>
          <p>Raw GPS altitude is noisy, full of spikes that never happened, and the profile does not use it: every height comes from Open-Meteo&apos;s elevation data for that point. Before drawing the chart, the app also runs those heights through a three-point median filter that removes single-point jumps, then draws a smooth line and fill. What you see follows the real lay of the land instead of the satellite jitter.</p>

          <h2>Six numbers under the chart</h2>
          <p>Below the graph are six figures, worked out from the heights before smoothing and shown in whichever unit you have set, meters or feet: the minimum and maximum elevation, the range between them, the total ascent and total descent across the whole session, and your average height. Total ascent is the honest measure of how much climbing a flat-looking field actually held.</p>
      </BlogPostFrame>
    </>
  );
}
