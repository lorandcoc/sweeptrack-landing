"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NextStep } from "@/components/field/NextStep";
import { localHref } from "@/lib/productPaths";
import { useI18n } from "@/lib/i18n";
import GooglePlayButton from "./GooglePlayButton";

type RelatedGuide = { href: string; title: string };

type BlogCategory = "tutorials" | "guides" | "tips" | "location" | "beach" | "beginners" | "gear";

/*
 * Frame for every blog post, in the same editorial style as the rest of the
 * site. Posts pass plain semantic HTML (p, h2, ul/ol, li, strong, em, links);
 * the .post-body rules in globals.css style it. The only classes a post needs
 * are .post-note (a small aside, e.g. a disclaimer) and .post-letter (a
 * fill-in template).
 */
export default function BlogPostFrame({
  title,
  category,
  readTime,
  publishedDate,
  updatedDate,
  relatedGuides,
  romanianUrl,
  children,
}: {
  title: string;
  category: BlogCategory;
  readTime: string;
  publishedDate: string;
  /** Shown as "Updated <date>" in place of the publish date after a substantial rewrite. */
  updatedDate?: string;
  relatedGuides?: RelatedGuide[];
  romanianUrl?: string;
  children: React.ReactNode;
}) {
  const slug = usePathname()?.split("/").pop() ?? "";
  const { t, locale } = useI18n();
  // Format the publish date using whatever locale the chrome is rendering in.
  const shownDate = updatedDate ?? publishedDate;
  const formattedDate = new Date(shownDate).toLocaleDateString(locale, {
    timeZone: "UTC",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <main className="px-6 pt-10 pb-24 md:pt-16">
      <article className="mx-auto max-w-[42rem]">
        <header>
          <Link href="/blog" className="text-sm text-muted hover:text-foreground transition-colors">
            &larr; {t("blog.back_to_guides")}{locale !== "en" && " (EN)"}
          </Link>
          {romanianUrl && (
            <a href={romanianUrl} hrefLang="ro" lang="ro" className="ml-5 text-sm text-accent underline underline-offset-4">
              În română
            </a>
          )}
          <h1 className="mt-8 font-display text-[2rem] leading-[1.1] sm:text-[2.6rem] [text-wrap:balance]">{title}</h1>
          <p className="mt-5 text-sm text-muted">
            {t(`blog.cat_${category}`)}
            <span className="mx-2" aria-hidden="true">·</span>
            {updatedDate && <>{t("blog.updated")} </>}
            <time dateTime={shownDate}>{formattedDate}</time>
            <span className="mx-2" aria-hidden="true">·</span>
            {readTime} {t("blog.read_suffix")}
          </p>
        </header>

        <div className="post-body mt-10">{children}</div>
        <NextStep slug={slug} />

        <aside className="mt-16 border-t border-hairline pt-8">
          <p className="text-lg leading-relaxed text-muted">
            <strong className="font-semibold text-foreground">SweepTrack Pro</strong> {t("blog.cta_card_text")}{" "}
            <Link
              href={localHref(locale, "/")}
              className="text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent transition-colors"
            >
              {t("blog.cta_card_link")}
            </Link>
          </p>
          <div className="mt-6">
            <GooglePlayButton />
          </div>
        </aside>

        {relatedGuides && relatedGuides.length > 0 && (
          <nav aria-labelledby="related-guides" className="mt-16">
            <h2 id="related-guides" className="font-display text-xl">
              {t("blog.related_guides")}
            </h2>
            <ul className="mt-4 border-t border-hairline">
              {relatedGuides.map((g) => (
                <li key={g.href} className="border-b border-hairline">
                  <Link
                    href={g.href}
                    className="group flex items-baseline justify-between gap-6 py-4 text-foreground/90 hover:text-foreground transition-colors"
                  >
                    <span className="underline decoration-transparent underline-offset-4 group-hover:decoration-white/40 transition-colors">
                      {g.title}{locale !== "en" && " (EN)"}
                    </span>
                    <span className="text-muted" aria-hidden="true">
                      &rarr;
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </article>
    </main>
  );
}
