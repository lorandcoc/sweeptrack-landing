import { blogMeta, articleJsonLd } from "@/lib/blog-meta";
import BlogPostFrame from "@/components/BlogPostFrame";

const SLUG = "exporting-sessions-gpx-kml-csv";
const TITLE = "Exporting Sessions as GPX, KML, or CSV";
const DESCRIPTION = "Export your metal detecting sessions in GPX, KML, CSV, or SweepTrack JSON format for use in Google Earth, Garmin devices, or Excel spreadsheets.";
const IMAGE = "/screenshots/more.webp";
const PUBLISHED = "2026-02-19";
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
        readTime="3 min"
        publishedDate={PUBLISHED}
        updatedDate={UPDATED}
        relatedGuides={[
          { href: "/blog/cloud-backup-google-drive", title: "Cloud Backup: Never Lose Your Detecting Data" },
          { href: "/blog/how-to-track-metal-detecting-sessions-gps", title: "Track Your Sessions with GPS" },
        ]}
      >
          <p>Your detecting data isn&apos;t locked inside the app. With Pro you can export any session in four different formats depending on what you want to do with it: view tracks in Google Earth, import them into a Garmin, analyse finds in a spreadsheet, or share with a detecting partner.</p>

          <h2>The Four Formats</h2>

          <p><strong>SweepTrack JSON:</strong> the full-fidelity format. It holds the whole session: the GPS track with timestamps, every find with all its fields (including the detector preset it was logged with), the session stats and tags, and the weather recorded with the session. Use it to bring a session back into the app, on the same phone or another one. Photos, videos, and audio notes stay on the phone, since the file only records where they were stored. To move a whole collection to a new phone, use Cloud Backup.</p>

          <p><strong>GPX (GPS Exchange Format):</strong> the universal GPS format. Your track is saved as track points with timestamps and, where it was recorded, elevation, split into separate segments wherever tracking resumed after a gap. Find locations are saved as named waypoints with their notes. Works with Google Earth, Garmin BaseCamp, GPS Visualizer, and almost every mapping tool. This is the format to use if you want to view your track on a computer.</p>

          <p><strong>KML (Keyhole Markup Language):</strong> Google Earth&apos;s native format. Similar to GPX but with styling information. Your track renders as a coloured line and finds appear as labelled pins. Open the file directly in Google Earth to see your session over its 3D terrain.</p>

          <p><strong>CSV (Comma-Separated Values):</strong> a spreadsheet file in three blocks: a summary of the session, a table of finds (type, name, notes, latitude, longitude, depth, value, weight, and time), and a table of track points (latitude, longitude, altitude, speed, and time). Distances are in metres, speeds in metres per second, and times are Unix timestamps in milliseconds. Open it in Excel, Google Sheets, or any spreadsheet tool. Good for analysing patterns, calculating statistics, or creating custom charts.</p>

          <h2>How to Export</h2>
          <ul>
            <li>Open any saved session from the History tab</li>
            <li>On its summary, tap Export Path</li>
            <li>Pick your format</li>
            <li>Tap Share to send the file to another app, or Save to choose where it goes on your phone</li>
          </ul>
          <p>The file is generated on the spot. Share sends it through email, messaging apps, or cloud drives, and Save puts it in any folder you pick. To export several sessions at once, select them in History and tap Export, which offers JSON, GPX, and CSV. Session export is part of Pro. Waypoints have an export of their own, to GPX, KML, or CSV, and that one is free.</p>

          <h2>Which Format Should You Use?</h2>
          <ul>
            <li>Keeping a copy of a session you can bring back into the app &rarr; SweepTrack JSON</li>
            <li>Moving everything, photos included, to a new phone &rarr; Cloud Backup</li>
            <li>Viewing in Google Earth or mapping software &rarr; GPX or KML</li>
            <li>Analysing in a spreadsheet &rarr; CSV</li>
            <li>Sharing with a detecting partner who also uses the app &rarr; SweepTrack JSON, which they can import into History for free</li>
          </ul>
      </BlogPostFrame>
    </>
  );
}
