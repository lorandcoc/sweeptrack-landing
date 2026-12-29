import { notFound } from "next/navigation";
import { tools, type ToolKey } from "@/lib/fieldTools";
import { Continue, PageHeader, toolMeta } from "@/components/field/Pages";
import Permission from "@/components/field/Permission";
import Settings from "@/components/field/Settings";
import Checklist from "@/components/field/Checklist";
import Logbook from "@/components/field/Logbook";
import Compare from "@/components/field/Compare";
import s from "@/components/field/Workbench.module.css";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return tools.map(({ slug }) => ({ slug }));
}

async function current({ params }: Props) {
  const { slug } = await params;
  return tools.find(tool => slug === tool.slug) ?? notFound();
}

export async function generateMetadata(props: Props) {
  return toolMeta(await current(props));
}

function Widget({ id }: { id: ToolKey }) {
  switch (id) {
    case "permission": return <Permission />;
    case "checklist": return <Checklist />;
    case "settings": return <Settings />;
    case "compare": return <Compare />;
    default: return <Logbook targets={id === "targets"} />;
  }
}

export default async function Page(props: Props) {
  const tool = await current(props);
  return (
    <main className={s.shell}>
      <PageHeader tool={tool} />
      <p className={s.sub + " mt-2"}>Your entries stay in this page. Save a copy before leaving or reloading. The app has its own records.</p>
      <div className={s.board}><Widget key={tool.key} id={tool.key} /></div>
      <Continue tool={tool} />
    </main>
  );
}
