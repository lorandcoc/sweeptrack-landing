import Link from "next/link";
import { getDictionary, type LocaleCode } from "@/lib/getDictionary";
import { GPS_GUIDE, localHref } from "@/lib/productPaths";
import { FIELD_NOTES } from "@/lib/fieldNotes";
import { propsFor } from "@/lib/products/copy";

export default function GuidesTeaser({ locale }: { locale: LocaleCode }) {
  const d = getDictionary(locale);
  const guides = [
    { href: "/blog/metal-detecting-for-beginners", title: d["product.guideBeginners"] },
    { href: GPS_GUIDE, title: propsFor("gps", locale).copy.title },
    { href: "/blog/how-to-use-old-maps-for-metal-detecting", title: d["product.guideOld"] },
    { href: "/blog/where-to-metal-detect-near-me", title: d["product.guideWhere"] },
    locale === "en"
      ? { href: "/blog/choosing-a-metal-detecting-app", title: "How to Choose a Field Companion App for Metal Detecting" }
      : { href: "/blog/best-metal-detectors-under-500", title: d["product.guideBest"] },
    { href: "/blog/metal-detecting-permission-letter-template", title: d["product.guideLetter"] },
  ];
  if (locale === "en") {
    guides.unshift({ href: "/how-a-metal-detector-works", title: "How a metal detector works in 3D" });
    guides.unshift(
      { href: "/blog/metal-detecting-laws-in-the-us", title: "Where to Metal Detect by US State" },
      { href: "/tools", title: "Free Metal Detecting Tools" },
    );
    for (const note of FIELD_NOTES.filter(({ slug }) => ["metal-detector-target-id-numbers", "how-to-grid-a-field-metal-detecting"].includes(slug))) {
      guides.push({ href: "/blog/" + note.slug, title: note.title });
    }
  }
  return (
    <section id="guides" className="st-rule py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-10 md:gap-16">
        <div>
          <h2 className="accent-rule font-display st-h2">{d["product.guideTitle"]}</h2>
          <p className="mt-5 text-muted leading-relaxed max-w-sm">
            {d["product.guideAbout"]}
          </p>
          <p className="mt-6">
            <Link
              href="/blog"
              className="press inline-flex items-center gap-2 rounded-lg border border-outline px-5 py-2.5 text-sm font-semibold text-foreground hover:border-foreground"
            >
              {d["product.guideAll"]}{locale !== "en" && " (EN)"}
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </p>
        </div>
        <ul className="grid border-t border-hairline sm:grid-cols-2 sm:gap-x-10">
          {guides.map((g) => (
            <li key={g.href} className="border-b border-hairline">
              <Link
                href={localHref(locale, g.href)}
                className="group flex h-full items-center justify-between gap-4 py-3.5 text-foreground/90 hover:text-foreground"
              >
                <span>{g.title}{locale !== "en" && g.href !== GPS_GUIDE && " (EN)"}</span>
                <span className="text-muted transition-all group-hover:translate-x-1 group-hover:text-accent" aria-hidden="true">&rarr;</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
