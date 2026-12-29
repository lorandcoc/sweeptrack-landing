import { blogMeta, articleJsonLd } from "@/lib/blog-meta";
import BlogPostFrame from "@/components/BlogPostFrame";

const SLUG = "downloading-offline-maps";
const TITLE = "Downloading Offline Maps for Metal Detecting Without Cell Service";
const DESCRIPTION = "Download USGS Imagery and USGS Topo maps for offline metal detecting in the United States. Choose an area and save a map pack to your phone with Pro.";
const IMAGE = "/screenshots/offline-maps.webp";
const PUBLISHED = "2026-02-16";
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
          { href: "/blog/choosing-a-metal-detecting-app", title: "Test GPS and find logging without cell service" },
          { href: "/blog/how-to-use-old-maps-for-metal-detecting", title: "How to Use Old Maps for Metal Detecting" },
          { href: "/blog/how-to-track-metal-detecting-sessions-gps", title: "Track Your Sessions with GPS" },
        ]}
      >
          <p>Some of the best detecting spots are in places where your phone gets zero signal. Old farmland, remote beaches, woodland: no bars, no data, no map loading. Offline maps solve this by downloading the tiles you need while you still have Wi-Fi.</p>

          <h2>USGS Maps for Offline Use</h2>
          <p>Pro offers two sources for new offline downloads in the United States. Download your map while you have an internet connection, then use it on the detecting trip.</p>
          <ul>
            <li><strong>USGS Imagery</strong> provides aerial imagery for viewing field shapes and the surrounding terrain.</li>
            <li><strong>USGS Topo</strong> provides the current USGS topographic basemap.</li>
          </ul>
          <p>The available sources depend on the area you select. The app shows which sources you can download for that location. The other map sources are listed too, but their terms don&apos;t allow downloads, so new packs can&apos;t be made from them; packs from them already on your phone still work. Old Map can&apos;t be downloaded either, because it loads its maps from the internet.</p>

          <h2>How to Download a Map Pack</h2>
          <ul>
            <li>Open the Offline Maps screen from the More tab</li>
            <li>Pan and zoom the map to the area you want to detect</li>
            <li>The download radius adjusts automatically based on your zoom level: zoom in for a focused pack, zoom out for a wider area</li>
            <li>Select which tile source you want and its detail level, Standard or High (you can download both sources for the same area)</li>
            <li>Tap Download this area and keep the app open until the tiles have finished downloading</li>
          </ul>
          <p>If the app is closed, the download stops. It carries on the next time you open the app on Wi-Fi, or when you tap Resume.</p>

          <h2>Managing Your Map Packs</h2>
          <p>Each download is saved as a named pack. You can see how much storage each one uses, rename them to match your detecting sites, and delete old ones you no longer need. Maps are stored locally on your device, so they survive app restarts and don&apos;t count against any cloud storage.</p>
          <p>To use your packs in the field, tap Layers on the map and turn on Offline Tiles. Downloaded areas then show on the map wherever they are, with or without a connection. Where packs from both sources cover the same ground, the map shows one of them there.</p>

          <h2>Storage Considerations</h2>
          <p>The estimated download size depends on the selected source, area, and quality. Check the estimate before downloading and use Wi-Fi for larger packs. On mobile data or a hotspot, the app asks before it starts and tells you the size. You can delete packs from Offline Maps to free storage.</p>
      </BlogPostFrame>
    </>
  );
}
