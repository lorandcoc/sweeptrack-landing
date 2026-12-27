import "server-only";
import { getDictionary, type Dict, type LocaleCode } from "../getDictionary";
import { localHref } from "../productPaths";
import en from "./en.json";
import ro from "./ro.json";
import de from "./de.json";
import es from "./es.json";
import fr from "./fr.json";
import nl from "./nl.json";
import pl from "./pl.json";
import it from "./it.json";
import pt from "./pt.json";
import sv from "./sv.json";
import tr from "./tr.json";
import da from "./da.json";
import hu from "./hu.json";
import ru from "./ru.json";

// Each language must have the complete English shape, checked by TypeScript.
// Only the rendered page crosses the client boundary.
type Copy = typeof en;
const translations: Record<LocaleCode, Copy> = { en, ro, de, es, fr, nl, pl, it, pt, sv, tr, da, hu, ru };
export type PageId = keyof Copy;
export type ProductProps<K extends PageId> = {
  copy: Copy[K];
  dict: Dict;
  locale: LocaleCode;
  link: (href: string) => string;
};

export function propsFor<K extends PageId>(page: K, locale: LocaleCode): ProductProps<K> {
  return {
    copy: translations[locale][page],
    dict: getDictionary(locale),
    locale,
    link: (href: string) => localHref(locale, href),
  };
}
