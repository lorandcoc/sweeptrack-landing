import { blogMeta, articleJsonLd } from "@/lib/blog-meta";
import BlogPostFrame from "@/components/BlogPostFrame";

const SLUG = "cloud-backup-google-drive";
const TITLE = "Cloud Backup: Never Lose Your Detecting Data";
const DESCRIPTION = "Back up your metal detecting sessions, finds, permissions, and settings to Google Drive so you never lose your data when switching phones.";
const IMAGE = "/screenshots/more.webp";
const PUBLISHED = "2026-02-07";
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
          { href: "/blog/exporting-sessions-gpx-kml-csv", title: "Exporting Sessions as GPX, KML, or CSV" },
          { href: "/blog/logging-finds-photo-video-audio", title: "Logging Finds with Photos and Audio Notes" },
        ]}
      >
          <p>Losing months of detecting sessions and carefully logged finds to a dead phone or a factory reset is painful. Cloud Backup, part of Pro, copies everything to your Google Drive so it&apos;s always recoverable.</p>

          <h2>Connecting Your Google Account</h2>
          <p>Open Cloud Backup from the More tab and tap Connect Google Account. The app asks for Google Drive&apos;s per-file access, which covers only the files and folders the app creates itself, so it cannot see or touch any of your other files. Backups go into a folder called SweepTrack Backups unless you pick or create a different one under Backup Folder. Once connected, the screen shows the account you&apos;re connected as.</p>

          <h2>What Gets Backed Up</h2>
          <p>A backup includes everything you&apos;d need to fully restore your detecting setup:</p>
          <ul>
            <li><strong>All sessions:</strong> GPS tracks, finds, timestamps, statistics, and the weather recorded with each session</li>
            <li><strong>Find media:</strong> photos, videos, and audio notes, while Include media is on (it is by default)</li>
            <li><strong>Waypoints, map overlays, and Detector Presets</strong></li>
            <li><strong>Measurements:</strong> the measurements and perimeters you saved</li>
            <li><strong>Permission Vault:</strong> all permission entries with boundaries and contact details</li>
            <li><strong>App settings:</strong> theme, appearance, units, and language</li>
          </ul>

          <h2>Creating a Backup</h2>
          <p>You have two options: &ldquo;Create Backup&rdquo; uploads directly to your connected Google Drive. &ldquo;Export to File&rdquo; saves the backup to your phone so you can store it wherever you want. Either way, the backup file contains your full detecting history.</p>
          <p>Turn on Encrypt backups and each backup is wrapped in AES-256 with a passphrase before it goes to Drive. The passphrase needs at least 12 characters, you&apos;ll need it to restore on a new phone, and it can&apos;t be recovered if you lose it, so keep it somewhere safe.</p>

          <h2>Restoring on a New Device</h2>
          <p>Install the app on your new phone and make sure Pro is active there: Restore Purchases on the Pro screen brings back a purchase made with the same Google account. Then open Cloud Backup, connect the same Google account, and tap Restore from Drive. Pick the backup you want from the list, enter its passphrase if it is encrypted, and restart the app when the restore finishes. Your sessions, finds, and permissions come back as they were.</p>
          <p>Finish any running session before you restore. Sessions in the backup replace the same sessions on the phone, and sessions recorded since the backup are kept. Waypoints and map overlays on the phone are replaced by the ones in the backup. A file saved with Export to File comes back through Restore from File.</p>

          <h2>Auto-Backup</h2>
          <p>Turn on Auto-Backup and the app backs up once a day on Wi-Fi, on days you open it, and keeps the 7 newest automatic backups. It never removes the backups you make yourself. Because it only runs on days you open the app, a day you don&apos;t open it has no backup, and a session you record after that day&apos;s backup only goes into the next one. After a big outing, tap Create Backup yourself.</p>
      </BlogPostFrame>
    </>
  );
}
