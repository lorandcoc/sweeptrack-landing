import { ArrowUpRight } from "lucide-react";

export const partnerStore = "https://modernmetaldetectors.com/";

export function PartnerMark({ className }: { className: string }) {
  return (
    <svg className={className} width="52" height="52" viewBox="0 0 100 100" aria-hidden="true">
      <circle cx="50" cy="50" r="50" fill="#fff" />
      <g fill="#0068bb">
        <circle cx="50" cy="50" r="46.9" fill="none" stroke="#0068bb" strokeWidth="5.6" />
        <path d="M20 64V27h13l17 25 17-25h13v37H69V38L52 64h-4L31 38v26Z" />
        <path d="M17 68Q50 73 83 68Q50 79.5 17 68ZM24 74.4Q50 79.7 76 74.4Q50 85.6 24 74.4ZM33 81Q50 85 67 81Q50 88 33 81Z" />
      </g>
    </svg>
  );
}

export default function RetailPartner({ label, newTab }: { label: string; newTab: string }) {
  return (
    <a
      href={partnerStore}
      target="_blank"
      rel="noopener nofollow"
      className="group inline-flex max-w-full items-center gap-2.5 rounded-xl border border-hairline bg-surface px-3 py-2.5 text-left text-foreground transition-colors hover:border-outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:gap-3 sm:px-4"
    >
      <PartnerMark className="size-8 shrink-0 sm:size-9" />
      <span className="min-w-0">
        <span className="block text-[10px] font-semibold uppercase leading-snug tracking-[.12em] text-muted">
          {label}
        </span>
        <span lang="en" className="mt-0.5 block text-[15px] font-semibold leading-tight tracking-tight sm:text-base">
          Modern Metal Detectors
        </span>
      </span>
      <ArrowUpRight
        aria-hidden="true"
        size={18}
        strokeWidth={1.7}
        className="shrink-0 text-accent motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
      />
      <span className="sr-only"> ({newTab})</span>
    </a>
  );
}
