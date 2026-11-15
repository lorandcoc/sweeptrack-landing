import { blogMeta, articleJsonLd } from "@/lib/blog-meta";
import BlogPostFrame from "@/components/BlogPostFrame";

const SLUG = "downloading-offline-maps";
const TITLE = "Downloading Offline Maps for Metal Detecting Without Cell Service";
const DESCRIPTION = "Download USGS Imagery and USGS Topo maps for offline metal detecting in the United States. Choose an area and save a map pack to your phone with Pro.";
const IMAGE = "/screenshots/offline-maps.webp";
const PUBLISHED = "2026-02-16";
const UPDATED = "2026-11-15";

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
          { href: "/blog/how-to-use-old-maps-for-metal-detecting", title: "How to Use Old Maps for Metal Detecting" },
          { href: "/blog/how-to-track-metal-detecting-sessions-gps", title: "Track Your Sessions with GPS" },
        ]}
      >
          <p>Some of the best detecting spots are in places where your phone gets zero signal. Old farmland, remote beaches, woodland &mdash; no bars, no data, no map loading. Offline maps solve this by downloading the tiles you need while you still have Wi-Fi.</p>

          <h2>USGS Maps for Offline Use</h2>
          <p>Pro offers two sources for new offline downloads in the United States. Download your map while you have an internet connection, then use it on the detecting trip.</p>
          <ul>
            <li><strong>USGS Imagery</strong> provides aerial imagery for viewing field shapes and the surrounding terrain.</li>
            <li><strong>USGS Topo</strong> provides the current USGS topographic basemap.</li>
          </ul>
          <p>The available sources depend on the area you select. The app shows which sources you can download for that location. Packs already stored on your phone can be viewed in Offline Maps.</p>

          <h2>How to Download a Map Pack</h2>
          <ul>
            <li>Open the Offline Maps screen from the More tab</li>
            <li>Pan and zoom the map to the area you want to detect</li>
            <li>The download radius adjusts automatically based on your zoom level &mdash; zoom in for a focused pack, zoom out for a wider area</li>
            <li>Select which tile source you want (you can download multiple sources for the same area)</li>
            <li>Tap download and wait for the tiles to cache</li>
          </ul>

          <h2>Managing Your Map Packs</h2>
          <p>Each download is saved as a named pack. You can see how much storage each one uses, rename them to match your detecting sites, and delete old ones you no longer need. Maps are stored locally on your device, so they survive app restarts and don&apos;t count against any cloud storage.</p>

          <h2>Storage Considerations</h2>
          <p>The estimated download size depends on the selected source, area, and quality. Check the estimate before downloading and use Wi-Fi for larger packs. You can delete packs from Offline Maps to free storage.</p>
      </BlogPostFrame>
    </>
  );
}
