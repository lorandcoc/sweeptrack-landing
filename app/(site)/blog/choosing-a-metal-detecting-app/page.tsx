import Image from "next/image";
import Link from "next/link";
import BlogPostFrame from "@/components/BlogPostFrame";
import { articleJsonLd, blogMeta } from "@/lib/blog-meta";
import { sitePlayUrl } from "@/lib/playStore";
import { POSTS_BY_SLUG } from "@/lib/posts";
import route from "@/public/demos/continue-session.webp";
import find from "@/public/demos/return-here.webp";

const post = POSTS_BY_SLUG.get("choosing-a-metal-detecting-app")!;
const details = {
  ...post,
  description: "Compare a map pin, a GPS tracker and a metal detecting app. Try a two-visit field test with your screen locked, a marked find and a deliberate gap.",
  author: { "@type": "Organization", name: "Loriba", url: "https://sweeptrack.pro" },
};
const meta = blogMeta(details);
export const metadata = {
  ...meta,
  openGraph: { ...meta.openGraph, type: "article" as const, authors: [details.author.name] },
};

export default function ChoosingAnApp() {
  const schema = {
    ...articleJsonLd({ ...details, image: "/demos/continue-session.webp" }),
    author: details.author,
    inLanguage: "en",
    isPartOf: { "@id": "https://sweeptrack.pro/blog#blog" },
    mentions: { "@id": "https://sweeptrack.pro/#app" },
  };
  return (
    <>
      <script type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <BlogPostFrame
        title={post.title} publishedDate={post.publishedDate} category={post.category}
        readTime="4 min"
        relatedGuides={[
          { href: "/blog/how-to-track-metal-detecting-sessions-gps", title: "Read a GPS track from three visits" },
          { href: "/blog/logging-finds-photo-video-audio", title: "Keep photos and notes with each find" },
          { href: "/blog/exporting-sessions-gpx-kml-csv", title: "Choose an export format for your records" },
        ]}
      >
        <p>
          A <strong>field companion app for metal detecting</strong> uses your phone’s GPS to record
          where you walked and where you dug each find. Your metal detector still finds the targets.
          The best test of the app comes on your second visit. Can you walk back to a button you dug,
          then pick up the row you left unfinished?
        </p>
        <p className="post-note">
          Loriba makes <Link href="/">SweepTrack Pro</Link> for Android. You can try the same exercise
          with any mapping app, using your own phone and a familiar patch of ground.
        </p>
        <h2>When is a saved pin enough?</h2>
        <p>
          Suppose you found a brass button near a gate. A pin and a photo may be all you need to
          find the gate again. Now suppose you worked along both sides of the hedge and want to
          spend Saturday on the stretch you skipped. Even a dozen pins leave the same question
          unanswered. Did you pass through that empty patch and find nothing?
        </p>
        <div className="post-table" role="region" aria-label="Which recording method to try" tabIndex={0}>
          <table>
            <thead>
              <tr><th scope="col">Start with</th><th scope="col">What you want to remember</th><th scope="col">Check before committing</th></tr>
            </thead>
            <tbody>
              <tr><td>Map pins</td><td>A gate, a target or a meeting point.</td><td>Can you reopen the pin with a photo and a note?</td></tr>
              <tr><td>GPS recorder</td><td>The route you walked, including quiet stretches.</td><td>Can you see yesterday’s track while recording today’s?</td></tr>
              <tr><td>Detecting log</td><td>Which finds came from each pass.</td><td>Can you mark the spot with one tap and identify the find later?</td></tr>
              <tr><td>Detector software</td><td>Readings sent directly by your machine.</td><td>Does the manufacturer support your exact model and phone?</td></tr>
            </tbody>
          </table>
        </div>

        <h2 id="field-test">Try a two-visit field test</h2>
        <p>
          Pick a place where you have permission to walk. A gate and a tree make useful landmarks.
          Use a glove as your practice find and take it with you when you leave. You can do both
          visits on the same day, without digging.
        </p>
        <ol>
          <li><strong>Walk a U.</strong> Start recording in the open. Walk a long row with your screen locked, turn across the top and walk back along a second row. Leave a wide strip between the rows.</li>
          <li><strong>Mark the glove.</strong> Halfway back, set down your glove and pin it before walking away. Add a photo with the tree in the background. Give the record a short code such as G1. On a real trip, write the same code on the finds bag.</li>
          <li><strong>Save and close.</strong> Check the first row for jumps or a straight line cutting across the turn. If it looks wrong, repeat that stretch with the screen on. A difference is a reason to check background location and power settings.</li>
          <li><strong>Start a second visit.</strong> Reopen the first route and walk the strip you left clear. Look for your old route and the new line together. Save the second visit and check that you can still open each day’s finds separately.</li>
          <li><strong>Recover the spot.</strong> Search for G1 and walk back using the saved pin. Compare the tree in the photo with what you see. Note how far you are from the glove when the app says you’ve arrived.</li>
        </ol>
        <p>
          <a href="/field-test.csv" download>Download the two-app comparison sheet (CSV)</a>.
          Give each app the same route. Write down what actually happened, including any feature
          that asked you to pay.
        </p>
        <figure>
          <div className="mx-auto grid max-w-[34rem] grid-cols-2 gap-3 sm:gap-6">
            <Image src={route} alt="A new green GPS route between two earlier dashed routes"
              sizes="(max-width: 600px) 43vw, 260px" className="phone-frame w-full h-auto" />
            <Image src={find} alt="Return Here showing the direction and distance to a saved find"
              sizes="(max-width: 600px) 43vw, 260px" className="phone-frame w-full h-auto" />
          </div>
          <figcaption>
            Two separate questions in SweepTrack Pro. The route shows where to resume.
            The arrow points toward one find. Both screens use simulated visits.
          </figcaption>
        </figure>
        <p>
          Treat a thin gap with care. GPS follows your phone, and the coil swings out to either side.
          A line can drift even when you walk the same row twice. Try the test again with a narrower
          gap to see what your own setup can distinguish.
        </p>

        <h2>What still works without cell service?</h2>
        <p>
          Try opening a part of the map you haven’t viewed recently with mobile data and Wi-Fi off.
          A familiar map may still be in the phone’s cache. Check the background map and the recorded
          route separately, then reopen the find and its photo before reconnecting.
        </p>
        <p>
          SweepTrack Pro records tracks and finds offline. Downloadable
          {" "}<Link href="/blog/downloading-offline-maps">USGS imagery and topo maps</Link> require
          Pro and cover the United States only. In the UK, for example, you can still record your GPS
          route without a signal. If a detailed offline UK map is essential, choose a map source with
          downloads for your area. Radar group updates need a connection.
        </p>

        <h2>What can you do free in SweepTrack Pro?</h2>
        <p>
          The free Android app records up to 10 sessions per month. Each find can have a type,
          name, notes and one photo. In <strong>History</strong>, open the first visit and tap
          {" "}<Link href="/videos/continue-session">Continue session</Link> to try the second walk.
          For the glove test, open the find and tap <Link href="/videos/return-here">Return here</Link>.
          You can use any detector. SweepTrack doesn’t read signals from the machine.
        </p>
        <p>
          <Link href="/pricing">Pro is a one-time purchase</Link>. It adds unlimited sessions,
          comparisons of separately recorded visits, imported map overlays and session exports
          including GPX, KML and CSV. Before sharing an export, check for coordinates you want
          to keep private.
        </p>
        <p>
          On Google Play the listing is
          {" "}<a href={sitePlayUrl("blog-" + post.slug)}>SweepTrack Metal Detecting App by Loriba</a>.
          The separate <Link href="/radar">SweepTrack Radar</Link> app lets friends join a live group.
        </p>
      </BlogPostFrame>
    </>
  );
}
