import { blogMeta, articleJsonLd } from "@/lib/blog-meta";
import BlogPostFrame from "@/components/BlogPostFrame";

const SLUG = "browsing-your-finds-photo-gallery";
const TITLE = "Browsing Every Find Photo in One Gallery";
const DESCRIPTION =
  "The SweepTrack Pro gallery gathers the photos, videos, and audio notes from every find into one date-grouped grid you can filter, zoom, and share.";
const IMAGE = "/screenshots/gallery.webp";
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
          { href: "/blog/logging-finds-photo-video-audio", title: "Logging Finds with Photos and Audio Notes" },
          { href: "/blog/share-card", title: "Share Card: Show Off Your Session" },
        ]}
      >
          <p>Every find you photograph ends up in one place. The gallery gathers the photos, videos, and audio notes from across all your finds into a single grid, so you can scroll a whole season without opening one find at a time.</p>

          <h2>Grouped by when you found it</h2>
          <p>Media lays out three across and is grouped by date, starting with Today and Yesterday and then running back day by day, with the year added to dates from earlier years. Because it follows the calendar, the gallery doubles as a timeline of your detecting, and a good day stands out as a full row of finds.</p>

          <h2>Filter to what you want to see</h2>
          <p>Chips across the top switch between All, Photos, Videos, and Audio, each showing a live count of how many it holds. If you only left voice notes on a handful of finds, one tap pulls them out of everything else.</p>

          <h2>Open, zoom, and share</h2>
          <p>Tap a photo for a fullscreen viewer that pinch-zooms from one up to five times, with a double-tap to jump in and a swipe between shots. Videos open in your player and audio notes play right there. Turn on multi-select and you can share several items at once or save a batch into a folder you choose. The copies you share or save leave without their location data.</p>

          <h2>Every photo gets its own tile</h2>
          <p>A find with several photos shows each of them as its own tile, together with that find&apos;s video and audio note, under the day the find was logged. A free find record holds one photo. Pro find records hold up to five photos, plus a video of up to 15 seconds and an audio note of up to a minute. To see everything logged on a particular find, open it from the Find Log.</p>
      </BlogPostFrame>
    </>
  );
}
