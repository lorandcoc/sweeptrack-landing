import Link from "next/link";
import { blogMeta, articleJsonLd } from "@/lib/blog-meta";
import BlogPostFrame from "@/components/BlogPostFrame";

const SLUG = "using-track-overlay";
const TITLE = "Using Track Overlay to See Where You Already Walked";
const DESCRIPTION = "Load your past SweepTrack Pro sessions onto the live map as color-coded overlay tracks to spot coverage gaps and avoid re-detecting the same ground.";
const IMAGE = "/screenshots/tracking.webp";
const PUBLISHED = "2026-04-11";
const UPDATED = "2026-12-29";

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
          { href: "/videos/continue-session", title: "Watch how to continue a previous visit" },
          { href: "/blog/how-to-track-metal-detecting-sessions-gps", title: "Track Your Sessions with GPS" },
          { href: "/blog/comparing-sessions-overlay-split", title: "Comparing Sessions: Overlay and Split View" },
        ]}
      >
          <p>To see your previous route while metal detecting, open your last visit in <strong>History</strong>, tap <strong>Continue session</strong> and choose <strong>Start</strong>. You can do this on the free plan. If you recorded several visits separately or have a GPX file, use the Pro Tracks layer to choose which routes appear together.</p>

          <h2>Loading Past Sessions</h2>
          <p>On the map, open Layers and tap Tracks to open Load previous tracks. It lists your past sessions that have a recorded path. Tap any session to add its path to the live map. The track draws as a coloured line showing the path your phone recorded. Loading past tracks onto the live map this way is a Pro feature.</p>
          <p>Import Tracks in the same dialog loads a GPX or KML file onto the map the same way, such as a track from a detecting buddy or another app. It sits beside your own tracks without being added to your History.</p>

          <h2>Color-Coded Tracks</h2>
          <p>Each overlay takes the next color from a palette of ten, including blue, orange, purple, yellow, teal, red, and green. Every new overlay you add steps to the next color, so neighboring tracks always stand out from each other, and you can load up to seven at once, imported files included. The Width and Opacity sliders in the dialog set how heavy the loaded tracks look.</p>

          <h2>Remove Tracks Individually</h2>
          <p>Sessions already on the map are marked in the dialog; tap one again to take its track off, or use Clear All to remove every loaded track at once, imported files included. Your current session path stays untouched regardless.</p>

          <h2>Spotting Coverage Gaps</h2>
          <p>Look at the part of the track where you turned at the end of a row. If the lines all shift sideways at the same gate from one visit to the next, GPS drift may explain a narrow gap. Compare the track with a fixed feature like a fence corner before deciding where to start. Your phone records its own position. It can’t tell you how far the coil swung.</p>
          <p>For a quick check, try the <Link href="/blog/choosing-a-metal-detecting-app#field-test">two-visit field test</Link> with a deliberate gap in your route.</p>
      </BlogPostFrame>
    </>
  );
}
