import { socialImage } from "@/lib/social";
import type { Metadata } from "next";

const BASE = "https://sweeptrack.pro";
const defaultAuthor = { "@type": "Person", name: "Lorand", url: "https://lorand.cc" };

/**
 * Generate full SEO metadata for a blog post.
 * Every post gets: canonical URL, Open Graph, Twitter Card.
 */
export function blogMeta({
  author = defaultAuthor,
  languages,
  slug,
  title,
  description,
  publishedDate = "2026-04-01",
  updatedDate,
}: {
  slug: string;
  title: string;
  description: string;
  publishedDate?: string;
  updatedDate?: string;
  author?: typeof defaultAuthor;
  languages?: Record<string, string>;
}): Metadata {
  const url = `${BASE}/blog/${slug}`;
  return {
    // Keep a descriptive headline intact when adding the brand would crowd it.
    title: title.length + " | SweepTrack Pro".length > 60 ? { absolute: title } : title,
    description,
    alternates: { canonical: url, languages },
    openGraph: {
      images: [socialImage],
      title,
      description,
      url,
      siteName: "SweepTrack Pro",
      type: "article",
      locale: "en_US",
      publishedTime: publishedDate,
      ...(updatedDate ? { modifiedTime: updatedDate } : {}),
      authors: [author.name],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

/**
 * Generate Article JSON-LD for a blog post.
 * Inject via <script type="application/ld+json"> in the page component.
 */
export function articleJsonLd({
  author = defaultAuthor,
  slug,
  title,
  description,
  image,
  publishedDate = "2026-04-01",
  updatedDate,
}: {
  slug: string;
  title: string;
  description: string;
  image?: string;
  author?: typeof defaultAuthor;
  publishedDate?: string;
  updatedDate?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: title,
    description,
    url: `${BASE}/blog/${slug}`,
    datePublished: publishedDate,
    dateModified: updatedDate ?? publishedDate,
    ...(image ? { image: image.startsWith("http") ? image : `${BASE}${image}` } : {}),
    author,
    publisher: {
      "@type": "Organization",
      name: "Loriba",
      url: BASE,
      logo: { "@type": "ImageObject", url: `${BASE}/icon-512.png`, width: 512, height: 512 },
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": `${BASE}/blog/${slug}` },
  };
}
