import Badge from "./Badge";

/*
 * Feature cards for the feature pages: a flat panel (the app's SolidCard)
 * with the tier as a tag. Nothing lifts or glows. Presentational only, so it
 * renders inside server pages.
 */
type Tier = "Free" | "Pro" | "New";

const TIER_TONE: Record<Tier, "free" | "premium" | "new"> = {
  Free: "free",
  Pro: "premium",
  New: "new",
};

export default function InfoCard({ title, body, tier }: { title: string; body: string; tier?: Tier }) {
  return (
    <div className="panel h-full p-5 sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-semibold text-foreground text-[17px] leading-snug">{title}</h3>
        {tier && <Badge tone={TIER_TONE[tier]}>{tier}</Badge>}
      </div>
      <p className="mt-2.5 text-muted text-[15px] leading-relaxed">{body}</p>
    </div>
  );
}

/* One step of a short sequence: a mono step number, a title and a line. */
export function StepCard({ n, title, body }: { n: string; title: string; body: string }) {
  return (
    <div className="h-full border-t border-hairline pt-5">
      <span className="readout text-sm text-accent" aria-hidden="true">
        {n.padStart(2, "0")}
      </span>
      <h3 className="mt-2 font-display text-xl leading-tight">{title}</h3>
      <p className="mt-2 text-muted text-[15px] leading-relaxed">{body}</p>
    </div>
  );
}
