import { notFound } from "next/navigation";
import BlogPostFrame from "@/components/BlogPostFrame";
import { articleJsonLd, blogMeta } from "@/lib/blog-meta";
import { FIELD_NOTES } from "@/lib/fieldNotes";
import { POSTS_BY_SLUG } from "@/lib/posts";
import { socialImage } from "@/lib/social";

type Props = { params: Promise<{ slug: string }> };
const base = "https://sweeptrack.pro";
const author = { "@type": "Organization", name: "Loriba", url: base };

export const dynamicParams = false;

export function generateStaticParams() {
  return FIELD_NOTES.map(({ slug }) => ({ slug }));
}

async function getNote({ params }: Props) {
  const { slug } = await params;
  const note = FIELD_NOTES.find((entry) => entry.slug === slug);
  if (!note) notFound();
  const en = base + "/blog/" + slug;
  const ro = "https://ro.sweeptrack.pro/blog/" + note.roSlug;
  return { note, languages: { en, ro, "x-default": en } };
}

export async function generateMetadata(props: Props) {
  const { note, languages } = await getNote(props);
  return blogMeta({ ...note, languages, author });
}

export default async function FieldNotePage(props: Props) {
  const { note, languages } = await getNote(props);
  const relatedGuides = note.related.map((slug) => {
    const post = POSTS_BY_SLUG.get(slug);
    if (!post) throw new Error("Missing related guide " + slug);
    return { href: "/blog/" + slug, title: post.title };
  });
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        ...articleJsonLd({ ...note, author, image: socialImage.url }),
        inLanguage: "en",
        isPartOf: { "@id": base + "/blog#blog" },
        articleSection: "Field notes",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: base },
          { "@type": "ListItem", position: 2, name: "Field notes", item: base + "/blog" },
          { "@type": "ListItem", position: 3, name: note.title, item: languages.en },
        ],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <BlogPostFrame
        title={note.title}
        category={note.category}
        publishedDate={note.publishedDate}
        readTime="2 min"
        relatedGuides={relatedGuides}
        romanianUrl={languages.ro}
      >
        {note.body}
      </BlogPostFrame>
    </>
  );
}
