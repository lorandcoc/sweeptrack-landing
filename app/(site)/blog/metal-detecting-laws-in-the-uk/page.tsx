import { locationArticle } from "@/components/field/LocationArticle";

const guide = locationArticle(
  "metal-detecting-laws-in-the-uk",
  "Check metal detecting permissions, protected sites and reporting routes in England, Wales, Scotland and Northern Ireland before your next outing.",
  "3 min",
);
export const metadata = guide.metadata;

export default function Page() {
  const Article = guide.Article;
  return (
    <Article>
      <p>First identify the UK nation and the person who can grant access. Before agreeing to a weekend visit, ask the owner or occupier to mark the land you can enter. Write down who can recover objects, which tools are acceptable and how you will share the record of a find.</p>
      <h2>England and Wales</h2>
      <p>Check protected status before accepting an invitation. A public footpath through a field is a poor guide to its boundaries. In England, using a detector on a scheduled monument requires <a href="https://historicengland.org.uk/advice/planning/consents/section42-consent">Section 42 consent</a>. For Wales, check <a href="https://cadw.gov.wales/advice-support/historic-assets/scheduled-monuments/metal-detecting">Cadw’s metal detecting guidance</a>. Leave protected ground out of your plan unless the responsible authority has cleared the proposed activity.</p>
      <p>If a find might qualify as treasure, use the <a href="https://www.gov.uk/treasure">GOV.UK reporting instructions</a> immediately. The guidance sets a 14-day reporting window from discovery or from realising it may qualify. Check the named reporting contact for England or Wales. Keep the findspot private and record the time and ground conditions.</p>
      <h2>The Portable Antiquities Scheme</h2>
      <p>Read the <a href="https://beacons-npa.gov.uk/planning/heritage2/metal-detecting-and-archaeology-guidance/">responsible detecting guidance</a> with your permission agreement. For a possible archaeological find, note the precise findspot, depth and surrounding material without disturbing the deposit further. Keep the notes for the appropriate finds contact. Voluntary recording through the Portable Antiquities Scheme and mandatory treasure reporting are separate steps.</p>
      <h2>Scotland</h2>
      <p>Read the <a href="https://treasuretrovescotland.co.uk/information/information-for-finders/">Treasure Trove Unit’s instructions for finders</a> before your visit. Obtain landowner permission and keep the Scottish reporting route handy. Report portable antiquities of archaeological, cultural or historical significance to the unit. Ask about possible archaeological objects even when they are made of an ordinary metal.</p>
      <h2>Northern Ireland</h2>
      <p>The <a href="https://www.communities-ni.gov.uk/articles/guide-metal-detecting-archaeology-and-law">Department for Communities</a> explains restrictions on possessing detecting devices at scheduled and State Care sites, and the excavation licence needed to search for archaeological objects. Ask the Historic Environment Division about your proposed activity before bringing equipment.</p>
      <h2>A useful detail for your agreement</h2>
      <p>If the owner says “the field behind the barn”, ask them to draw the line along the hedge and identify the correct gate. Agree on how to reach them during the visit and how to stop work if you encounter a possible archaeological deposit.</p>
    </Article>
  );
}
