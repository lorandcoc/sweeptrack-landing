import { PLAY_SOURCE, PLAY_URL, playCampaignForPath } from "@/lib/playStore";
import { tools, toolsPath, toolsTitle } from "@/lib/fieldTools";
import { POSTS } from "@/lib/posts";
import { FIELD_NOTES } from "@/lib/fieldNotes";
import { NON_EN_LOCALES } from "@/lib/getDictionary";
import { GPS_GUIDE, localHref } from "@/lib/productPaths";
import { propsFor } from "@/lib/products/copy";

// Public metadata only. Traffic and Play reports are joined privately, off-site.
export const dynamic = "force-static";

export function GET() {
  const questions = new Set(FIELD_NOTES.map(note => note.slug));
  const pages = [
    ...POSTS.map(post => ({
      path: "/blog/" + post.slug,
      title: post.title,
      group: post.category === "location" ? "location" : questions.has(post.slug) ? "note" : "article",
    })),
    ...NON_EN_LOCALES.map(locale => ({
      path: localHref(locale, GPS_GUIDE),
      title: propsFor("gps", locale).copy.title,
      group: "article",
    })),
    ...tools.map(tool => ({
      path: toolsPath + "/" + tool.slug,
      title: tool.title,
      group: "tool",
    })),
    { path: "/blog", title: "Metal Detecting Field Notes and Guides", group: "index" },
    { path: toolsPath, title: toolsTitle, group: "index" },
  ].map(page => ({ ...page, campaign: playCampaignForPath(page.path) }));

  // The legacy campaign format is truncated to 80 characters. Fail the
  // build if future slugs collide instead of crediting the wrong page.
  if (new Set(pages.map(page => page.campaign)).size !== pages.length) {
    throw new Error("Duplicate Google Play campaign in content index");
  }

  return Response.json({
    source: PLAY_SOURCE,
    package: new URL(PLAY_URL).searchParams.get("id"),
    pages,
  }, { headers: { "X-Robots-Tag": "noindex" } });
}
