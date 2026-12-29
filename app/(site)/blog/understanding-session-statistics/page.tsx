import Link from "next/link";
import { blogMeta, articleJsonLd } from "@/lib/blog-meta";
import BlogPostFrame from "@/components/BlogPostFrame";

const SLUG = "understanding-session-statistics";
const TITLE = "Understanding Your Session Statistics";
const DESCRIPTION = "Compare weekly, monthly and yearly metal detecting statistics. Check finds per session, active days, top locations and weather patterns.";
const IMAGE = "/screenshots/stats.webp";
const PUBLISHED = "2026-04-02";
const UPDATED = "2026-11-25";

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
        category="tutorials"
        readTime="4 min"
        publishedDate={PUBLISHED}
        updatedDate={UPDATED}
        relatedGuides={[
          { href: "/blog/how-to-track-metal-detecting-sessions-gps", title: "Track Your Sessions with GPS" },
          { href: "/blog/comparing-sessions-overlay-split", title: "Comparing Sessions: Overlay and Split View" },
        ]}
      >
          <p>Numbers tell a story that memory forgets. After 50 sessions, can you remember which one had the most finds? Which sites consistently produce? Whether you find more on damp days or dry ones? Your session statistics answer all of these automatically.</p>

          <h2>Time Filter</h2>
          <p>
            A longer visit can produce more finds even on less productive ground. Use the{" "}
            <Link href="/tools/compare-detecting-sessions">session comparison calculator</Link>{" "}
            to check the rate per hour for two visits.
          </p>
          <p>At the top of the Statistics screen, three tabs switch the entire screen between Weekly, Monthly, and Yearly views, covering the last 7, 30, or 365 days. Everything below recalculates instantly. Use Weekly to spot recent momentum, or Yearly to see your long-term progression.</p>

          <h2>Headline Numbers</h2>
          <p>The first panel gives you the period&apos;s totals for distance, finds, and duration, each with a small trend line. Under it, the Overview panel shows sessions, finds per session, active days, and treasure rate. All of these are free.</p>
          <ul>
            <li><strong>Sessions:</strong> how many detecting sessions you completed</li>
            <li><strong>Finds / session:</strong> your average haul per outing</li>
            <li><strong>Active days:</strong> the number of distinct days you went out</li>
            <li><strong>Treasure rate:</strong> the share of your finds logged as the Treasure type</li>
            <li><strong>Distance, Finds, Duration:</strong> ground covered, logged finds, and total time spent detecting</li>
          </ul>
          <p>The rest of the screen is Advanced Statistics, part of Pro: the Activity line, Weather insight, Top locations, and Top Sessions, plus the change against the previous period under each Overview number, such as &ldquo;vs last week&rdquo;.</p>

          <h2>Activity</h2>
          <p>Once the period holds two or more sessions, the Activity line tells you how many sessions you completed across how many active days, a quick read on whether you&apos;re detecting little and often or in bursts. Pair it with the period filter to spot dry spells or hot streaks.</p>

          <h2>Weather Insight</h2>
          <p>The app records the weather when each session starts. Once at least five sessions in the period have weather, the Weather insight line can name the soil moisture band (very low, low, moderate, or high) or the temperature band (cold, cool, warm, or hot) where your sessions averaged more than 20% more finds than usual, for example &ldquo;Best finds at moderate soil moisture&rdquo;. Over enough sessions, real data beats guesswork.</p>

          <h2>Top Locations</h2>
          <p>A ranked list of the three places that produced the most finds in the period, grouped by the place name the app gives each session (town and region), with the session count and find count for each. Tap one to open its latest session. Use this to plan return trips to your most reliable spots.</p>

          <h2>Top Sessions</h2>
          <p>A leaderboard of your three best sessions in the period, ranked by finds with Treasure finds counting double, showing the find count and distance for each. It&apos;s a quick way to identify which days and sites produced the best results, then tap a record-breaking session to open it and study its track.</p>
      </BlogPostFrame>
    </>
  );
}
