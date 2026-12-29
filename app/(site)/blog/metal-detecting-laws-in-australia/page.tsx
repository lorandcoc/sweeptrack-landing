import { locationArticle } from "@/components/field/LocationArticle";

const guide = locationArticle(
  "metal-detecting-laws-in-australia",
  "Compare beach detecting with mineral prospecting. Find land access, fossicking licence and miner’s right guidance for Queensland, Victoria and Western Australia.",
  "3 min",
);
export const metadata = guide.metadata;

export default function Page() {
  const Article = guide.Article;
  return (
    <Article>
      <p>Tell the land manager whether you want to recover a modern loss or look for minerals. A licence for recreational prospecting answers a different question from a council’s rules for a beach. Start with the state, the purpose of the trip and the exact boundary.</p>
      <h2>Looking for a ring on a beach</h2>
      <p>Ask the council or reserve manager which area it controls. Describe the loss and the stretch between two access points. Ask about scoops, sand disturbance, dune closures and the handover of lost property. If a reserve borders the beach, check the access track as well.</p>
      <h2>Victoria</h2>
      <p>For mineral prospecting, check the <a href="https://earthresources.vic.gov.au/licensing-approvals?a=450967">Resources Victoria guide to recreational prospecting</a>. Check the miner’s right requirements and the list of permitted areas. Make sure a marked road on your map actually gives you a permitted route to the proposed area. Get the owner’s consent for private land.</p>
      <h2>New South Wales</h2>
      <p>For mineral fossicking in a state forest, begin with the <a href="https://www.service.nsw.gov.au/transaction/apply-for-a-permit-to-fossick-in-a-nsw-state-forest">Service NSW map and permit application</a>. Check the exact compartment before applying. A forest name can cover excluded areas, and other land tenures have separate arrangements.</p>
      <h2>Queensland</h2>
      <p>Use Queensland’s <a href="https://www.qld.gov.au/recreation/activities/areas-facilities/fossicking/licences-for-fossicking">fossicking licence page</a> and <a href="https://www.qld.gov.au/recreation/activities/areas-facilities/fossicking/designated-areas">area directory</a> together. Read the individual site conditions and the <a href="https://www.qld.gov.au/recreation/activities/areas-facilities/fossicking/rules/responsibilities">rules for equipment and restoration</a>. Confirm access arrangements with the landholder before travelling.</p>
      <h2>Western Australia</h2>
      <p>Follow the state’s <a href="https://www.wa.gov.au/service/natural-resources/mineral-resources/where-you-can-prospect-miners-right">land and tenure guide for a Miner’s Right</a>. Check the current tenure of each block. A granted exploration licence raises a separate question about a Section 40E permit. Get the answer before plotting a route across blocks.</p>
      <h2>South Australia and Tasmania</h2>
      <p>In <a href="https://energymining.sa.gov.au/industry/minerals-and-mining/exploration/fossicking">South Australia</a>, use the tenement map to identify current claims and leases. Check with the owner and the relevant tenement holder before entering. In <a href="https://www.mrt.tas.gov.au/prospecting_and_fossicking/fossicking_areas">Tasmania</a>, open the individual declared fossicking area record. Check the boundaries, entry route and permitted equipment before deciding whether a detector is appropriate.</p>
      <h2>Northern Territory and ACT</h2>
      <p>The <a href="https://fossicking.nt.gov.au/useful-information/information-bulletins/land-access">Northern Territory land access table</a> separates notice and consent requirements by tenure. Check them while there is still time to contact the holder. In the ACT, send <a href="https://www.parks.act.gov.au/contact-us">Parks and Conservation</a> the name of the reserve and ask about possession, use and disturbance before bringing a detector.</p>
      <h2>Protect Aboriginal cultural heritage</h2>
      <p>If you encounter a possible Aboriginal cultural place or object, leave it undisturbed. Keep the location private and contact the relevant heritage authority. Victoria’s <a href="https://www.firstpeoplesrelations.vic.gov.au/fact-sheet-aboriginal-quarries">guide to Aboriginal quarries</a> explains how the setting of even a small piece of stone can help tell a wider story.</p>
      <h2>Before you leave coverage</h2>
      <p>Save your access directions, permissions and the date of the map. Ask the manager about cultural heritage and restricted ground, and leave possible heritage objects in place. Repeat these checks each time you cross into another state or territory.</p>
    </Article>
  );
}
