import { blogMeta, articleJsonLd } from "@/lib/blog-meta";
import BlogPostFrame from "@/components/BlogPostFrame";

const SLUG = "night-vision-mode";
const TITLE = "Night Vision Mode for Dawn and Dusk Detecting";
const DESCRIPTION = "Use the red-light night vision display to preserve your dark-adapted eyesight during early morning and late evening metal detecting sessions.";
const IMAGE = "/screenshots/night-vision.webp";
const PUBLISHED = "2026-03-21";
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
          { href: "/blog/how-to-track-metal-detecting-sessions-gps", title: "Track Your Sessions with GPS" },
          { href: "/blog/metal-detecting-for-beginners", title: "Metal Detecting for Beginners" },
        ]}
      >
          <p>Dawn and dusk are prime detecting hours: the ground is cool, parks are empty, and beach targets surface as tides pull back. The problem is that glancing at a bright white screen kills your night vision for minutes. Night Vision mode fixes that.</p>

          <h2>What It Does</h2>
          <p>When you turn on Night Vision, the app switches to pure red on true black. Text, buttons, the HUD stats, and the find colours all turn red, with the find types told apart by brightness, and no white or blue is left in them. The live map changes too: satellite imagery gives way to a red-on-black road map, and Old Map is hidden until you switch back. Photos, map overlays you imported, and the maps on other screens keep their own colours, so open those sparingly in the dark.</p>

          <h2>Why Red Light Matters</h2>
          <p>Your eyes use rod cells to see in the dark. Bright white or blue light bleaches the rhodopsin in those cells, and it takes 20&ndash;30 minutes to rebuild. Red light doesn&apos;t break down rhodopsin, so you can check your screen and immediately go back to scanning the ground without losing your dark adaptation. Pilots and astronomers have used red lighting for decades for exactly this reason.</p>

          <h2>When to Use It</h2>
          <ul>
            <li><strong>Pre-dawn beach sessions</strong>: get to the beach before sunrise, work the low tide line</li>
            <li><strong>Evening sessions</strong>: detecting after dinner when the light fades but you want to keep going</li>
            <li><strong>Camping trips</strong>: checking your session stats around the campfire without blinding yourself</li>
          </ul>

          <h2>How to Toggle It</h2>
          <p>Night Vision is part of Pro. Turn it on in Settings, or on the map from the Display tab in Layers. The switch is instant, and the app remembers it the next time you open it. Turning it on switches off the Light theme and High Contrast. Toggle it off when daylight returns and the app goes back to the default Dark look in your chosen colour theme.</p>
      </BlogPostFrame>
    </>
  );
}
