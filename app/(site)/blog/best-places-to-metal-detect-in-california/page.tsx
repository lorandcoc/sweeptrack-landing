import { locationArticle } from "@/components/field/LocationArticle";

const guide = locationArticle(
  "best-places-to-metal-detect-in-california",
  "Check a California beach or inland site, understand Auburn’s detector order and plan a search for a lost ring with the land manager.",
  "2 min",
);
export const metadata = guide.metadata;

export default function Page() {
  const Article = guide.Article;
  return (
    <Article>
      <p>For a first outing in California, try a recently used private yard with written permission or ask a local beach manager about a small section of dry sand. Get the name of the managing agency before choosing a spot. A town name on a map can cover several differently managed beaches.</p>
      <h2>Check where the beach changes hands</h2>
      <p>Choose two obvious landmarks, such as a ramp and the nearest lifeguard tower. Send the manager a marked photo and ask if both ends are within its boundary. Ask separately about a hand scoop, wet sand, closed habitat and returning lost property. If only the dry sand is confirmed, stop short of the waterline even at low tide.</p>
      <h2>Read the posted order inland</h2>
      <p>The <a href="https://www.parks.ca.gov/pages/502/files/690-053-2026%20Metal%20Detectors%20-%20Auburn.pdf#page=1">Auburn State Recreation Area order (PDF)</a> illustrates why a check before driving matters. It restricts possession as well as use and specifies limited exceptions, including transport in a vehicle on a public road. Read the current order for your destination. A transport exception does not authorize a search along a trail.</p>
      <h2>Helping someone recover a ring</h2>
      <p>Have the owner retrace the last few minutes before the loss. Mark the towel, the path to the exit and where they handled their keys. Choose the smallest confirmed area and ask who should receive the ring. If the route crosses into another unit, finish the agreed patch and speak to the other manager before continuing.</p>
      <p>For public lands farther inland, check the <a href="https://www.blm.gov/Learn/Can-I-Keep-This">BLM collecting guide</a> and contact the local field office. Avoid historic workings and leave possible cultural objects in place.</p>
    </Article>
  );
}
