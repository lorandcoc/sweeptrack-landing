import { blogMeta, articleJsonLd } from "@/lib/blog-meta";
import BlogPostFrame from "@/components/BlogPostFrame";

const SLUG = "import-and-georeference-your-own-maps";
const TITLE = "Import and Align Your Own Maps Over Satellite";
const DESCRIPTION =
  "Pin a scanned old map, plat, or aerial photo onto SweepTrack Pro's live satellite map, then line it up at true scale by hand or with precise control points.";
const IMAGE = "/screenshots/custom-overlay.webp";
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
          { href: "/blog/how-to-use-old-maps-for-metal-detecting", title: "How to Use Old Maps to Find Better Detecting Spots" },
          { href: "/blog/downloading-offline-maps", title: "Downloading Offline Maps for Areas Without Cell Service" },
        ]}
      >
          <p>SweepTrack Pro&apos;s built-in historical layer covers a lot of ground, but it can&apos;t hold every map. The county plat you found in an archive, a hand-drawn estate map, an old aerial photo of your permission: any of them can be imported and locked onto the live satellite map, sitting where it belongs on real ground. A building that vanished a century ago ends up pinned to the field in front of you.</p>

          <h2>Import almost any map image</h2>
          <p>Add an overlay and pick an image through Android&apos;s file picker. PNG, JPG, and WebP files work (PDF does not), so a photo of a paper map or a screenshot from an archive is fine. The image is copied into the app&apos;s private storage at full detail, up to 8192 pixels on its longest side, and a larger scan is reduced to that. The copy keeps nothing but the pixels, so a phone photo&apos;s GPS position and camera details are left out. It stays on your device, and nothing is uploaded unless you back up to Google Drive.</p>

          <h2>Line it up by hand, or with control points</h2>
          <p>There are two ways to place a map. Lining it up by hand is the quick one. Drag to move, pinch to scale, and twist to rotate until the roads and rivers sit over their real counterparts, while the map underneath stays put. Undo steps back one move, and Reset starts you over if the alignment gets away from you.</p>
          <p>Precision align is the exact method. Tap a feature on your overlay, then tap its true location on the satellite view, and repeat for a few recognizable points such as a road junction or a building corner. Two pairs are enough to apply a fit, and with two the accuracy reads as exact, because two points always fit. Place a third and the app reports the real accuracy, the RMS error in meters on the ground, so you know how far to trust the result. It corrects the map&apos;s scale, rotation, and position as one, and it will not rubber-sheet a warped scan into place, so a clean map lines up tighter than a crumpled one.</p>

          <h2>Set the opacity and manage your overlays</h2>
          <p>Every overlay has its own opacity slider, from 10 percent for a faint reference up to 100 percent when you want to read the map directly. The overlay manager lists everything you have added, where you can rename it, hide and show it, re-open the editor, or delete it, and one switch hides every imported map at once. Drop a historical map over the satellite view and fade between the two to see exactly what changed on the ground.</p>

          <h2>It stays yours, and it travels with you</h2>
          <p>Custom overlays are separate from the built-in Old Map layer, so importing your own never changes Old Map. They are saved with the rest of your data, which means a Cloud Backup to Google Drive carries your aligned maps to a new phone and restores them in place. Map overlays are part of Pro, a one-time purchase, with no limit on how many you import. Any overlay you saved earlier keeps showing on the map.</p>
      </BlogPostFrame>
    </>
  );
}
