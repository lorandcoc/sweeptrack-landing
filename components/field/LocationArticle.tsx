import type { ReactNode } from "react";
import Link from "next/link";
import BlogPostFrame from "@/components/BlogPostFrame";
import { articleJsonLd, blogMeta } from "@/lib/blog-meta";
import { POSTS_BY_SLUG } from "@/lib/posts";
import { placePath, toolPath } from "@/lib/fieldTools";

const places = [
  ["United States", placePath], ["United Kingdom", "/blog/metal-detecting-laws-in-the-uk"],
  ["Germany", "/blog/metal-detecting-laws-in-germany"], ["Australia", "/blog/metal-detecting-laws-in-australia"],
];

export function locationArticle(slug: string, description: string, readTime: string) {
  const post = POSTS_BY_SLUG.get(slug)!;
  const details = {
    ...post, description,
    author: { "@type": "Organization", name: "Loriba", url: "https://sweeptrack.pro" },
  };
  const schema = {
    ...articleJsonLd({ ...details, image: "/screenshots/permission-vault.webp" }),
    inLanguage: "en", isPartOf: { "@id": "https://sweeptrack.pro/blog#blog" },
  };
  function Article({ children }: { children: ReactNode }) {
    return (
      <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g,"\\u003c") }} />
        <BlogPostFrame title={post.title} category="location" readTime={readTime}
          publishedDate={post.publishedDate} updatedDate={post.updatedDate}
          relatedGuides={[
            { href: "/blog/where-to-metal-detect-near-me", title: "Where to metal detect near me" },
            { href: "/blog/metal-detecting-in-public-parks", title: "How to check a public park" },
            { href: "/blog/using-the-permission-vault", title: "Keep permissions with a field map" },
          ]}>
          {children}
          <aside className="space-y-3 rounded-xl border border-hairline bg-surface p-5 text-base">
            <h3>Plan your outing</h3>
            <p><Link href={toolPath("permission")}>Draft a permission letter</Link> or <Link href={toolPath("checklist")}>download a field checklist</Link>. Add the manager’s conditions before printing it.</p>
            <nav aria-label="More location guides" className="flex flex-wrap gap-x-5 gap-y-2">
              {places.filter(([, path]) => path !== "/blog/" + slug).map(([name, path]) => <Link key={name} href={path}>{name}</Link>)}
              <a href="https://ro.sweeptrack.pro/pot-detecta-aici" lang="ro" hrefLang="ro">România</a>
            </nav>
          </aside>
          <p className="post-note">Guidance checked on December 29, 2026. This independent guide cannot grant permission or replace legal advice. Check current rules and site notices with the responsible authority before travel.</p>
        </BlogPostFrame>
      </>
    );
  }
  return { metadata: blogMeta(details), Article };
}
