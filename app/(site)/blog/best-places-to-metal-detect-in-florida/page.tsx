import { locationArticle } from "@/components/field/LocationArticle";

const guide = locationArticle(
  "best-places-to-metal-detect-in-florida",
  "Find the designated sand at a Florida coastal state park, ask about digging and check what to do if a find may be historic.",
  "2 min",
);
export const metadata = guide.metadata;

export default function Page() {
  const Article = guide.Article;
  return (
    <Article>
      <p>Start by finding out who runs the stretch of Florida beach you want to search. A city access point, a county park and a coastal state park may be within walking distance. Choose a section whose boundaries the manager can confirm.</p>
      <h2>Where is the line on a state park beach?</h2>
      <p>The <a href="https://www.floridastateparks.org/taxonomy/term/86?page=1">Florida State Parks activity FAQ</a> describes a limited coastal exception. A manager can designate a beach section between the base of the dune and the high-water line. State park rules exclude submerged locations. A receding tide can expose sand seaward of that line, so the water’s edge is an unreliable boundary.</p>
      <p>Call ahead with the entrance name and ask for landmarks at both ends of the designated section. Confirm whether you may dig to recover a modern loss and which tools the manager will accept. Keep away from dunes, fenced areas and closures.</p>
      <h2>What if a signal turns out to be historic?</h2>
      <p>Florida State Parks also limits what visitors can retain. Stop if the object might be historic, leave it in place and contact staff. Keep a note of the location for the manager. Avoid posting a location publicly.</p>
      <h2>Planning another visit</h2>
      <p>Record the boardwalk, confirmed boundaries and date of your call. On the next outing, check the signs again. If a storm has moved the sand or the markers are gone, ask for a new boundary before you start.</p>
    </Article>
  );
}
