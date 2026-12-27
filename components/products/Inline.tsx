import { TextLink } from "@/components/PageSection";

// Translated sentences can move *button labels* and [link captions] freely.
// The template owns the URL. No HTML from a translation is interpreted.
export default function Inline({ text, hrefs = [] }: { text: string; hrefs?: string[] }) {
  let index = 0;
  const parts = text.split(/(\*[^*]+\*|\[[^\]]+\])/g);
  return parts.map((part, i) => {
    if (i % 2 === 0) return part;
    const value = part.slice(1, -1);
    if (part.startsWith("*")) return <strong key={i}>{value}</strong>;
    return <TextLink key={i} href={hrefs[index++]}>{value}</TextLink>;
  });
}
