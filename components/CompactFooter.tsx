import Link from "next/link";
import { getDictionary, type LocaleCode } from "@/lib/getDictionary";
import RetailPartner from "./RetailPartner";

// Standalone pages have no product navigation. Keep the site credit separate from their content.
export default function CompactFooter({ locale = "en" }: { locale?: LocaleCode }) {
  const dict = getDictionary(locale);
  return (
    <footer lang={locale} className="flex flex-wrap items-center justify-center gap-x-6 gap-y-4 border-t border-hairline px-6 py-8">
      <Link href="/" className="text-xs text-muted hover:text-foreground">SweepTrack Pro · by Loriba</Link>
      <RetailPartner label={dict["footer.retailPartner"]} newTab={dict["footer.newTab"]} />
    </footer>
  );
}
