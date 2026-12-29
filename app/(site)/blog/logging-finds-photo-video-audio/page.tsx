import Link from "next/link";
import { blogMeta, articleJsonLd } from "@/lib/blog-meta";
import BlogPostFrame from "@/components/BlogPostFrame";

const SLUG = "logging-finds-photo-video-audio";
const TITLE = "Logging Finds with Photos, Videos, and Audio Notes";
const DESCRIPTION = "Log GPS locations, depths, photos, video and audio for metal detecting finds. Use Quick Drop to mark a find now and classify it later.";
const IMAGE = "/screenshots/find-detail.webp";
const PUBLISHED = "2026-03-03";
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
          { href: "/videos/unsorted-review", title: "Watch how to sort finds after a session" },
          { href: "/blog/metal-detecting-for-beginners", title: "Metal Detecting for Beginners" },
          { href: "/blog/understanding-session-statistics", title: "Understanding Your Session Statistics" },
        ]}
      >
          <p>A find without a record is just a thing in a bag. Six months later you won&apos;t remember what field it came from, how deep it was, or what signal it gave. Logging your finds as you go builds a complete detecting journal that makes your hobby more rewarding and your data more useful.</p>

          <h2>The 6 Find Types</h2>
          <p>When you log a find you pick one of six types. Each one gets its own color on the map, and finds are counted by type on the session share card and in Finds Intelligence (Pro):</p>
          <ul>
            <li><strong>Treasure</strong>: the catch-all for valuable or interesting finds you can&apos;t neatly slot elsewhere</li>
            <li><strong>Gold</strong>: gold rings, gold coins, anything precious</li>
            <li><strong>Coin</strong>: modern and historic coinage of any metal</li>
            <li><strong>Relic</strong>: buttons, buckles, military brass, tools, and other old iron/copper finds</li>
            <li><strong>Jewelry</strong>: rings, pendants, chains, and other wearables</li>
            <li><strong>Trash</strong>: pull tabs, foil, bottle caps. Worth logging to track site condition.</li>
          </ul>

          <h2>Quick Pin Drop</h2>
          <p>For the fastest log, tap Quick Drop, the bolt button on the map while you are recording. One tap saves a find at your current GPS position with a timestamp. You can fill in the details later, but the location is captured immediately. This is perfect mid-session when you don&apos;t want to stop swinging. The find is filed as Unsorted until you set its type, so the quick drop never breaks your rhythm. Long-press its marker or edit the find to classify it later.</p>
          <p>To log the details on the spot instead, tap Drop pin, the pin button under Quick Drop. It captures your position the moment you tap, then opens the logger so you can pick a type and fill in the rest. With no session running, a Log find button in the same place logs a find on its own and files it under Manual Finds.</p>

          <h2>Full Logging</h2>
          <p>
            If you have field notes on paper, try the <Link href="/tools/metal-detecting-logbook">free metal detecting logbook</Link>{" "}
            to match each bag to a photo and print a session sheet or save a CSV.
          </p>
          <p>In the logger, or later from the find&apos;s detail screen, add the details:</p>
          <ul>
            <li><strong>Name:</strong> what you think it is (e.g. &ldquo;George III halfpenny&rdquo;)</li>
            <li><strong>Depth:</strong> a slider from 0 to 40 cm, or 0 to 16 inches if you&apos;ve chosen Imperial units in Settings</li>
            <li><strong>Value:</strong> your best estimate or a known price</li>
            <li><strong>Weight:</strong> in grams, useful for jewelry and gold</li>
            <li><strong>VDI / Target ID:</strong> the number your detector showed, up to four characters</li>
            <li><strong>Signal strength:</strong> a slider from 0 to 10</li>
            <li><strong>Soil type:</strong> Sandy, Clay, Loam, Rocky, Chalk, Peat, or Gravel</li>
            <li><strong>Notes:</strong> free text for anything else, like detector settings or how the signal behaved</li>
          </ul>
          <p>The find also records the detector preset that was active when you logged it, and you can change that when you edit the find. On the free plan, a find keeps its type, name, notes, and one photo. Depth, value, weight, VDI, signal strength, and soil type, plus extra photos, video, and audio notes, are part of Pro.</p>

          <h2>Attaching Photo, Video, and Audio</h2>
          <p>With Pro, each find can hold up to five photos, one short video clip, and one audio note. A free find keeps a single photo:</p>
          <ul>
            <li><strong>Photo:</strong> snap the find in the hole, on a cloth, or after a clean. Photos are taken with the camera from inside the logger, and a long-press on a thumbnail removes one.</li>
            <li><strong>Video:</strong> capture a clip of up to 15 seconds showing the hole, the surroundings, or how the coin came out of the dirt. Play Video on the find detail screen opens it in your phone&apos;s video player.</li>
            <li><strong>Audio note:</strong> tap the microphone and describe the find out loud, for up to 60 seconds. It is faster than typing with muddy gloves, and if your detector plays through its speaker, the note can catch the target&apos;s tone too.</li>
          </ul>

          <h2>Edit Anything Later</h2>
          <p>Every field you can log stays editable. Wrong type? Change it. Forgot a note? Add it. Re-shot the photo after cleaning? Replace it. You can also move the find&apos;s location, by tapping the map or using your current GPS position, and change its time or detector. The find detail screen has a mini-map to show the exact recovery spot, plus video and audio playback and edit buttons.</p>

          <h2>Why Bother Logging Trash?</h2>
          <p>It might seem pointless, but logging trash tells you about a site. If one corner of a field has 30 pull tabs and zero treasure, that area was probably a picnic spot with modern litter. The opposite corner with fewer signals might be untouched historical ground. Trash data shapes your strategy.</p>
      </BlogPostFrame>
    </>
  );
}
