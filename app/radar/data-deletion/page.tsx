import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { I18nProvider } from "@/lib/i18n";
import { getDictionary } from "@/lib/getDictionary";

export const metadata: Metadata = {
  title: "Delete your SweepTrack Radar data",
  description: "Remove your Radar profile and trip data, or request deletion by email even after uninstalling the app.",
  alternates: { canonical: "/radar/data-deletion" },
};

export default function RadarDataDeletion() {
  return (
    <I18nProvider initialLocale="en" initialDict={getDictionary("en")}>
      <Header />
      <main className="flex-1 px-5 py-12">
        <article className="mx-auto max-w-2xl space-y-9 text-foreground/90 leading-relaxed">
          <header className="space-y-3">
            <p className="text-sm font-semibold text-accent">SweepTrack Radar · Android</p>
            <h1 className="text-3xl font-bold tracking-tight text-foreground">Delete your Radar data</h1>
            <p>You can request deletion without reinstalling the app or signing in.</p>
          </header>
          <section aria-labelledby="by-email" className="space-y-4 rounded-2xl border border-accent/40 bg-accent/5 p-5">
            <h2 id="by-email" className="text-xl font-semibold text-foreground">Request deletion by email</h2>
            <p>
              Email <strong>support@sweeptrack.pro</strong> with the subject “SweepTrack Radar deletion”.
              Tell us what you want removed. For trip data, the approximate date and the nickname
              you used can help us locate your contributions.
            </p>
            <a className="inline-flex min-h-12 items-center rounded-full bg-accent px-5 py-3 font-semibold text-on-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              href="mailto:support@sweeptrack.pro?subject=SweepTrack%20Radar%20deletion">
              Email a deletion request
            </a>
            <p className="text-sm">
              Please leave out live invite codes, exact locations, passwords, payment details and
              other members’ information. We may ask for more information to verify your request.
              Because sign-in is anonymous, a nickname alone may be insufficient.
            </p>
          </section>
          <section aria-labelledby="in-app" className="space-y-3">
            <h2 id="in-app" className="text-xl font-semibold text-foreground">If you still have the app</h2>
            <ol className="list-decimal space-y-2 pl-5">
              <li>Connect to the internet and open SweepTrack Radar.</li>
              <li>Open <strong>Settings</strong> and select <strong>Delete my data</strong>.</li>
              <li>Confirm and wait for completion. If it fails, reconnect and retry before uninstalling.</li>
            </ol>
            <p>
              This stops local sharing, requests removal of your presence and accessible contributions
              in identifiable trips, removes your anonymous Firebase sign-in and clears your local
              profile, saved spots and trail. The action is permanent.
            </p>
          </section>
          <section aria-labelledby="retention" className="space-y-3">
            <h2 id="retention" className="text-xl font-semibold text-foreground">What can remain</h2>
            <ul className="list-disc space-y-3 pl-5">
              <li><strong>Shared trips.</strong> Earlier guest contributions, shared bases and host details may remain.
                Timed trips qualify for cleanup seven days after expiry, unless extended.
                Removal happens when cleanup runs. We review records without a reliable expiry individually.</li>
              <li><strong>Copies.</strong> Clear local app storage to remove cached data after completing deletion.
                Remove GPX and KML exports separately. We cannot recall another participant’s copies.</li>
              <li><strong>Provider records.</strong> Firebase starts removing crash traces and related IDs after
                90 days. Some authentication data can take up to 180 days to clear after deletion starts.
                We can help with requests to our providers.</li>
              <li><strong>Purchases.</strong> Deletion does not cancel a subscription. Manage subscriptions in{" "}
                <a className="text-accent underline" href="https://play.google.com/store/account/subscriptions">Google Play</a>.
                Google Play and RevenueCat may retain purchase records for restoration, refunds, accounting or fraud prevention.</li>
            </ul>
          </section>
          <footer className="space-y-2 border-t border-surface-variant pt-6 text-sm">
            <p>Operated by Coc Lorand-Adrian P.F.A. (Loriba), Romania.</p>
            <p><Link className="text-accent underline" href="/privacy-radar">SweepTrack Radar privacy policy</Link></p>
            <p>Looking for the main app? <Link className="text-accent underline" href="/data-deletion">Delete SweepTrack Pro data</Link></p>
          </footer>
        </article>
      </main>
      <Footer />
    </I18nProvider>
  );
}
