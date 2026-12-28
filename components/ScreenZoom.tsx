"use client";

import Image, { type ImageProps } from "next/image";
import { useRef, useState } from "react";
import { X } from "lucide-react";
import { useI18n } from "@/lib/i18n";

type Props = Pick<ImageProps, "alt" | "sizes" | "preload" | "width" | "height"> & {
  src: string;
};

// A plain image link still works before hydration and when opened in a new tab.
export default function ScreenZoom({ src, alt, ...props }: Props) {
  const { t } = useI18n();
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  return (
    <>
      <a href={src} className="screen-zoom" aria-haspopup="dialog"
        aria-label={t("screenshots.enlarge") + " · " + alt}
        onClick={(event) => {
          if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || !dialog.current?.showModal) return;
          event.preventDefault();
          setOpen(true);
          dialog.current.showModal();
        }}>
        <Image src={src} alt={alt} {...props} className="block h-auto w-full" />
      </a>
      <dialog ref={dialog} className="screen-dialog" aria-label={alt} onClose={() => setOpen(false)}
        onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
        <button type="button" aria-label={t("screenshots.close")} onClick={() => dialog.current?.close()}>
          <X size={21} aria-hidden="true" />
        </button>
        {open && <Image src={src} alt={alt} width={props.width} height={props.height} unoptimized />}
      </dialog>
    </>
  );
}
