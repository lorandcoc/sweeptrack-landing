"use client";

import Image from "next/image";
import Link from "next/link";
import continued from "@/public/demos/continue-session.webp";
import returning from "@/public/demos/return-here.webp";
import historyShot from "@/public/demos/field-history.webp";
import review from "@/public/demos/unsorted-review.webp";
import { useRef, type MouseEvent } from "react";
import { Play, X } from "lucide-react";
import { useI18n, LOCALES } from "@/lib/i18n";
import { fieldFeatures, type FieldFeature } from "@/lib/fieldFeatures";

const posters = {
  "continue-session": continued,
  "return-here": returning,
  "field-history": historyShot,
  "unsorted-review": review,
};

// The link also works without JavaScript. Attach the MP4 only on a deliberate
// tap, and detach it on close so audio and network activity stop immediately.
function watch(event: MouseEvent<HTMLAnchorElement>) {
  const id = event.currentTarget.getAttribute("aria-controls");
  const modal = id && document.getElementById(id);
  if (!(modal instanceof HTMLDialogElement) || !modal.showModal) return;
  const video = modal.querySelector("video");
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || !video) return;
  event.preventDefault();
  modal.showModal();
  video.src = event.currentTarget.href;
  for (const track of video.querySelectorAll("track")) {
    track.track.mode = track.default ? "showing" : "disabled";
  }
  // Some devices require a second tap on the native controls.
  video.play().catch(() => {});
}

function Label({ id }: { id: FieldFeature }) {
  const { t } = useI18n();
  const { duration } = fieldFeatures[id];
  return (
    <>
      <Play className="shrink-0 text-accent" size={16} fill="currentColor" aria-hidden="true" />
      <span>{t("product.watch").replace("{name}", t(`visits.${id}`))}</span>
      <span className="readout text-xs text-muted">{duration}</span>
    </>
  );
}

// On a narrow screen the full screenshot follows the text. Offer playback
// near the heading too, with both links controlling the same dialog.
export function MobileDemoLink({ id }: { id: FieldFeature }) {
  return (
    <a className="press inline-flex max-w-full min-h-11 text-center items-center gap-2 rounded-lg border border-outline px-3 py-1.5 text-sm font-semibold text-foreground md:hidden"
      href={"/demos/" + id + ".mp4"} aria-haspopup="dialog" aria-controls={"watch-" + id} onClick={watch}>
      <Label id={id} />
    </a>
  );
}

export default function FieldDemo({ id, priority = false }: { id: FieldFeature; priority?: boolean }) {
  const { t, locale } = useI18n();
  const name = t(`visits.${id}`);
  const alt = t(`product.alt.${id}`);
  const dialog = useRef<HTMLDialogElement>(null);
  const player = useRef<HTMLVideoElement>(null);
  const path = "/demos/" + id;

  function stop() {
    const video = player.current;
    if (!video) return;
    video.pause();
    video.removeAttribute("src");
    video.load();
  }

  return (
    <div className="flex flex-col items-center">
      <a href={path + ".mp4"} onClick={watch} aria-haspopup="dialog" aria-controls={"watch-" + id}
        className="group w-[230px] sm:w-[260px] md:w-full max-w-[278px] rounded-[20px] focus-visible:outline-offset-4">
        <div className="phone-frame">
          <Image src={posters[id]} alt={alt}
            className="block h-auto w-full" sizes="(max-width: 640px) 230px, 278px" priority={priority} />
        </div>
        <span className="press mt-3 flex px-2 py-1 text-center min-h-11 items-center justify-center gap-2 rounded-lg border border-outline text-sm font-semibold group-hover:border-accent">
          <Label id={id} />
        </span>
      </a>
      {locale === "en" && (
        <Link href={"/videos/" + id} className="mt-3 text-sm text-accent underline underline-offset-4">
          {name} video and transcript
        </Link>
      )}
      <dialog id={"watch-" + id} ref={dialog} onClose={stop} aria-label={name}
        onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }}
        className="m-auto w-[min(94vw,46dvh,26rem)] max-h-[98dvh] rounded-[10px] border border-hairline bg-surface text-foreground backdrop:bg-black/85">
        <div className="flex items-center justify-between pl-4 text-sm font-semibold">
          {name}
          <button type="button" className="grid size-11 shrink-0 place-items-center" aria-label={t("product.close")} onClick={() => dialog.current?.close()}>
            <X size={20} aria-hidden="true" />
          </button>
        </div>
        <video ref={player} controls playsInline preload="none" aria-label={name}
          className="aspect-[9/16] w-full bg-black">
          {LOCALES.filter(({ code }) => code === locale || code === "en").map(({ code, label }) => (
            <track key={code} kind="captions" src={path + "." + code + ".vtt"} srcLang={code} label={label} default={code === locale} />
          ))}
        </video>
        <p className="px-3 py-2 text-center text-xs text-muted">{t("product.disclosure")}</p>
      </dialog>
    </div>
  );
}
