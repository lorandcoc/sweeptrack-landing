import { blogMeta, articleJsonLd } from "@/lib/blog-meta";
import { RADAR_PLAY_URL, RADAR_SITE_URL } from "@/lib/playStore";
import BlogPostFrame from "@/components/BlogPostFrame";

const SLUG = "detecting-as-a-group-with-radar";
const TITLE = "Detecting as a Group: Live Positions with Radar";
const DESCRIPTION =
  "Share a live group map on a dig with SweepTrack Radar or SweepTrack Pro. Join for free, find a teammate, or mark a meeting point.";
const IMAGE = "/screenshots/radar.webp";
const PUBLISHED = "2026-06-24";
const UPDATED = "2026-12-28";

export const metadata = blogMeta({ slug: SLUG, title: TITLE, description: DESCRIPTION, publishedDate: PUBLISHED, updatedDate: UPDATED });

export default function Post() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd({ slug: SLUG, title: TITLE, description: DESCRIPTION, image: IMAGE, publishedDate: PUBLISHED, updatedDate: UPDATED })) }}
      />
      <BlogPostFrame
        title={TITLE}
        category="guides"
        readTime="4 min"
        publishedDate={PUBLISHED}
        updatedDate={UPDATED}
        relatedGuides={[
          { href: "/blog/how-to-track-metal-detecting-sessions-gps", title: "How to Track Your Sessions with GPS" },
          { href: "/blog/setting-up-perimeter-guard", title: "Setting Up Perimeter Guard" },
        ]}
      >
          <p>Detecting with friends usually means a lot of looking up and waving across a field. Radar replaces that with one live map the whole group shares. You see each other move, with distance and direction to every member, plus the safety tools that matter once a group spreads out over open ground. Tap Radar on the map in SweepTrack Pro, or use the standalone <a href={RADAR_SITE_URL}>SweepTrack Radar app</a> on Android. Both apps show the same group.</p>

          <h2>Join in seconds, with no account</h2>
          <p>One person starts a group and shares its eight-character code, a QR code, or a link. Everyone else joins by typing the code or scanning the QR. There is no account, no email, and no sign-up: you enter the name the group will see, accept the group rules, and you are in. Anyone who has the code can join and see your position, so share it only with people you know and trust.</p>

          <h2>See the whole group at a glance</h2>
          <p>Each member shows on the map with their name, in the marker color and icon they chose, and a small arrow shows which way they are heading while they move. The member list gives the distance, bearing, and walking time to each person, and shows a teammate&apos;s battery once it falls to 40 percent or less. A status tells you whether a dot is current: Online, Lagging after about 80 seconds without an update, Stale after about two and a half minutes, or Paused. Stale members move to an Unaccounted list, their last known spot gets a dashed halo, and an alert tells you when a teammate has stopped updating.</p>

          <h2>Tools for working a site together</h2>
          <p>A shared base marks where the car is, so nobody has to remember the way out. The person who started the group sets it. Anyone can drop shared pins the whole group sees, marked Dig, Find, Rally point, or Hazard, or keep a Private spot that only you see and that stays on your phone. A guide arrow points you to any member, pin, private spot, or the base. When words are too slow, eight quick messages such as &ldquo;Wait for me&rdquo;, &ldquo;Where are you?&rdquo; and &ldquo;Found something!&rdquo; go to the group with one tap. A daylight chip shows how much light is left, and once a base is set it tells you what time to leave to walk back to it before dark.</p>

          <h2>Safety, and your privacy</h2>
          <p>SOS is the one that counts. After you confirm it, the whole group is alerted with your location, and the app keeps retrying if the alert is not delivered. Your position keeps going out while the SOS is up, even if you had paused sharing, and a teammate&apos;s SOS reaches you with the phone in your pocket. SOS alerts your group only. It does not call emergency services. If the connection drops, the Your position sheet gives you your coordinates to read out over a radio.</p>
          <p>While you are in a group, Radar keeps sharing with the screen off, and a notification shows that it is. The app asks to run without battery optimization, because some phones otherwise stop sharing in the background. It does not ask for Android&apos;s background location permission, it does not track you between outings, and leaving a group removes your entry. Pause stops new updates whenever you like, and the group keeps your last position until you resume. Groups end after 12 hours, and the person who started one can extend it by another 12.</p>

          <h2>Who needs to pay?</h2>
          <p>Joining is free in either app. Guests can <a href={RADAR_PLAY_URL}>get SweepTrack Radar on Google Play</a> and open the invite from the host. Anyone already using SweepTrack Pro can join from the map.</p>
          <p>The standalone app includes a three-hour trial for your first trip as host. After that, only the host needs paid access. SweepTrack Pro Premium includes hosting in both apps. Open Pro on the same phone before returning to Radar.</p>
      </BlogPostFrame>
    </>
  );
}
