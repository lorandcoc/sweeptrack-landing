import { locationArticle } from "@/components/field/LocationArticle";

const guide = locationArticle(
  "metal-detecting-laws-in-germany",
  "Find your German state archaeology office. Learn what to ask about a Nachforschungsgenehmigung, with examples from Schleswig-Holstein and Baden-Württemberg.",
  "3 min",
);
export const metadata = guide.metadata;

export default function Page() {
  const Article = guide.Article;
  return (
    <Article>
      <p>Start with the <em>Bundesland</em> where the parcel lies. In Germany the archaeological authority and the procedure can change across a state boundary. Ask the authority about your purpose, including whether you plan to recover anything from the ground, before arranging access with the owner.</p>
      <h2>Find the right archaeology office</h2>
      <p>The <a href="https://www.landesarchaeologien.de/der-verband/ehrenamt-in-der-archaeologie">Verband der Landesarchäologien</a> points volunteers towards the regional services. Look for <em>Landesarchäologie</em> or <em>Denkmalpflege</em> for the state. Send the municipality, parcel reference, a sketch, the proposed date and the tools you plan to carry. Ask if a <em>Nachforschungsgenehmigung</em>, a permit for searching, is required and which office can issue it.</p>
      <h2>Contacts for all 16 states</h2>
      <p>Choose your state below. The association lists the heritage offices in German. Where several offices appear, identify your district or ask which one covers your municipality.</p>
      <nav className="grid gap-x-6 gap-y-3 text-base sm:grid-cols-2" lang="de" aria-label="Denkmalbehörden nach Bundesland">
        <a href="https://www.landesarchaeologien.de/die-laender/baden-wuerttemberg/denkmalfachbehoerden">Baden-Württemberg</a>
        <a href="https://www.landesarchaeologien.de/die-laender/bayern/denkmalfachbehoerden">Bayern</a>
        <a href="https://www.landesarchaeologien.de/die-laender/berlin/denkmalschutzbehoerden">Berlin</a>
        <a href="https://www.landesarchaeologien.de/die-laender/brandenburg/denkmalschutzbehoerden">Brandenburg</a>
        <a href="https://www.landesarchaeologien.de/die-laender/bremen/denkmalschutzbehoerden">Bremen</a>
        <a href="https://www.landesarchaeologien.de/die-laender/hamburg/denkmalschutzbehoerden">Hamburg</a>
        <a href="https://www.landesarchaeologien.de/die-laender/hessen/denkmalschutzbehoerden">Hessen</a>
        <a href="https://www.landesarchaeologien.de/die-laender/mecklenburg-vorpommern/denkmalschutzbehoerden">Mecklenburg-Vorpommern</a>
        <a href="https://www.landesarchaeologien.de/die-laender/niedersachsen/denkmalschutzbehoerden">Niedersachsen</a>
        <a href="https://www.landesarchaeologien.de/die-laender/nordrhein-westfalen/denkmalschutzbehoerden">Nordrhein-Westfalen</a>
        <a href="https://www.landesarchaeologien.de/die-laender/rheinland-pfalz/denkmalschutzbehoerden">Rheinland-Pfalz</a>
        <a href="https://www.landesarchaeologien.de/die-laender/saarland/denkmalschutzbehoerden">Saarland</a>
        <a href="https://www.landesarchaeologien.de/die-laender/sachsen/denkmalschutzbehoerden">Sachsen</a>
        <a href="https://www.landesarchaeologien.de/die-laender/sachsen-anhalt/denkmalschutzbehoerden">Sachsen-Anhalt</a>
        <a href="https://www.landesarchaeologien.de/die-laender/schleswig-holstein/denkmalschutzbehoerden">Schleswig-Holstein</a>
        <a href="https://www.landesarchaeologien.de/die-laender/thuerigen/denkmalschutzbehoerden">Thüringen</a>
      </nav>
      <h2>Schleswig-Holstein</h2>
      <p>The <a href="https://www.schleswig-holstein.de/DE/landesregierung/ministerien-behoerden/ALSH/Detektorinfos">state archaeological office</a> explains that a detector needs authorization even on private land. Read its information about training and the scope of approval before choosing an area. Check whether a particular parcel falls within any written authorization you hold.</p>
      <h2>Baden-Württemberg</h2>
      <p>The <a href="https://www.denkmalpflege-bw.de/denkmale/projekte/archaeologische-denkmalpflege/interdisziplinaere-projekte/faq-sondengehen/sondengehen-in-bw">state heritage service</a> explains why context can be lost when an object is removed. Its <a href="https://www.denkmalpflege-bw.de/denkmale/projekte/archaeologische-denkmalpflege/interdisziplinaere-projekte/faq-sondengehen/im-auftrag-des-lad">guidance on working with the office</a> says hobby search permits are generally not issued. If archaeology interests you, ask about supervised work and training.</p>
      <h2>A short enquiry in German</h2>
      <p lang="de">„Ich möchte auf dem markierten Grundstück in [Gemeinde] einen Metalldetektor verwenden, um [Zweck] zu verfolgen. Welche Genehmigungen brauche ich für die Suche und die Bergung? Welche Flächen sind ausgeschlossen und wem melde ich Funde?“</p>
      <p>Attach the marked plan and replace the brackets with the municipality and your exact purpose. Wait for a clear response and the necessary permissions. Keep a second state’s office details handy if the route crosses a border.</p>
    </Article>
  );
}
