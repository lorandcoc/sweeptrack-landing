import { blogMeta, articleJsonLd } from "@/lib/blog-meta";
import BlogPostFrame from "@/components/BlogPostFrame";

const SLUG = "share-card";
const TITLE = "Share Card: A Vertical Summary of Your Session";
const DESCRIPTION = "Generate a 1080×1920 PNG share card with your session name, path preview, stats, and find breakdown. One tap to share via any app that accepts images.";
const IMAGE = "/screenshots/session-summary.webp";
const PUBLISHED = "2026-03-30";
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
        readTime="2 min"
        publishedDate={PUBLISHED}
        updatedDate={UPDATED}
        relatedGuides={[
          { href: "/blog/exporting-sessions-gpx-kml-csv", title: "Exporting Sessions as GPX, KML, and CSV" },
          { href: "/blog/understanding-session-statistics", title: "Understanding Session Statistics" },
        ]}
      >
          <p>When you want to show a detecting buddy what happened today without screenshotting five different screens, the Share Card is a single 1080×1920 PNG image that sums the whole session up: sized perfectly for an Instagram Story, a WhatsApp status, or any vertical chat thumbnail.</p>

          <h2>What&apos;s on the Card</h2>
          <ul>
            <li><strong>Header:</strong> the SweepTrack Pro logo, your session name, and under it the place name (when the app knows it) and the date</li>
            <li><strong>Map:</strong> from the summary screen, a north-up plot of your track with your finds as colored dots, a grid, a scale bar, and a north arrow; from the session map, a snapshot of the map as you see it</li>
            <li><strong>Stats:</strong> Distance, Duration, and Finds, then Avg speed, Max speed, and Ascent</li>
            <li><strong>Find breakdown:</strong> color-coded counts for each find type you logged (Treasure, Gold, Coin, Relic, Jewelry, Trash, and Unsorted), plus the detector, when your finds were logged with a detector preset</li>
            <li><strong>Footer:</strong> <em>sweeptrack.pro</em> with a QR code that opens the website</li>
          </ul>

          <h2>How to Generate One</h2>
          <ol>
            <li>Finish a session (or open an older one from History).</li>
            <li>Tap <strong>Share</strong> on the summary screen. To put the real map on the card, open the session&apos;s map from the summary and tap Share there.</li>
            <li>The card is rendered as a PNG in a split second.</li>
            <li>Send it via your system share sheet: WhatsApp, Telegram, Discord, email, Instagram, or anywhere else that accepts images.</li>
          </ol>

          <h2>Why 1080×1920</h2>
          <p>That&apos;s the standard portrait/Story aspect ratio, so the card slots cleanly into Instagram and Facebook Stories, WhatsApp Status, TikTok still posts, and any vertical phone-first context. It still works in a horizontal chat thread: just shows up as a tall thumbnail.</p>

          <h2>Tips</h2>
          <ul>
            <li><strong>Name your sessions:</strong> a descriptive name reads much better than the automatic &ldquo;Session&rdquo; plus date and time. Rename a session on its summary screen.</li>
            <li><strong>Classify your finds:</strong> the breakdown counts each type you logged, and Quick Drop finds you never classified show up as Unsorted.</li>
            <li><strong>Double-check privacy:</strong> the card prints no coordinates, but the map shows where you walked and the header names the place when the app knows it. If you&apos;re sharing publicly, make sure you&apos;re comfortable with that being visible.</li>
          </ul>
      </BlogPostFrame>
    </>
  );
}
