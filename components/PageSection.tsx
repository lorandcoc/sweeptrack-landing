import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";
import Reveal from "./Reveal";
import Badge from "./Badge";

/*
 * Building blocks for the feature pages, in the app's field-instrument style
 * (CLAUDE.md "Design Rules"): flat panels with a hairline, tags in sentence
 * case, the accent kept for actions and the short rule under a title, gold
 * only for Pro. Presentational only (no hooks), so they render inside the
 * server pages; Reveal is the one client island.
 */

export function PageHero({
  id,
  title,
  children,
  actions,
  note,
  aside,
  badges,
}: {
  id?: string;
  title: ReactNode;
  children: ReactNode;
  actions?: ReactNode;
  note?: ReactNode;
  aside?: ReactNode;
  badges?: ReactNode;
}) {
  return (
    <section id={id} className="pt-10 pb-16 md:pt-16 md:pb-20">
      <div
        className={`max-w-6xl mx-auto px-6 ${
          aside ? "grid md:grid-cols-[minmax(0,1fr)_260px] lg:grid-cols-[minmax(0,1fr)_290px] gap-12 lg:gap-20 items-center" : ""
        }`}
      >
        <div className="max-w-2xl">
          {badges && <div className="mb-5 flex flex-wrap gap-2">{badges}</div>}
          <h1 className="accent-rule font-display text-[2.1rem] leading-[1.08] sm:text-5xl lg:text-[3.1rem] lg:leading-[1.05] [text-wrap:balance]">
            {title}
          </h1>
          <div className="mt-6 space-y-4 text-lg text-muted leading-relaxed [text-wrap:pretty]">{children}</div>
          {actions && <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">{actions}</div>}
          {note && <p className="mt-5 text-sm text-muted">{note}</p>}
        </div>
        {aside}
      </div>
    </section>
  );
}

export function PageSection({
  title,
  intro,
  children,
  id,
  label,
  badges,
}: {
  title?: ReactNode;
  intro?: ReactNode;
  children: ReactNode;
  id?: string;
  /** A short section label above the title (the app's SectionLabel). */
  label?: ReactNode;
  badges?: ReactNode;
}) {
  return (
    <section id={id} className="st-rule py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-6">
        <Reveal>
          {title && (
            <div className="max-w-2xl mb-10 md:mb-12">
              {label && <p className="st-label mb-4">{label}</p>}
              {badges && <div className="mb-4 flex flex-wrap gap-2">{badges}</div>}
              <h2 className="font-display st-h2">{title}</h2>
              {intro && <p className="mt-4 text-muted text-lg leading-relaxed [text-wrap:pretty]">{intro}</p>}
            </div>
          )}
          {children}
        </Reveal>
      </div>
    </section>
  );
}

/** Card grid for InfoCard / StepCard items. */
export function ItemGrid({ children, cols = 4 }: { children: ReactNode; cols?: 2 | 3 | 4 }) {
  const colClass = { 2: "sm:grid-cols-2", 3: "md:grid-cols-3", 4: "sm:grid-cols-2 lg:grid-cols-4" }[cols];
  return <div className={`grid ${colClass} gap-4 md:gap-5`}>{children}</div>;
}

/** Specifics as hairline-divided rows, like the app's divided lists. */
export function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="rows border-y border-hairline">
      {items.map((item) => (
        <li key={item} className="py-2.5 text-[15px] text-foreground/90 leading-snug">
          {item}
        </li>
      ))}
    </ul>
  );
}

/** Two plans side by side: free on a plain panel, the paid one edged in gold like every Pro tag. */
export function PlanCompare({
  free,
  paid,
  note,
}: {
  free: { label: string; items: string[] };
  paid: { label: string; items: string[] };
  note?: ReactNode;
}) {
  const list = (items: string[], color: string) => (
    <ul className="rows">
      {items.map((item) => (
        <li key={item} className="flex gap-3 py-2.5 text-[15px] text-foreground/90 leading-snug">
          <Check size={17} className="mt-0.5 shrink-0" style={{ color }} aria-hidden="true" />
          {item}
        </li>
      ))}
    </ul>
  );
  return (
    <div className="max-w-4xl grid gap-4 md:gap-5 md:grid-cols-2">
      <div className="panel p-6 sm:p-7">
        <h3 className="st-label mb-4">{free.label}</h3>
        {list(free.items, "var(--accent)")}
      </div>
      <div className="panel p-6 sm:p-7 !border-[var(--st-gold-edge)]">
        <h3 className="st-label st-label--gold mb-4">{paid.label}</h3>
        {list(paid.items, "var(--gold)")}
        {note && <p className="mt-5 pt-4 border-t border-hairline text-sm text-muted leading-relaxed">{note}</p>}
      </div>
    </div>
  );
}

/**
 * A feature told with the real app screen beside it: a title, a paragraph and
 * the specifics as divided rows. Replaces the drawn demos, which showed
 * screens the app does not have.
 */
export function FeatureShot({
  title,
  desc,
  bullets,
  src,
  alt,
  tier,
  reverse = false,
  width = 1080,
  height = 2340,
}: {
  title: string;
  desc: string;
  bullets: string[];
  src: string;
  alt: string;
  tier?: "Free" | "Pro";
  reverse?: boolean;
  width?: number;
  height?: number;
}) {
  return (
    <div className="grid items-center gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,300px)] md:gap-16 lg:gap-24">
      <div className={reverse ? "md:order-2" : ""}>
        {tier && (
          <div className="mb-4">
            <Badge tone={tier === "Pro" ? "premium" : "free"}>{tier}</Badge>
          </div>
        )}
        <h3 className="font-display text-2xl md:text-[1.9rem] leading-tight [text-wrap:balance]">{title}</h3>
        <p className="mt-4 text-muted text-base md:text-[17px] leading-relaxed [text-wrap:pretty]">{desc}</p>
        <div className="mt-6">
          <BulletList items={bullets} />
        </div>
      </div>
      <div className={`flex justify-center ${reverse ? "md:order-1 md:justify-start" : "md:justify-end"}`}>
        <div className="phone-frame w-[230px] sm:w-[260px] md:w-full max-w-[300px]">
          <Image src={src} alt={alt} width={width} height={height} sizes="(max-width: 768px) 260px, 300px" className="block w-full h-auto" />
        </div>
      </div>
    </div>
  );
}

export function PageClosing({
  title,
  children,
  actions,
}: {
  title: ReactNode;
  children: ReactNode;
  actions: ReactNode;
}) {
  return (
    <section className="st-rule py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-6">
        <Reveal>
          <div className="max-w-2xl">
            <h2 className="accent-rule font-display st-h2">{title}</h2>
            <p className="mt-6 text-lg text-muted leading-relaxed [text-wrap:pretty]">{children}</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">{actions}</div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/** Underlined text link, for secondary actions next to a button. */
export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  const className =
    "text-foreground underline decoration-outline underline-offset-[5px] hover:decoration-foreground transition-colors";
  if (href.startsWith("/")) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
  }
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      className={className}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </a>
  );
}

/** Solid button for non-Play actions (e.g. an email link), matching GooglePlayButton. */
export function ButtonLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      className="press inline-flex min-h-12 items-center justify-center px-6 py-3 text-base rounded-lg bg-accent text-on-accent font-semibold hover:bg-accent-dim"
    >
      {children}
    </a>
  );
}
