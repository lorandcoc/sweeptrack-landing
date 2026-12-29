import { Collection, Continue, PageHeader, toolMeta } from "@/components/field/Pages";
import s from "@/components/field/Workbench.module.css";

export const metadata = toolMeta();

export default function Page() {
  return <main className={s.shell}><PageHeader /><Collection /><Continue /></main>;
}
