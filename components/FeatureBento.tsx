import Link from "next/link";
import { ArrowUpRight, MapIcon, MapPinPlusInside, Route, ShieldCheck } from "lucide-react";
import { getDictionary, type LocaleCode } from "@/lib/getDictionary";
import { localHref } from "@/lib/productPaths";

const tools = [
  ["coverage", "/coverage", Route],
  ["finds", "/finds-intelligence", MapPinPlusInside],
  ["maps", "#old-maps", MapIcon],
  ["permissions", "/permissions", ShieldCheck],
] as const;

export default function FieldTools({ locale }: { locale: LocaleCode }) {
  const dict = getDictionary(locale);
  return (
    <nav id="outcomes" aria-label={dict["outcomes.heading"]} className="field-tools">
      <div className="field-width">
        {tools.map(([name, path, Icon]) => (
          <Link key={name} href={path.startsWith("#") ? path : localHref(locale, path)}
            className="field-tool">
            <Icon className="size-8 shrink-0 text-accent min-[1200px]:size-10" strokeWidth={1.5} aria-hidden="true" />
            <span>
              <span className="font-display field-tool-title">
                {dict["field." + name]}
                <ArrowUpRight size={16} aria-hidden="true" className="ml-1 text-accent" />
              </span>
              <span className="block text-muted">{dict["field." + name + ".body"]}</span>
            </span>
          </Link>
        ))}
      </div>
    </nav>
  );
}
