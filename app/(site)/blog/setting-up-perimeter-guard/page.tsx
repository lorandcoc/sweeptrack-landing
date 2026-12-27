import { blogMeta, articleJsonLd } from "@/lib/blog-meta";
import BlogPostFrame from "@/components/BlogPostFrame";

const SLUG = "setting-up-perimeter-guard";
const TITLE = "Setting Up Perimeter Guard: Stay Within Your Permitted Zone";
const DESCRIPTION = "Learn how to draw boundary zones on the map and get vibration alerts when you approach the edge of your permitted metal detecting area.";
const IMAGE = "/screenshots/perimeter-guard.webp";
const PUBLISHED = "2026-03-27";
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
          { href: "/blog/using-the-permission-vault", title: "Using the Permission Vault" },
          { href: "/blog/how-to-track-metal-detecting-sessions-gps", title: "Track Your Sessions with GPS" },
        ]}
      >
          <p>When a landowner gives you permission to detect on a specific field, you need to stay in that field. Walk too far and you&apos;re on someone else&apos;s land without permission. Perimeter Guard solves this by drawing a virtual fence on the map and buzzing your phone as you approach the edge.</p>

          <h2>Drawing a Boundary</h2>
          <p>Perimeter Guard is a Pro feature. On the map, open Layers, tap Guard, and choose Draw Perimeter. The map switches to boundary drawing mode:</p>
          <ul>
            <li>Tap on the map to place corner points around your permitted area</li>
            <li>Each tap adds a point and connects it to the previous one; tap a marker to remove it</li>
            <li>Use the undo button if you misplace a point</li>
            <li>From the third point on, the shape closes itself; tap the checkmark when you&apos;re done</li>
          </ul>
          <p>Zoom in on satellite view first so you can follow field boundaries, hedgerows, and fences accurately.</p>

          <h2>How the Alerts Work</h2>
          <p>Once the guard is armed, it checks your GPS position up to every two seconds while you record a session, and steps you through four stages as you approach the boundary:</p>
          <ul>
            <li><strong>Approaching boundary:</strong> within 15 m (about 50 ft) of the edge and still inside, a short buzz</li>
            <li><strong>Near boundary:</strong> within 8 m (about 26 ft), a longer buzz tells you to ease up</li>
            <li><strong>At boundary edge:</strong> within 3 m (about 10 ft), right on the line, a double pulse</li>
            <li><strong>Outside perimeter:</strong> you&apos;ve crossed it, and long pulses with an alarm tone repeat until you step back in, along with a notification: &ldquo;Perimeter alert! You are outside your permitted area. Head back.&rdquo;</li>
          </ul>
          <p>When your GPS fix is too rough to tell which side of the line you are on, the guard waits for a second reading before it sounds the alarm. You don&apos;t need to stare at the screen. The haptic and audio pattern tells you everything. Just swing your detector and let your phone do the watching. The guard only watches while a session is recording, so start one before you begin.</p>

          <h2>Linking to the Permission Vault</h2>
          <p>If you&apos;ve already saved a permission entry in the Permission Vault for this site, draw the boundary once in that entry, on its full-screen map. Next time you visit the same site, open Guard and choose Select Permission: the entries with a boundary are listed, and tapping one arms the guard on its shape. Add New Permission takes you to the vault to create an entry. You can also arm the guard from a closed shape in Measure, or from a perimeter saved in the Measurements library.</p>

          <h2>Clearing or Editing Boundaries</h2>
          <p>While the guard is armed, a shield button sits on the map, with a Center on guard button below it that brings the boundary into view. Tap the shield to reopen the options: draw a new perimeter, switch to another permission&apos;s boundary, or tap Clear Existing Boundary to switch the guard off. Clearing takes the shape off the map; a boundary stored in a vault entry or the Measurements library stays there for next time. If your permission area changes, just redraw it.</p>
      </BlogPostFrame>
    </>
  );
}
