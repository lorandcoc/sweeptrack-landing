import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { Dict } from "@/lib/getDictionary";
import { RADAR_SITE_URL } from "@/lib/playStore";
import GooglePlayButton from "./GooglePlayButton";

export default function RadarPromo({ dict, intro }: { dict: Dict; intro?: string }) {
  return (
    <section className="st-rule overflow-hidden bg-surface-variant" aria-labelledby="radar-app">
      <div className="max-w-6xl mx-auto px-6 grid items-center gap-8 md:grid-cols-[1fr_230px] lg:gap-16">
        <div className="max-w-2xl pt-14 md:py-16">
          <Image src="/radar/icon.png" width={60} height={60} alt="" className="rounded-2xl mb-5" />
          <h2 id="radar-app" className="font-display st-h2 text-balance">{dict["radar.launch"]}</h2>
          <p className="mt-5 text-lg text-muted leading-relaxed text-pretty">{intro ?? dict["radar.standalone"]}</p>
          <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-3">
            <GooglePlayButton app="radar" />
            <a href={RADAR_SITE_URL} className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-accent hover:underline underline-offset-4">
              {dict["radar.explore"]}<ArrowUpRight size={18} aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="h-[265px] md:h-[340px] self-end justify-self-center">
          <Image src="/radar/guide.webp" alt="" width={540} height={960} sizes="230px"
            className="phone-frame w-[205px] md:w-[230px] h-auto" />
        </div>
      </div>
    </section>
  );
}
