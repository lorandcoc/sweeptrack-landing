import { blogMeta, articleJsonLd } from "@/lib/blog-meta";
import BlogPostFrame from "@/components/BlogPostFrame";

const SLUG = "comparing-sessions-overlay-split";
const TITLE = "Comparing Sessions: Overlay and Split View";
const DESCRIPTION = "Compare metal detecting sessions side by side or overlaid on the same map with colour-coded paths, blend controls, and map type toggling.";
const IMAGE = "/screenshots/session-compare.webp";
const PUBLISHED = "2026-02-10";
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
          { href: "/blog/using-track-overlay", title: "Using Track Overlay" },
          { href: "/blog/understanding-session-statistics", title: "Understanding Your Session Statistics" },
        ]}
      >
          <p>When you detect the same site over multiple visits, comparing sessions shows you how your coverage, finds, and strategy evolved. Session Comparison, part of Pro, gives you two ways to do this: overlay mode and split view.</p>

          <h2>Selecting Sessions to Compare</h2>
          <p>Open Session Comparison from the More tab, or select sessions in History and tap Compare. Tap any 2 to 4 sessions you want to compare in the Sessions list. The checkbox of each session you pick fills with the colour of its path, and its row shows the distance, duration, and number of finds, so the list doubles as the key to the map. The map updates as you add or remove sessions.</p>

          <h2>Overlay Mode</h2>
          <p>Overlay stacks all selected sessions onto a single map. Each session&apos;s path gets a distinct colour so you can tell them apart, and the camera frames the combined area automatically. If you pan away, Center on path frames them again. This view is ideal for:</p>
          <ul>
            <li>Seeing total coverage across multiple visits</li>
            <li>Identifying gaps between sessions where ground was missed</li>
            <li>Spotting where a later visit walked the same lines as an earlier one</li>
          </ul>

          <h2>Split View</h2>
          <p>Split view gives every selected session its own map. Two sessions sit side by side, a third takes the full width of a lower row, and four make a two-by-two grid. Each map zooms to its own session&apos;s path and carries its own scale bar, so you can tell a short track from a long one even though both fill their maps. Use it to compare:</p>
          <ul>
            <li>Coverage patterns between two visits to the same field</li>
            <li>How much ground each visit covered against the finds it produced</li>
            <li>How your search strategy changed between sessions</li>
          </ul>

          <h2>Blend Slider</h2>
          <p>In overlay mode, the Blend slider sets how strongly the later sessions are drawn against the first one you picked, which always stays solid as the reference. Pull it down and the later paths fade until they are nearly see-through, letting the map and the first path show through. Push it up and every path is solid and vivid. Adjust this based on how many sessions you&apos;re overlaying, since more sessions need more transparency to avoid a tangle.</p>

          <h2>Map Type</h2>
          <p>A button on the overlay map switches the map underneath between satellite and the standard map, and split view uses the same choice. Satellite is usually best for field detecting because you can see hedges and features, while the standard map helps for park and urban sessions.</p>
      </BlogPostFrame>
    </>
  );
}
