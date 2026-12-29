import { locationArticle } from "@/components/field/LocationArticle";

const guide = locationArticle(
  "best-places-to-metal-detect-in-virginia",
  "Learn which Virginia state park beaches to check, when to ask for a DCR permit and how to mark the edge of a private field.",
  "2 min",
);
export const metadata = guide.metadata;

export default function Page() {
  const Article = guide.Article;
  return (
    <Article>
      <p>In Virginia, start with a landowner who can show you the permitted area or a state park that offers a specific beach permit. The <a href="https://www.dhr.virginia.gov/metal-detecting-and-permits/">Virginia Department of Historic Resources</a> explains why there is no general detector permit for the state.</p>
      <h2>Check the individual beach</h2>
      <p>For Virginia state parks, the department points to designated manmade beaches and a DCR special use permit. Ask your chosen park whether it participates, how early to apply and what hours and tools the permit covers. Request a drawing of the permitted area before planning lanes.</p>
      <p>A sandy path from the picnic area can look like part of the beach. Keep the path out of your plan unless it appears in the authorization. Bring the permit and identify the boundary markers with staff.</p>
      <h2>Choosing private ground</h2>
      <p>When an owner suggests the field beyond a lane, ask who controls the lane, the adjoining woodland and any historic features. Mark any exclusion on a sketch. If a signal appears beside an uncertain boundary, leave it and check before returning.</p>
      <h2>Visiting historic places</h2>
      <p>Keep visits to National Park Service battlefields separate from detecting trips. Read the <a href="https://www.nps.gov/subjects/archeology/guidelines-for-visiting.htm">NPS guidance on protected places</a> before bringing equipment. Leave possible archaeological objects where they are and notify staff.</p>
    </Article>
  );
}
