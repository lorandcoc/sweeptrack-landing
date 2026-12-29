import { getDictionary, type LocaleCode } from "@/lib/getDictionary";

// Keep field questions first. Include any new entries below them automatically.
const featured = [7, 4, 6, 9, 8, 10];
const rest = [16, 13, 11, 12, 2, 1, 15, 3, 14, 5];
const SUPPORT_EMAIL = "support@sweeptrack.pro";

export default function FAQ({ locale }: { locale: LocaleCode }) {
  const d = getDictionary(locale);
  const [before, after] = d["faq.outro"].split("{email}");
  const order = new Set([...featured, ...rest]);
  for (const key of Object.keys(d)) {
    const match = key.match(/^faq\.q(\d+)$/);
    if (match) order.add(Number(match[1]));
  }
  const questions = Array.from(order, (id) => ({
    "@type": "Question",
    name: d["faq.q" + id],
    acceptedAnswer: { "@type": "Answer", text: d["faq.a" + id] },
  }));
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: locale,
    mainEntity: questions,
  };
  const rows = questions.map(({ name, acceptedAnswer }) => (
    <details key={name}>
      <summary>{name}</summary>
      <p>{acceptedAnswer.text}</p>
    </details>
  ));

  return (
    <section id="faq" className="st-rule py-20 md:py-28">
      <script type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-10 md:gap-16">
        <div>
          <h2 className="font-display st-h2">{d["faq.heading"]}</h2>
          <p className="mt-5 text-muted leading-relaxed max-w-sm">
            {before}<a href={`mailto:${SUPPORT_EMAIL}`} className="text-accent underline underline-offset-4">{SUPPORT_EMAIL}</a>{after}
          </p>
        </div>
        <div className="faq-list">
          {rows.slice(0, featured.length)}
          <details className="faq-more">
            <summary>{d["faq.more"]}</summary>
            {rows.slice(featured.length)}
          </details>
        </div>
      </div>
    </section>
  );
}
