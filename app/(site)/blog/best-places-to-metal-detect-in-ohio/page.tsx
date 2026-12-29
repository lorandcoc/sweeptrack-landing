import { locationArticle } from "@/components/field/LocationArticle";

const guide = locationArticle(
  "best-places-to-metal-detect-in-ohio",
  "Use Ohio’s sand beach and mowed area rules, see the campground exception and learn when a state park manager’s written permission is needed.",
  "2 min",
);
export const metadata = guide.metadata;

export default function Page() {
  const Article = guide.Article;
  return (
    <Article>
      <p>For an Ohio state park outing, a sand beach or qualifying mowed area is a useful starting point. Check who manages the land first. A Lake Erie city beach needs a separate check with the city, even if a nearby state park has similar terrain.</p>
      <h2>Which lawns count?</h2>
      <p><a href="https://codes.ohio.gov/ohio-administrative-code/rule-1501%3A46-7-08">Ohio Administrative Code 1501:46-7-08</a> allows detector use in sand beach areas and certain mowed areas. It excludes mowed ground associated with golf courses, rental facilities and campgrounds from that general provision. Other areas on the division’s lands or waters require advance written permission from the area manager.</p>
      <p>Imagine a lawn running from a day-use car park to the first row of campsites. The grass can look identical throughout. Mark the proposed strip on the park map and ask where the campground starts. If you cannot tell, leave the uncertain section out.</p>
      <h2>Before recovering a signal</h2>
      <p>Read the <a href="https://ohiodnr.gov/rules-and-regulations/rules-and-regulations-by-division/state-parks-and-watercraft/ohio-state-park-rules/allowable-activities-state-parks">Ohio DNR activity guidance</a> and check local notices. You must restore disturbed ground immediately as close as possible to its prior condition. If you cannot do that with the permitted tools, leave the signal.</p>
      <h2>Moving onto a farm</h2>
      <p>For an invited visit, agree which side of a fence to use, which crops to avoid and where to park. Check whether a lane or towpath along the boundary has a separate manager. Keep that strip off your route until you know.</p>
    </Article>
  );
}
