import { readFile } from "node:fs/promises";
import path from "node:path";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { fieldIds, type FieldFeature } from "@/lib/fieldFeatures";
import { fieldVideo } from "@/lib/fieldVideos";
import { getDictionary, LOCALES } from "@/lib/getDictionary";
import { I18nProvider } from "@/lib/i18n";

type Props = { params: Promise<{ id: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return fieldIds.map((id) => ({ id }));
}

async function clip({ params }: Props) {
  const { id } = await params;
  const feature = fieldIds.find((entry) => entry === id);
  if (!feature) notFound();
  return fieldVideo(feature);
}

// Use the same words as the player. These local WebVTT files contain plain text cues.
async function transcriptFor(id: FieldFeature) {
  const vtt = await readFile(path.join(process.cwd(), "public", "demos", id + ".en.vtt"), "utf8");
  return vtt.trim().split(/\r?\n\r?\n/).slice(1).map((cue) => {
    const lines = cue.split(/\r?\n/);
    return lines.slice(lines.findIndex((line) => line.includes("-->")) + 1).join(" ");
  }).join(" ");
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { title, description, url, thumbnail, content } = await clip(props);
  const card = { title, description, images: [thumbnail] };
  return {
    title, description, alternates: { canonical: url },
    openGraph: {
      ...card, url, siteName: "SweepTrack Pro", type: "video.other",
      videos: [{ url: content, type: "video/mp4" }],
    },
    twitter: { ...card, card: "summary_large_image" },
  };
}

export default async function VideoPage(props: Props) {
  const video = await clip(props);
  const dict = getDictionary("en");
  const transcript = await transcriptFor(video.id);
  const schema = {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    "@id": video.url + "#video",
    name: video.title,
    description: video.description,
    url: video.url,
    mainEntityOfPage: video.url,
    thumbnailUrl: video.thumbnail,
    contentUrl: video.content,
    uploadDate: video.uploaded,
    duration: "PT" + video.seconds + "S",
    inLanguage: "en",
    isAccessibleForFree: true,
    about: { "@id": "https://sweeptrack.pro/#app" },
    publisher: { "@id": "https://sweeptrack.pro/#org", "@type": "Organization", name: "Loriba" },
    transcript,
  };

  return (
    <I18nProvider initialLocale="en" initialDict={dict}>
      <script type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <Header />
      <main className="mx-auto w-full max-w-5xl px-6 pt-8 pb-20 md:pt-12">
        <article className="grid gap-7 md:grid-cols-[minmax(230px,36%)_1fr] md:gap-x-16 md:gap-y-6">
          <header className="md:col-start-2 md:self-end">
            <p className="st-label mb-4">{dict["visits." + video.id]} · {video.duration}</p>
            <h1 className="accent-rule font-display text-3xl leading-tight text-balance lg:text-5xl">{video.title}</h1>
          </header>
          <figure className="md:row-start-1 md:row-span-2 md:self-center">
            <video controls playsInline preload="none" width="360" height="640"
              aria-label={video.title} poster={"/demos/" + video.id + ".webp"}
              src={"/demos/" + video.id + ".mp4"}
              className="mx-auto aspect-[9/16] h-auto w-full max-w-[min(100%,36svh)] rounded-[10px] bg-black md:max-w-[min(100%,41svh)]">
              {LOCALES.map((code) => (
                <track key={code} kind="captions" src={"/demos/" + video.id + "." + code + ".vtt"}
                  srcLang={code} label={new Intl.DisplayNames(["en"], { type: "language" }).of(code)} default={code === "en"} />
              ))}
              <a href={"/demos/" + video.id + ".mp4"}>Open the video</a>
            </video>
            <figcaption className="mt-3 text-center text-xs text-muted">{dict["product.disclosure"]}</figcaption>
          </figure>
          <div className="post-body md:col-start-2">
            <p>{video.description}</p>
            <ol>{video.steps.map((step) => <li key={step}>{step}</li>)}</ol>
            <p className="text-base text-muted">{video.note}</p>
            <p><Link href={video.product}>{video.more}</Link></p>
          </div>
        </article>
        <section className="mt-12 border-t border-hairline pt-6">
          <h2 className="font-display text-2xl">Video transcript</h2>
          <p className="mt-4 max-w-3xl leading-relaxed text-muted">{transcript}</p>
        </section>
        <nav className="mt-12" aria-label="More SweepTrack videos">
          <h2 className="font-display text-2xl">More field videos</h2>
          <ul className="rows mt-4 border-y border-hairline">
            {fieldIds.filter((id) => id !== video.id).map((id) => (
              <li key={id}><Link href={"/videos/" + id} className="flex items-center justify-between gap-5 py-4 hover:text-accent">
                {fieldVideo(id).title}<span className="readout text-sm">{fieldVideo(id).duration}</span>
              </Link></li>
            ))}
          </ul>
        </nav>
      </main>
      <Footer />
    </I18nProvider>
  );
}
