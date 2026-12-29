import Link from "next/link";
import { FIELD_NOTES } from "@/lib/fieldNotes";

export default function FieldNotesList() {
  return (
    <section id="field-notes" aria-labelledby="questions-title" className="mt-12">
      <h2 id="questions-title" className="font-display text-2xl sm:text-3xl">
        {FIELD_NOTES.length} questions detectorists ask
      </h2>
      <ol className="mt-5 grid gap-x-12 md:grid-cols-2">
        {FIELD_NOTES.map(({ slug, title }, i) => (
          <li key={slug} className="border-t border-hairline">
            <Link href={"/blog/" + slug} className="group flex h-full gap-4 py-4 font-medium hover:text-accent">
              <span className="readout shrink-0 whitespace-nowrap pt-0.5 text-sm text-muted" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
              <span>{title}</span>
              <span aria-hidden="true" className="ml-auto text-accent">&rarr;</span>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}
