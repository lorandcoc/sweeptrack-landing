import { blogMeta, articleJsonLd } from "@/lib/blog-meta";
import BlogPostFrame from "@/components/BlogPostFrame";

const SLUG = "using-track-overlay";
const TITLE = "Using Track Overlay to See Where You Already Walked";
const DESCRIPTION = "Load your past SweepTrack Pro sessions onto the live map as color-coded overlay tracks to spot coverage gaps and avoid re-detecting the same ground.";
const IMAGE = "/screenshots/tracking.webp";
const PUBLISHED = "2026-04-11";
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
          { href: "/blog/how-to-track-metal-detecting-sessions-gps", title: "Track Your Sessions with GPS" },
          { href: "/blog/comparing-sessions-overlay-split", title: "Comparing Sessions: Overlay and Split View" },
        ]}
      >
          <p>Ever returned to a field and had no idea which parts you already covered? You end up detecting the same strip twice while missing a corner entirely. The Tracks layer fixes this by laying your past sessions directly onto the live map.</p>

          <h2>Loading Past Sessions</h2>
          <p>On the map, open Layers and tap Tracks to open Load previous tracks. It lists your past sessions that have a recorded path. Tap any session to add its path to the live map. The track draws as a coloured line showing exactly where you walked. Loading past tracks onto the live map this way is a Pro feature.</p>
          <p>Import Tracks in the same dialog loads a GPX or KML file onto the map the same way, such as a track from a detecting buddy or another app. It sits beside your own tracks without being added to your History.</p>

          <h2>Color-Coded Tracks</h2>
          <p>Each overlay takes the next color from a palette of ten, including blue, orange, purple, yellow, teal, red, and green. Every new overlay you add steps to the next color, so neighboring tracks always stand out from each other, and you can load up to seven at once, imported files included. The Width and Opacity sliders in the dialog set how heavy the loaded tracks look.</p>

          <h2>Remove Tracks Individually</h2>
          <p>Sessions already on the map are marked in the dialog; tap one again to take its track off, or use Clear All to remove every loaded track at once, imported files included. Your current session path stays untouched regardless.</p>

          <h2>Spotting Coverage Gaps</h2>
          <p>This is where it gets genuinely useful. With multiple sessions overlaid, you can see blank spaces between tracks. Those gaps are undetected ground. On your next visit, head straight for the gaps instead of guessing. Over time, you build complete coverage of a site without wasting time on areas you&apos;ve already cleared.</p>
      </BlogPostFrame>
    </>
  );
}
