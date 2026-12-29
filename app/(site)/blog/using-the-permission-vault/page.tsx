import { blogMeta, articleJsonLd } from "@/lib/blog-meta";
import BlogPostFrame from "@/components/BlogPostFrame";

const SLUG = "using-the-permission-vault";
const TITLE = "Using the Permission Vault to Manage Landowner Permissions";
const DESCRIPTION = "Track your metal detecting permissions with expiry alerts, boundary maps, PDF letter generation, and landowner contact details all in one place.";
const IMAGE = "/screenshots/permission-vault.webp";
const PUBLISHED = "2026-04-08";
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
        readTime="5 min"
        publishedDate={PUBLISHED}
        updatedDate={UPDATED}
        relatedGuides={[
          { href: "/videos/field-history", title: "Watch how to find a visit by date" },
          { href: "/blog/metal-detecting-permission-letter-template", title: "Permission Letter Template" },
          { href: "/blog/setting-up-perimeter-guard", title: "Setting Up Perimeter Guard" },
        ]}
      >
          <p>Keeping track of permissions is one of those things that starts easy and gets complicated fast. One or two sites, you can remember. Ten sites across three counties with different landowners, expiry dates, and conditions? You need a system. The Permission Vault is that system.</p>

          <h2>Adding a Permission Entry</h2>
          <p>Tap Add Permission to create a new entry. Fill in the basics:</p>
          <ul>
            <li><strong>Site name:</strong> something you&apos;ll recognise (e.g., &ldquo;Thompson Farm, North Field&rdquo;)</li>
            <li><strong>Landowner name</strong> and contact (phone or email)</li>
            <li><strong>Access status:</strong> <em>Approved</em> (you have a yes), <em>Ask First</em> (still pending), or <em>Denied</em> (no access)</li>
            <li><strong>Permit number and dates:</strong> for sites where the permission is time-bound</li>
            <li><strong>Notes:</strong> any conditions like &ldquo;avoid the crop field east of the barn&rdquo;</li>
            <li><strong>Landowner signature:</strong> the landowner can sign on your phone&apos;s screen, in person</li>
          </ul>
          <p>Free users can store 1 entry; Pro unlocks unlimited.</p>

          <h2>Drawing the Boundary</h2>
          <p>With Pro, each permission entry can have a boundary drawn on a full-screen map. Tap Draw Boundary in the entry, then tap the map to mark the corners of your permitted area. Hold and drag a marker to move it, tap it to remove it, and switch the map to satellite to follow hedges and fences. Three points or more make a boundary, and you can also load a perimeter you saved in the Measurements library. This boundary feeds directly into Perimeter Guard: arm the guard from the entry, and while you&apos;re recording a session at this site, your phone vibrates as you near the edge and sounds an alarm if you stray outside.</p>

          <h2>Expiry Dates and Calendar Alerts</h2>
          <p>If a permission has a fixed duration (e.g., &ldquo;one year from today&rdquo;), set the end date. The entry then shows a countdown, such as &ldquo;Expires in 12 days&rdquo;, that turns yellow in the last 14 days and red in the last 7, and the Expiring soon filter at the top of the vault gathers every permit ending within 14 days. Add to Calendar puts the expiry day in your phone&apos;s calendar with an alert 14 days before it, or as early as is still possible when less time is left, so you have time to ask the landowner for renewal.</p>

          <h2>Generating a Permission Letter</h2>
          <p>Generate Letter, part of Pro, writes two kinds of letters: a <strong>Request</strong> letter to ask a new landowner for permission, and a <strong>Thank You</strong> letter to send after a productive visit. Pick the site and enter your name; the landowner&apos;s name fills in from the entry, and the app puts both and the site name into a polite, ready-to-send template. Generate &amp; Share PDF makes an A4 PDF to print, email, or share, and you can then copy the text to the clipboard as well. The Request letter ends with a box for the landowner to sign, print their name, and date, and when the entry has a boundary the PDF adds an &ldquo;Exhibit A&rdquo; page that shows it over satellite imagery. The signature stored in the entry is never added to a letter. Having a printed letter makes you look serious and increases your chances of getting a yes.</p>

          <h2>Import and Export</h2>
          <p>If you switch phones or want to share permission data with a detecting partner, Export saves your vault as a JSON file, to your phone or through the share sheet, and Import reads it on another device. On your phone the vault is encrypted with a key kept in Android Keystore, but the exported file is not: it holds names, contacts, and signatures as plain text, so keep it somewhere private. Cloud Backup (Pro) also carries the vault, and can encrypt the backup with a passphrase.</p>

          <h2>Linking to Perimeter Guard</h2>
          <p>The real power comes from the connection between the Permission Vault and Perimeter Guard. When you start a session at a saved site, tap Perimeter Guard on the entry, or pick the entry under Select Permission in the map&apos;s Guard options, and the guard arms on its boundary. No redrawing, no guessing where the edges were.</p>
      </BlogPostFrame>
    </>
  );
}
