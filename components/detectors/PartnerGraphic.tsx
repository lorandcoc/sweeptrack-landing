import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { models, type Model } from "./parts";
import s from "./PartnerGraphic.module.css";

const shop = "https://modernmetaldetectors.com/";
const external = { target: "_blank", rel: "noopener nofollow" } as const;

const listings = {
  manticore: {
    slug: "minelab-manticore-metal-detector",
    coil: "M11",
    y: 155,
    poster: { x: 114, y: 13, width: 310, height: 168 },
  },
  deus: {
    slug: "xp-deus-ii-metal-detector-ws6-st-with-11-fmf-coil",
    coil: "FMF 28",
    y: 140,
    poster: { x: 112, y: 33, width: 330, height: 131 },
  },
};

function Detector({ model }: { model: Model }) {
  const { y, coil, poster } = listings[model];
  const art = useRef<SVGSVGElement>(null);
  const [playing, setPlaying] = useState(false);

  // The card starts below the fold. Play the scan once when the coil comes into view.
  useEffect(() => {
    const node = art.current;
    if (
      !node ||
      !window.IntersectionObserver ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio < 0.3) return;
        setPlaying(true);
        observer.disconnect();
      },
      { threshold: 0.3 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <svg ref={art} className={playing ? s.playing : undefined} viewBox="0 0 488 212" aria-hidden="true">
      <g transform={`translate(152 ${y})`} stroke="currentColor" fill="none">
        <g opacity=".36" strokeWidth=".85">
          <path d="M-104 0H84M0-99V88" strokeDasharray="2 5" />
          <ellipse rx="87" ry="48" transform="rotate(13)" strokeDasharray="1 3" />
          <ellipse rx="113" ry="66" transform="rotate(13)" opacity=".55" />
          <path d="M-7-105H7M0-112v14 M-117 0h10m-5-5v10" />
        </g>
        <g transform="translate(-2 9) rotate(13) scale(1 .564)">
          <circle r="77" strokeDasharray=".9 5.15" opacity=".42" strokeWidth="5" />
          <circle r="77" className={s.sweep} pathLength="100" strokeWidth="5" />
        </g>
        <g transform="translate(-2 9) rotate(13)">
          <ellipse rx="56" ry="31" strokeWidth="1" opacity=".53" />
          <ellipse className={s.wave} rx="56" ry="31" />
          <ellipse className={s.wave} onAnimationEnd={() => setPlaying(false)} rx="56" ry="31" />
        </g>
      </g>
      <image className={s.detector} href={`/detectors/${model}-assembled.webp`} {...poster} />
      <g transform={`translate(0 ${y + 6})`} stroke="currentColor" strokeWidth="1" fill="none">
        <path d="M196 0H258l22-22h89" opacity=".42" />
        <path d="M196 0H258l22-22h89" pathLength="100" className={s.draw} />
        <circle cx="196" r="2.6" fill="currentColor" stroke="none" />
        <g opacity=".48">
          <path d="M443-5h10M448-10V0M69-107h10M74-112v10" />
        </g>
      </g>
      <text x="281" y={y + 5} className={s.coil}>
        {coil} · 11″
      </text>
    </svg>
  );
}

export default function PartnerGraphic({ model }: { model: Model }) {
  const { name } = models[model];
  const { slug, coil } = listings[model];
  return (
    <aside id="modern-metal-detectors" className={s.slot} aria-label="U.S. retail partner">
      <div className={s.card}>
        <a
          href={shop}
          {...external}
          className={s.store}
          aria-label="Modern Metal Detectors, U.S. retail partner (opens in a new tab)"
        >
          <svg className={s.mark} width="52" height="52" viewBox="0 0 100 100" aria-hidden="true">
            <circle cx="50" cy="50" r="50" fill="#fff" />
            <g fill="#0068bb">
              <circle cx="50" cy="50" r="46.9" fill="none" stroke="#0068bb" strokeWidth="5.6" />
              <path d="M20 64V27h13l17 25 17-25h13v37H69V38L52 64h-4L31 38v26Z" />
              <path d="M17 68Q50 73 83 68Q50 79.5 17 68ZM24 74.4Q50 79.7 76 74.4Q50 85.6 24 74.4ZM33 81Q50 85 67 81Q50 88 33 81Z" />
            </g>
          </svg>
          <span>
            <span className={s.label}>U.S. retail partner</span>
            <span className={s.name}>Modern Metal Detectors</span>
          </span>
        </a>
        <a
          href={shop + "products/" + slug}
          {...external}
          className={s.product}
          aria-label={`View ${name} with the 11-inch ${coil} coil at Modern Metal Detectors (opens in a new tab)`}
        >
          View {name} <ArrowUpRight size="1.5em" strokeWidth={1.4} aria-hidden="true" />
          <span className={s.art}>
            <Detector key={model} model={model} />
          </span>
        </a>
      </div>
    </aside>
  );
}
