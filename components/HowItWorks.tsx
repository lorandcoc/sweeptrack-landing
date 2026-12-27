import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { fieldFeatures, fieldIds } from "@/lib/fieldFeatures";
import { getDictionary, type LocaleCode } from "@/lib/getDictionary";
import summary from "@/public/demos/visit-summary.webp";
import GooglePlayButton from "./GooglePlayButton";

export default function HowItWorks({
  locale = "en",
  overview = false,
}: { locale?: LocaleCode; overview?: boolean }) {
  const dict = getDictionary(locale);
  const Heading = overview ? "h1" : "h2";
  const FeatureHeading = overview ? "h2" : "h3";
  return (
    <section id="visits" className={overview ? "pt-10 pb-16 md:pt-16" : "st-rule py-16 md:py-20"}>
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 md:grid-cols-[minmax(0,1fr)_250px] lg:grid-cols-[minmax(0,1fr)_290px] lg:gap-24">
        <div>
          <Heading className="accent-rule font-display st-h2">
            {overview ? "Metal detecting tools for your next visit" : dict["visits.title"]}
          </Heading>
          <ul className="rows mt-6 border-y border-hairline">
            {fieldIds.map((id) => (
              <li key={id}>
                <a className="group flex items-center gap-4 py-4" href={fieldFeatures[id].page + "#" + id} hrefLang="en">
                  <div className="flex-1">
                    <FeatureHeading className="text-lg font-semibold group-hover:underline underline-offset-4">
                      {dict["visits." + id]}
                      {locale !== "en" && <span className="ml-2 text-xs font-normal text-muted" lang="en">(EN)</span>}
                    </FeatureHeading>
                    <p className="mt-1 leading-relaxed text-muted [text-wrap:pretty]">{dict["visits." + id + ".body"]}</p>
                  </div>
                  <ArrowRight size={20} className="shrink-0 text-muted group-hover:text-accent" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
          {overview && (
            <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-4">
              <GooglePlayButton />
              <a className="underline underline-offset-4" href="#features">Browse all tools</a>
            </div>
          )}
        </div>
        <div className="phone-frame mx-auto w-[238px] md:w-full">
          <Image src={summary} alt={dict["visits.summary"]} placeholder="blur" priority={overview}
            className="block h-auto w-full" sizes="(max-width: 768px) 238px, 290px" />
        </div>
      </div>
    </section>
  );
}
