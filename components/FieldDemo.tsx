"use client";

import Image from "next/image";
import { useRef, type MouseEvent } from "react";
import { Play, X } from "lucide-react";
import { fieldFeatures, type FieldFeature } from "@/lib/fieldFeatures";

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
  // Some devices require a second tap on the native controls.
  video.play().catch(() => {});
}

function Label({ id }: { id: FieldFeature }) {
  const { name, duration } = fieldFeatures[id];
  return (
    <>
      <Play className="text-accent" size={16} fill="currentColor" aria-hidden="true" />
      Watch {name}
      <span className="readout text-xs text-muted">{duration}</span>
    </>
  );
}

// On a narrow screen the full screenshot follows the text. Offer playback
// near the heading too, with both links controlling the same dialog.
export function MobileDemoLink({ id }: { id: FieldFeature }) {
  return (
    <a className="press inline-flex min-h-11 items-center gap-2 rounded-lg border border-outline px-3 text-sm font-semibold text-foreground md:hidden"
      href={"/demos/" + id + ".mp4"} aria-haspopup="dialog" aria-controls={"watch-" + id} onClick={watch}>
      <Label id={id} />
    </a>
  );
}

export default function FieldDemo({ id, priority = false }: { id: FieldFeature; priority?: boolean }) {
  const { name, alt } = fieldFeatures[id];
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
    <div className="flex justify-center">
      <a href={path + ".mp4"} onClick={watch} aria-haspopup="dialog" aria-controls={"watch-" + id}
        className="group w-[230px] sm:w-[260px] md:w-full max-w-[278px] rounded-[20px] focus-visible:outline-offset-4">
        <div className="phone-frame">
          <Image src={path + ".webp"} alt={alt} width={760} height={1520}
            className="block h-auto w-full" sizes="(max-width: 640px) 230px, 278px" priority={priority} />
        </div>
        <span className="press mt-3 flex min-h-11 items-center justify-center gap-2 rounded-lg border border-outline text-sm font-semibold group-hover:border-accent">
          <Label id={id} />
        </span>
      </a>
      <dialog id={"watch-" + id} ref={dialog} onClose={stop} aria-label={name + " video"}
        onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }}
        className="m-auto w-[min(94vw,46dvh,26rem)] max-h-[98dvh] rounded-[10px] border border-hairline bg-surface text-foreground backdrop:bg-black/85">
        <div className="flex items-center justify-between pl-4 text-sm font-semibold">
          {name}
          <button type="button" className="grid size-11 place-items-center" aria-label="Close video" onClick={() => dialog.current?.close()}>
            <X size={20} aria-hidden="true" />
          </button>
        </div>
        <video ref={player} controls playsInline preload="none" aria-label={name + " demo"}
          className="aspect-[9/16] w-full bg-black">
          <track kind="captions" src={path + ".en.vtt"} srcLang="en" label="English" default />
        </video>
        <p className="px-3 py-2 text-center text-xs text-muted">Simulated session in Maryland · AI narration</p>
      </dialog>
    </div>
  );
}
