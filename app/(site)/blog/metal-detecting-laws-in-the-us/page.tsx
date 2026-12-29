import { locationArticle } from "@/components/field/LocationArticle";
import Link from "next/link";
import StateFinder from "@/components/field/StateFinder";
import { extendedStates, guideFor } from "@/lib/detectingStates";

const guide = locationArticle(
  "metal-detecting-laws-in-the-us",
  "Search all 50 states for metal detecting rules, park contacts, permits and boundary maps. Check who manages your beach, park or private field before leaving.",
  "5 min",
);
export const metadata = guide.metadata;

export default function Page() {
  const Article = guide.Article;
  return (
    <Article>
      <p>Start with the exact piece of land you want to search. A state park, a county beach and a federal recreation area can share one stretch of shoreline. Each manager may have a different answer about carrying a detector, digging and keeping a find.</p>
      <p><a href="#state-guide">Find your state ↓</a> or go to a full field guide.</p>
      <nav aria-label="State field guides" className="flex flex-wrap gap-x-5 gap-y-2 text-base">
        {extendedStates.map(name => <Link key={name} href={guideFor(name)}>{name}</Link>)}
      </nav>
      <h2>Which office should I call?</h2>
      <p><strong>City, county or state park.</strong> Look for a name on the entrance sign or permit page. Ask for the current map and check whether the permission covers a scoop or probe. A park pass on its own tells you little about those activities.</p>
      <p><strong>Private property.</strong> Identify who can authorize entry. Mark the approach, the area to search and any excluded buildings on a sketch. Agree on a return date, a way to restore the surface and what to do if you recover a personal item. Check heritage and environmental restrictions separately.</p>
      <p><strong>Federal land.</strong> Leave detectors out of national parks. Read the <a href="https://www.nps.gov/subjects/archeology/guidelines-for-visiting.htm">National Park Service guidance</a> before you travel. On land managed by the Bureau of Land Management, check with the field office and review <a href="https://www.blm.gov/Learn/Can-I-Keep-This">what you may collect</a>. Leave archaeological objects in place and tell the manager privately.</p>
      <h2>What about national forests?</h2>
      <p>Tell the ranger district what you hope to recover. Looking for a recently dropped wedding band at a developed recreation site raises different questions from mineral prospecting. Use the <a href="https://www.fs.usda.gov/media/239311#page=1">Forest Service detector guidance (PDF)</a> to identify the activity, then check local closures and any existing mineral claims with the district.</p>
      <p>The <a href="https://www.nps.gov/subjects/archeology/archaeological-resources-protection-act.htm">Archaeological Resources Protection Act</a> protects archaeological resources on public and Indian lands within its scope. Keep possible sites out of a recreational search. For tribal land, contact the tribal authority directly about access and respect its decisions.</p>
      <h2>How to ask about a small area</h2>
      <p>“I’m hoping to look for modern coins on the dry sand between the two access ramps on Saturday morning. Can I bring a detector there and use a small hand scoop? Is there a permit, a boundary map or a lost-property procedure?”</p>
      <p>Keep the answer with the date, office name and a copy of the map. A closed gate, a new sign or an uncertain boundary is a reason to pause and check again.</p>
      <StateFinder />
    </Article>
  );
}
