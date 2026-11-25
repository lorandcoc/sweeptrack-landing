import Link from "next/link";

// Server-rendered hub -> spoke internal links. Sends homepage authority into
// the central cluster posts with descriptive, keyword-bearing anchors, and
// gives crawlers in-content paths to the guides. English-only, like /blog.
const guides = [
  { href: "/blog/metal-detecting-for-beginners", title: "Metal Detecting for Beginners" },
  { href: "/blog/how-to-track-metal-detecting-sessions-gps", title: "How to Track Detecting Sessions with GPS" },
  { href: "/blog/how-to-use-old-maps-for-metal-detecting", title: "Use Old Maps to Find Better Spots" },
  { href: "/blog/where-to-metal-detect-near-me", title: "Where to Metal Detect Near Me" },
  { href: "/blog/best-metal-detectors-under-500", title: "Best Metal Detectors Under $500" },
  { href: "/blog/metal-detecting-permission-letter-template", title: "Permission Letter Template" },
];

export default function GuidesTeaser() {
  return (
    <section id="guides" className="st-rule py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-10 md:gap-16">
        <div>
          <h2 className="accent-rule font-display st-h2">Metal detecting guides</h2>
          <p className="mt-5 text-muted leading-relaxed max-w-sm">
            Articles on finding sites, asking for permission, and using the app.
          </p>
          <p className="mt-6">
            <Link
              href="/blog"
              className="press inline-flex items-center gap-2 rounded-lg border border-outline px-5 py-2.5 text-sm font-semibold text-foreground hover:border-foreground"
            >
              All guides
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </p>
        </div>
        <ul className="grid border-t border-hairline sm:grid-cols-2 sm:gap-x-10">
          {guides.map((g) => (
            <li key={g.href} className="border-b border-hairline">
              <Link
                href={g.href}
                className="group flex h-full items-center justify-between gap-4 py-3.5 text-foreground/90 hover:text-foreground"
              >
                <span>{g.title}</span>
                <span className="text-muted transition-all group-hover:translate-x-1 group-hover:text-accent" aria-hidden="true">&rarr;</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
