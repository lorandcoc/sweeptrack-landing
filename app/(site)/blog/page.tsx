import { ResourceLinks } from "@/components/field/NextStep";
import GuidesIndex from "./GuidesIndex";
import FieldNotesList from "./FieldNotesList";
import { socialImage } from "@/lib/social";
import { POSTS } from "@/lib/posts";

const BASE = "https://sweeptrack.pro";

const title = "Metal Detecting Field Notes and Guides";
const description = "Practical answers for detectorists on settings, permissions and gold signals, plus GPS tracking and finds logging with the SweepTrack Pro field companion.";
export const metadata = {
  title,
  description,
  alternates: { canonical: "/blog", types: { "application/rss+xml": BASE + "/blog/feed.xml" } },
  openGraph: { title, description, url: BASE + "/blog", images: [socialImage], type: "website", locale: "en_US" },
  twitter: { card: "summary_large_image", title, description, images: [socialImage.url] },
};

// CollectionPage + Blog + ItemList for the guides hub. Built from the canonical
// POSTS list (titles match each post's real <title>), and rendered from this
// server page — NOT app/blog/layout.tsx, which also wraps every individual post
// and would otherwise leak this list schema onto each article page.
const blogLd = {
  "@context": "https://schema.org",
  "@type": ["CollectionPage", "Blog"],
  "@id": `${BASE}/blog#blog`,
  url: `${BASE}/blog`,
  name: title,
  description,
  inLanguage: "en",
  publisher: { "@type": "Organization", name: "Loriba", url: BASE },
  mainEntity: {
    "@type": "ItemList",
    numberOfItems: POSTS.length,
    itemListElement: POSTS.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `${BASE}/blog/${p.slug}`,
      name: p.title,
    })),
  },
};

export default function BlogIndexPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogLd) }}
      />
      <GuidesIndex fieldNotes={<><ResourceLinks /><FieldNotesList /></>} />
    </>
  );
}
