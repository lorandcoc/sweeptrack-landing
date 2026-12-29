import Link from "next/link";
import BlogPostFrame from "@/components/BlogPostFrame";
import { articleJsonLd, blogMeta } from "@/lib/blog-meta";
import { POSTS_BY_SLUG } from "@/lib/posts";

const post = POSTS_BY_SLUG.get("where-to-metal-detect-near-me")!;
const details = {
  ...post,
  description: "Find places to metal detect near you. Check official park maps and beach rules by state, or draft a free permission letter for a private field.",
  author: { "@type": "Organization", name: "Loriba", url: "https://sweeptrack.pro" },
};

export const metadata = blogMeta(details);

export default function Post() {
  const schema = {
    ...articleJsonLd({ ...details, image: "/screenshots/offline-maps.webp" }),
    inLanguage: "en",
    isPartOf: { "@id": "https://sweeptrack.pro/blog#blog" },
    mentions: { "@id": "https://sweeptrack.pro/#app" },
  };
  return (
    <>
      <script type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <BlogPostFrame
        title={post.title} category={post.category} readTime="3 min"
        publishedDate={post.publishedDate} updatedDate={post.updatedDate}
        relatedGuides={[
          { href: "/blog/metal-detecting-in-public-parks", title: "Check the rules for a public park" },
          { href: "/blog/how-to-grid-a-field-metal-detecting", title: "Lay out your first search lanes" },
          { href: "/blog/using-the-permission-vault", title: "Keep permission records with a field map" },
        ]}
      >
        <p>
          The easiest places to metal detect near you are a yard you have permission to search,
          a beach with a designated detecting area, or a park that publishes a detecting map.
          Start with a place close enough to revisit. Check whether you can use a detector,
          recover a target and keep a find. The answers can differ even within one park.
        </p>

        <h2>Start with your state or country</h2>
        <p>
          In the US, <Link href="/blog/metal-detecting-laws-in-the-us">choose your state</Link>{" "}
          to find the agency that manages state parks. For local examples, start with{" "}
          <Link href="/blog/best-places-to-metal-detect-in-california">California</Link>,{" "}
          <Link href="/blog/best-places-to-metal-detect-in-florida">Florida</Link>,{" "}
          <Link href="/blog/best-places-to-metal-detect-in-ohio">Ohio</Link>,{" "}
          <Link href="/blog/best-places-to-metal-detect-in-texas">Texas</Link> or{" "}
          <Link href="/blog/best-places-to-metal-detect-in-virginia">Virginia</Link>.
          For a city park, check with the city about the particular stretch you want to search.
        </p>
        <p>
          Outside the US, check the guides for{" "}
          <Link href="/blog/metal-detecting-laws-in-the-uk">the UK</Link>,{" "}
          <Link href="/blog/metal-detecting-laws-in-germany">Germany</Link> and{" "}
          <Link href="/blog/metal-detecting-laws-in-australia">Australia</Link>.
          For Romania, use the{" "}
          <a href="https://ro.sweeptrack.pro/pot-detecta-aici" hrefLang="ro">county checklist in Romanian</a>.
        </p>

        <h2>Find the right map for a nearby park or beach</h2>
        <ol>
          <li>Pick a park on your street map. Look up its official page to see who manages it.
            A city, county and state can run different stretches of the same shoreline.</li>
          <li>Search for the park’s full name plus “metal detecting” and “permit”.
            Look for a map that shows the permitted area and a date on the rules.</li>
          <li>Zoom in on two landmarks you can recognize on foot, such as a boardwalk and a boat ramp.
            Ask the park office about the stretch between them. Check for closures and signs when you arrive.</li>
        </ol>
        <p>
          In Michigan, Grand Haven State Park appears on the open list, while Brighton Recreation
          Area has a map showing the sections you can search. Michigan requires staff to check
          recovered items and asks visitors to leave artifacts in place. See the{" "}
          <a href="https://www.michigan.gov/dnr/places/state-parks/metal-detecting">Michigan DNR park list and maps</a>.
        </p>
        <p>
          In Washington, register before detecting in a state park. Only parts of approved parks are open.
          The <a href="https://parks.wa.gov/find-activity/activity-search/metal-detecting">Washington State Parks registration page</a>{" "}
          links to the list and explains where to find each map. For a city beach in either state,
          check with the city first.
        </p>

        <h2>What to ask before you go</h2>
        <p className="post-note">
          “Hi, I’d like to use a metal detector on the dry sand between the boardwalk and the boat ramp
          on Saturday. Is that stretch open? Do I need a permit? Can I use a hand scoop, and where should
          I take anything I find? Could you send me the current map or written rules?”
        </p>
        <p>
          Save the reply, the map and the date together. If the boundary is unclear or you cannot
          confirm access, pick another spot. For a private yard or field,{" "}
          <Link href="/tools/metal-detecting-permission-letter">draft a permission letter</Link>{" "}
          with a description of the boundary and the dates you want to visit.
        </p>

        <h2>Three places to check on private land</h2>
        <ul>
          <li><strong>A back yard.</strong> Ask where the washing line or swing used to be.
            Start with a small patch the owner is comfortable letting you search.</li>
          <li><strong>A former picnic field.</strong> Look for a photograph showing where visitors
            sat or queued. Ask the owner about the edges of that area and any recent landscaping.</li>
          <li><strong>A farm lane.</strong> Compare two editions of the same sheet in{" "}
            <a href="https://ngmdb.usgs.gov/topoview/">USGS topoView</a> to see where a gate or lane moved.
            Check the <Link href="/blog/how-to-use-old-maps-for-metal-detecting">old map against today’s landmarks</Link>
            {" "}before asking about a specific strip.</li>
        </ul>
        <p>
          Confirm who can grant access. Agree on dates, boundaries, recovery methods and what to do
          with finds. Use the <Link href="/blog/metal-detecting-permission-letter-template">printable permission form</Link>{" "}
          to record the agreement. Check local restrictions and avoid protected sites.
        </p>

        <h2>Keep a record for the next visit</h2>
        <p>
          Say the owner agrees to the west side of a lane up to the oak tree. Write that in the record
          and mark the oak. In SweepTrack, a <Link href="/blog/choosing-a-metal-detecting-app">field companion app for Android</Link>,
          you can save a waypoint and record your GPS route without cell service. With Pro, draw the
          agreed area in Permission Vault and <Link href="/videos/field-history">review past visits to that field</Link>.
        </p>
        <p>
          Phone GPS can drift. Use the landmarks and written agreement to decide where to stop.
          For a US trip without reception, you can{" "}
          <Link href="/blog/downloading-offline-maps">download a USGS map with Pro</Link> before leaving home.
        </p>
      </BlogPostFrame>
    </>
  );
}
