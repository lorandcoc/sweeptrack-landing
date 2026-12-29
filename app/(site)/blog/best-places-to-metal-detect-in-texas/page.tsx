import { locationArticle } from "@/components/field/LocationArticle";

const guide = locationArticle(
  "best-places-to-metal-detect-in-texas",
  "Plan a private field visit in Texas, separate artifact permits from ordinary land access and ask a parks office about a recent loss.",
  "2 min",
);
export const metadata = guide.metadata;

export default function Page() {
  const Article = guide.Article;
  return (
    <Article>
      <p>A private yard or ranch with a clearly marked search area is a practical starting point in Texas. Ask for the route in and out, the working hours of the property and which areas the owner wants left alone. Confirm any restrictions that apply to the parcel itself.</p>
      <h2>Write down the fence line</h2>
      <p>For a ranch visit, draw the gate, parking spot and agreed boundary on the same sketch. Have the owner distinguish the home pasture from any leased land. Agree how you will avoid livestock, stock tanks and buried services, and who will receive identifiable recent losses.</p>
      <h2>What about public property?</h2>
      <p>The <a href="https://thc.texas.gov/preserve/archeology-texas/archeology-faq">Texas Historical Commission</a> distinguishes permission to detect from the antiquities permit needed to collect artifacts on public property. That permit is for qualified professional archaeologists. Leave possible artifacts in place and tell the manager privately.</p>
      <p>The <a href="https://tpwd.texas.gov/publications/pwdpubs/media/pwd_bk_p4000_1941.pdf#page=14">Texas Parks and Wildlife host manual (PDF)</a> warns against detecting in state parks. Leave your detector behind on a state park visit. A city park or Gulf beach has its own manager who can answer questions about that particular stretch.</p>
      <h2>Ask about a specific lost item</h2>
      <p>Give staff the time of the loss, an approximate area and a contact number. Ask whether staff can help or authorize recovery. Keep identifying details private so the owner can verify a match.</p>
    </Article>
  );
}
