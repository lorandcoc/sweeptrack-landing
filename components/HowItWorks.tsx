import ScreenZoom from "./ScreenZoom";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import { localHref } from "@/lib/productPaths";
import { fieldFeatures, fieldIds } from "@/lib/fieldFeatures";
import { getDictionary, type LocaleCode } from "@/lib/getDictionary";
import bench from "@/public/field/workbench.webp";
import tracking from "@/public/screenshots/tracking.webp";
import GooglePlayButton from "./GooglePlayButton";

export default function HowItWorks({
  locale = "en",
  overview = false,
}: { locale?: LocaleCode; overview?: boolean }) {
  const dict = getDictionary(locale);
  const Heading = overview ? "h1" : "h2";
  const FeatureHeading = overview ? "h2" : "h3";
  return (
    <section id="visits" className="field-width visit-guide">
      <div>
        <p className="field-kicker">{dict["hero.cta_secondary"]}</p>
        <Heading className="font-display st-h2 mt-4">
          {overview ? dict["product.overview"] : dict["visits.title"]}
        </Heading>
        <ul className="rows mt-6 border-y border-hairline">
          {fieldIds.map((id) => (
            <li key={id}>
              <Link className="group flex items-center gap-4 py-4" href={localHref(locale, fieldFeatures[id].page + "#" + id)} hrefLang={locale}>
                <div className="flex-1">
                  <FeatureHeading className="text-[17px] font-semibold group-hover:text-accent">
                    {dict["visits." + id]}
                  </FeatureHeading>
                  <p className="mt-1 text-[15px] leading-relaxed text-muted [text-wrap:pretty]">{dict["visits." + id + ".body"]}</p>
                </div>
                <ChevronRight size={19} className="shrink-0 text-accent" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-4">
          {overview && <GooglePlayButton />}
          <Link className="inline-flex items-center gap-2 font-semibold text-accent hover:underline underline-offset-4"
            href={overview ? "#features" : localHref(locale, "/features")}>
            {dict[overview ? "product.browse" : "outcomes.more_link"]}<ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </div>
      <div className="workbench">
        <Image src={bench} alt="" fill sizes="(max-width: 760px) 90vw, 600px" preload={overview} className="object-cover" />
        <div className="field-phone">
          <div className="field-screen">
            <ScreenZoom src={tracking.src} width={tracking.width} height={tracking.height} alt={dict["screenshots.alt_livemap"]}
              sizes="(max-width: 760px) 36vw, 250px" preload={overview} />
          </div>
        </div>
      </div>
    </section>
  );
}
