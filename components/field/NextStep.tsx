import Link from "next/link";
import { ArrowRight, MapPinned, ClipboardCheck } from "lucide-react";
import { toolsPath, toolsTitle, placeTitle, placePath, toolPath, tools, type ToolKey } from "@/lib/fieldTools";

const topics: Record<string, ToolKey> = {
  "choosing-a-beginner-metal-detector": "settings",
  "metal-detector-settings-ground-balance": "settings",
  "metal-detector-false-signals": "settings",
  "metal-detector-target-id-numbers": "targets",
  "can-a-metal-detector-find-gold": "targets",
  "how-deep-can-a-metal-detector-detect": "targets",
  "metal-detecting-finds-log": "log",
  "how-to-grid-a-field-metal-detecting": "compare",
  "do-i-need-a-pinpointer": "checklist",
  "metal-detecting-permission-letter-template": "permission",
  "using-the-permission-vault": "permission",
  "choosing-a-metal-detecting-app": "compare",
  "best-metal-detectors-under-500": "settings",
};

export function ResourceLinks() {
  return (
    <nav className="mt-7 flex flex-wrap gap-3" aria-label="Free resources">
      {[[placePath, placeTitle], [toolsPath, toolsTitle]].map(([href, label], i) => (
        <Link key={href} href={href} className="press inline-flex max-w-full items-center gap-3 rounded-lg border border-outline bg-surface px-4 py-3 text-sm font-semibold hover:border-accent hover:text-accent">
          {i ? <ClipboardCheck className="shrink-0 text-accent" size={19} /> : <MapPinned className="shrink-0 text-accent" size={19} />}
          <span>{label}</span><ArrowRight className="shrink-0" size={16} />
        </Link>
      ))}
    </nav>
  );
}

export function NextStep({ slug }: { slug: string }) {
  const key = topics[slug];
  const tool = tools.find(t => t.key === key);
  const local = ["where-to-metal-detect-near-me", "metal-detecting-in-public-parks"].includes(slug);
  if (!tool && !local) return null;
  return (
    <aside className="mt-9 rounded-xl border border-hairline bg-surface p-5">
      <p className="mb-1 text-sm text-muted">Free field resource</p>
      <Link href={tool ? toolPath(tool.key) : placePath} className="font-semibold text-accent hover:underline">{tool?.title ?? placeTitle} →</Link>
    </aside>
  );
}
