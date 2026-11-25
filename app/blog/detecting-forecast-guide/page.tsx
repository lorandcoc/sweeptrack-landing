import { blogMeta, articleJsonLd } from "@/lib/blog-meta";
import BlogPostFrame from "@/components/BlogPostFrame";

const SLUG = "detecting-forecast-guide";
const TITLE = "Detecting Forecast: Plan Every Session by the Numbers";
const DESCRIPTION = "Detecting Forecast scores soil moisture, wind, temperature, and rain into a 0-100 conditions index and a verdict for any place, with a 7-day outlook in Pro.";
const IMAGE = "/screenshots/forecast.webp";
const PUBLISHED = "2026-02-13";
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
          { href: "/blog/best-weather-conditions-for-metal-detecting", title: "Best Weather Conditions for Metal Detecting" },
          { href: "/blog/beach-metal-detecting-tide-timing", title: "Beach Metal Detecting: Tide Timing" },
          { href: "/blog/how-to-track-metal-detecting-sessions-gps", title: "How to Track Your Detecting Sessions with GPS" },
        ]}
      >
          <p>The Detecting Forecast is the one screen to open before you leave the house. It pulls the forecast for any place, scores four readings into a conditions index from 0 to 100, gives you a verdict, and shows exactly where the points came from. The app calls the index a rule of thumb, and it is best read as one.</p>

          <h2>The Conditions Index</h2>
          <p>At the top of the screen you get a single number, the conditions index, with a one-word rating:</p>
          <ul>
            <li><strong>80 to 100, Excellent:</strong> damp topsoil, light wind, mild air, and a dry window. Get out there.</li>
            <li><strong>60 to 79, Good:</strong> solid conditions, worth the trip.</li>
            <li><strong>40 to 59, Fair:</strong> workable, but you might want to pick your window.</li>
            <li><strong>20 to 39, Poor:</strong> dry or soaked soil, strong wind, or air far from mild. Tough session.</li>
            <li><strong>0 to 19, Bad:</strong> most of the readings are against you. Skip it.</li>
          </ul>
          <p>Beside the number sits a verdict: Green light, Caution, or Hold off. It reads the weather only. Green light needs an index of 60 or more, less than a 40 percent chance of rain in the next hour, and wind under 25 km/h. Hold off comes up when the index is under 30, the chance of rain in the next hour is over 70 percent, or the wind is over 40 km/h. Anything in between is Caution.</p>
          <p>A Green light says nothing about permission. That is the job of the Permits panel further down, which lists your active permits from the Permission Vault and any that expire within 14 days.</p>

          <h2>The Four Conditions That Matter</h2>
          <p>Under &ldquo;What goes into the index&rdquo; the screen lists the four readings, the points each one earned, and the most it can give. Together they make up the 100:</p>
          <ul>
            <li><strong>Soil moisture, up to 40 points.</strong> The forecast model&apos;s top 0 to 1 cm of soil. Full points between 0.20 and 0.40 m&sup3;/m&sup3;, and drier or wetter ground scores less.</li>
            <li><strong>Wind, up to 25 points.</strong> All 25 only in still air, and each km/h takes 0.8 off, so the wind points are gone at about 31 km/h. Above 25 km/h you start losing faint targets to wind noise even with headphones.</li>
            <li><strong>Temperature, up to 20 points.</strong> Full points at 18&deg;C, and each degree either side takes 0.8 off. Below 5&deg;C the ground hardens and your battery drains fast.</li>
            <li><strong>Precipitation, up to 15 points.</strong> Full points under 1 mm, and 5 points above that. A dry window is most comfortable, and the soil reading already rewards the damp ground that earlier rain leaves behind.</li>
          </ul>
          <p>The Conditions grid repeats those readings and adds feels-like temperature, humidity, dew point, gusts, pressure, maximum UV, and cloud cover. Sunrise and sunset sit in the weather card near the top, and the moon phase and your active detector preset share a row of their own.</p>

          <h2>Next 24 Hours and the 7-Day Forecast</h2>
          <p>Next 24 hours runs hour by hour with the temperature, the chance of rain, and the wind, which is how you pick the best window within a day. Below it, each day gets a row with its weather, high and low, chance of rain, and its own index. The free version shows today and tomorrow, and Pro shows the full 7-day forecast. Use it the night before to choose between today and tomorrow, or with Pro look a few days out to pick the best day of the weekend or plan a long drive.</p>
          <p className="post-note">Forecasts further out are less reliable, so check again the evening before a long drive.</p>

          <h2>Any Location, Not Just Here</h2>
          <p>By default the forecast uses your current GPS position. Type a town or place name into the search box at the top to check anywhere in the world. Planning a trip two counties over? Check it. Wondering if the beach a hundred miles away is worth the drive? Check that too. A tap on &ldquo;Use current location&rdquo; puts you back on your GPS fix. Near the US coast, the screen also shows the next high or low tide from the nearest NOAA station within 100 km.</p>

          <h2>Detecting Tips</h2>
          <p>At the bottom, Detecting tips lists short notes based on the current readings. You might see:</p>
          <ul>
            <li><em>Moist soil</em> when the top 0 to 1 cm is above 0.30.</li>
            <li><em>Dry soil</em> when it drops below 0.10.</li>
            <li><em>High wind, consider sheltered sites</em> when wind tops 25 km/h.</li>
            <li><em>Cold, battery drains faster</em> below 5&deg;C.</li>
            <li><em>Rain expected, waterproof gear</em> when precipitation passes 1 mm.</li>
            <li><em>High UV, wear sunscreen and stay hydrated</em> when the day&apos;s maximum UV is above 6.</li>
            <li><em>Conditions are favorable</em> when the index is 70 or higher.</li>
          </ul>
          <p>Tips only show when they apply, so you won&apos;t see noise on a perfect day.</p>

          <h2>Field Tips</h2>
          <ul>
            <li>The sweet spot is usually 24 to 48 hours after rain, when the ground is damp but not muddy.</li>
            <li>Check the forecast the night before, then use Next 24 hours to set your alarm for the calmest, driest hours.</li>
            <li>Don&apos;t write off a Fair rating. If the breakdown shows wind is the only drag, a sheltered wood-edge site can still produce.</li>
            <li>In summer, check early in the morning. Temperature and wind are usually lower, so the index tends to be higher.</li>
            <li>Compare two or three sites by searching them one after the other. The one with the best index wins the day.</li>
          </ul>
      </BlogPostFrame>
    </>
  );
}
