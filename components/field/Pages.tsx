import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, ClipboardCheck, FilePenLine, MapPinned, Radio, Route, SlidersHorizontal } from "lucide-react";
import { toolsPath, toolsTitle, toolAlternates, placePath, placeTitle, type FieldTool, tools } from "@/lib/fieldTools";
import GooglePlayButton from "@/components/GooglePlayButton";
import s from "./Workbench.module.css";

const origin = "https://sweeptrack.pro";
const brand = "SweepTrack Pro";
const intro = "Plan a session, try detector settings and log finds. Use these free worksheets in your browser and take a copy into the field.";
const icons = { permission: FilePenLine, checklist: ClipboardCheck, settings: SlidersHorizontal, targets: Radio, log: BookOpen, compare: Route };

function details(tool?: FieldTool) {
  const title = tool?.title ?? toolsTitle;
  const description = tool?.text ?? intro;
  const url = origin + toolsPath + (tool ? "/" + tool.slug : "");
  return { title, description, url };
}

export function toolMeta(tool?: FieldTool): Metadata {
  const { title, description, url } = details(tool);
  const image = origin + "/opengraph-image";
  return {
    title, description, alternates: { canonical: url, languages: toolAlternates(tool?.key) },
    openGraph: { title, description, url, type: "website", images: [image], siteName: brand, locale: "en_US" },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export function PageHeader({ tool }: { tool?: FieldTool }) {
  const { title, description, url } = details(tool);
  const icon = tool?.key;
  const Icon = icon ? icons[icon] : null;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": tool ? "WebPage" : "CollectionPage", name: title, description, url, inLanguage: "en",
        mainEntity: tool ? {
          "@type": "WebApplication", name: title, url, description, applicationCategory: "UtilitiesApplication",
          operatingSystem: "Any", browserRequirements: "JavaScript", isAccessibleForFree: true, inLanguage: "en",
        } : {
          "@type": "ItemList",
          itemListElement: tools.map((t, i) => ({ "@type": "ListItem", name: t.title, url: origin + toolsPath + "/" + t.slug, position: i + 1 })),
        },
      },
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: brand, item: origin },
        { "@type": "ListItem", position: 2, name: toolsTitle, item: origin + toolsPath },
        ...(tool ? [{ "@type": "ListItem", position: 3, name: title, item: url }] : []),
      ] },
    ],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g,"\\u003c") }} />
      <nav className={s.links} aria-label="Field resources">
        <Link href={tool ? toolsPath : "/blog"}>← {tool ? toolsTitle : "Field Notes"}</Link>
        {tool && <Link href={placePath}>{placeTitle}</Link>}
        <a className={s.ref} href={toolAlternates(tool?.key).ro} lang="ro" hrefLang="ro">În română</a>
      </nav>
      <h1 className="font-display">{title}</h1>
      <p className={s.lead}>{description}</p>
      {Icon && <p className={s.tag}><Icon size={20} />Free · No account needed</p>}
    </>
  );
}

export function Collection() {
  return (
    <>
      <Link href={placePath} className={s.venue}>
        <MapPinned size={33} />
        <div><h2>{placeTitle}</h2><p>Find a state rule, park contact or permit map before you pack.</p></div>
        <ArrowRight className={s.arrow} />
      </Link>
      <nav className={s.links + " my-5"} aria-label="Other location guides">
        <strong>More guides</strong>
        <Link className={s.ref} href="/blog/metal-detecting-laws-in-the-uk">United Kingdom</Link>
        <Link className={s.ref} href="/blog/metal-detecting-laws-in-germany">Germany</Link>
        <Link className={s.ref} href="/blog/metal-detecting-laws-in-australia">Australia</Link>
        <a className={s.ref} href="https://ro.sweeptrack.pro/pot-detecta-aici" lang="ro" hrefLang="ro">România ↗</a>
      </nav>
      <div className={s.collection}>
        {tools.map(t => {
          const Icon = icons[t.key];
          return <Link key={t.key} href={toolsPath + "/" + t.slug} className={s.item}>
            <div className={s.bar}><Icon size={26} /><ArrowRight size={19} /></div>
            <h2>{t.title}</h2><p>{t.text}</p>
          </Link>;
        })}
      </div>
    </>
  );
}

export function Continue({ tool }: { tool?: FieldTool }) {
  return (
    <aside className={s.after}>
      {tool && <p><Link className={s.ref} href={"/blog/" + tool.guide}>{tool.read} →</Link></p>}
      {tool?.key === "compare" && <p><Link className={s.ref} href="/videos/continue-session">See how to follow a previous GPS track on your next visit →</Link></p>}
      <div>
        <h2>Keep a record between visits</h2>
        <p className="mt-3">SweepTrack Pro is an Android field companion for GPS tracks and find photos. Start a session in the app to record your route.</p>
      </div>
      <div><GooglePlayButton /></div>
    </aside>
  );
}
