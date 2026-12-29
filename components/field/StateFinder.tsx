"use client";

import { useState } from "react";
import Link from "next/link";
import { download } from "./Output";
import { ChevronDown, Download, Search } from "lucide-react";
import { states, extendedStates, guideFor } from "@/lib/detectingStates";

export default function StateFinder() {
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  const exact = states.find(s => s.code.toLowerCase() === q || s.name.toLowerCase() === q);
  const matches = exact ? [exact] : states.filter(({ name, source }) =>
    name.toLowerCase().includes(q) || (q.length > 2 && source.toLowerCase().includes(q))
  );
  return (
    <section id="state-guide" aria-labelledby="by-state" className="scroll-mt-24">
      <h2 id="by-state">Metal detecting by state</h2>
      <p className="mt-3">Choose your state to see a local example or contact. Download the note and fill in the manager’s reply before your visit. A city or park example applies only to that location. Check the latest notices before you leave.</p>
      <label className="mt-5 block text-base font-semibold" htmlFor="find-state">State, postal code or agency</label>
      <div className="mt-2 flex items-center gap-3">
        <div className="relative min-w-0 flex-1">
          <Search size={20} aria-hidden="true" className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
          <input id="find-state" type="search" autoComplete="off" placeholder="Try Michigan or MI"
            className="w-full rounded-lg border border-outline bg-surface py-3 pr-3 pl-12 text-base text-foreground"
            value={query} onChange={event => setQuery(event.target.value)} />
        </div>
        {query && <button className="cursor-pointer rounded-lg border border-outline px-3 py-3 text-sm font-medium hover:text-accent" type="button" onClick={() => setQuery("")}>Clear</button>}
      </div>
      <p className="mt-3 text-sm text-muted" aria-live="polite">
        {matches.length ? matches.length + " of 50 states" : "No match. Try a state name or two-letter code."}
      </p>
      <div className="mt-3 divide-y divide-hairline border-y border-hairline">
        {matches.map(({ name, code, source, note, url }) => (
          <details key={code} open={matches.length === 1} className="group py-0.5">
            <summary className="flex cursor-pointer list-none items-center gap-4 py-3 text-foreground hover:text-accent [&::-webkit-details-marker]:hidden">
              <span className="w-7 font-mono text-sm text-accent">{code}</span>
              <span className="font-semibold">{name}</span>
              <ChevronDown size={18} className="ml-auto group-open:rotate-180" />
            </summary>
            <div className="space-y-3 pb-6 text-base leading-relaxed sm:pl-11">
              <p>{note}</p>
              <p><a href={url} target="_blank" rel="noopener noreferrer">{source}{url.includes(".pdf") ? " (PDF)" : ""} ↗</a></p>
              <p><a href={"https://www.usa.gov/states/" + name.toLowerCase().replaceAll(" ", "-")} target="_blank" rel="noopener noreferrer">{name} government contacts ↗</a></p>
              <button type="button" className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-outline px-3 py-2 font-semibold hover:border-accent hover:text-accent"
                onClick={() => download(code + "-field-note", [
                  "Metal detecting in " + name + " · SweepTrack Pro",
                  note, source + "\n" + url,
                  "Checked December 29, 2026. Verify current instructions with the manager. This note grants no permission.",
                  "[ ] Manager, contact and date", "[ ] Permitted boundaries and access route",
                  "[ ] Permission, permit and hours", "[ ] Recovery tools and ground restoration",
                  "[ ] Protected areas, finds and reporting", "Notes\n\n______________________",
                ].join("\n\n"))}>
                <Download size={17} /> Save {name} note
              </button>
              {extendedStates.includes(name) && <p><Link href={guideFor(name)}>Read the {name} field guide →</Link></p>}
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
