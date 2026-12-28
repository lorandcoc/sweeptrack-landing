import {
  isValidRadarCode,
  normalizeRadarCode,
  radarJoinIntent,
  RADAR_PLAY_URL,
} from "@/lib/playStore";

// A trip code grants access. Return a standalone document outside the marketing
// layout so no analytics, client router, pixels or third-party assets see this URL.
export async function GET(_request: Request, { params }: { params: Promise<{ code: string }> }) {
  const { code: raw } = await params;
  const code = /^[a-zA-Z0-9]{8}$/.test(raw) ? normalizeRadarCode(raw) : "";
  const valid = isValidRadarCode(code);
  const nonce = crypto.randomUUID().replaceAll("-", "");
  // Only the validated, eight-character alphabet can appear in the HTML.
  const invite = valid
    ? `<h1>Join the trip</h1>
       <p>Keep this code private. Anyone with it can join.</p>
       <strong aria-label="Trip code">${code}</strong>
       <a id="open" href="${radarJoinIntent(code, "radar")}">Open in Radar</a>
       <a href="${radarJoinIntent(code, "pro")}">Open in SweepTrack Pro</a>`
    : `<h1>Check your invite</h1>
       <p>Ask your host for the full eight-character code or a new invite link.</p>`;

  const html = `<!doctype html>
<html lang="en"><head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="referrer" content="no-referrer">
<title>Trip invitation · SweepTrack Radar</title>
<style nonce="${nonce}">
  * { box-sizing: border-box }
  body { margin: 0; background: #f6f7f8; color: #1b2126; font: 1rem/1.5 system-ui,sans-serif }
  main { display: grid; align-content: center; gap: 1rem; max-width: 27rem; min-height: 100dvh;
    margin: auto; padding: 1.5rem; text-align: center }
  h1, p { margin: 0 }
  h1 { font-size: 1.8rem; letter-spacing: -.03em }
  p, small { color: #525d66 }
  .brand { color: #00722f; font-weight: 650 }
  strong { font: 700 clamp(1.3rem, 7vw, 2rem) monospace; letter-spacing: .12em;
    padding: .8rem 0; user-select: all; overflow-wrap: anywhere }
  a { border-radius: 1rem; padding: .9rem; color: inherit; background: #ebedf0;
    text-decoration: none; font-weight: 650 }
  #store { background: transparent; color: #525d66; text-decoration: underline }
  a:focus-visible { outline: 3px solid #00722f; outline-offset: 3px }
  #open { background: #00722f; color: #ffffff }
</style></head>
<body><main>
<div class="brand">SweepTrack Radar</div>
${invite}
<a id="store" href="${RADAR_PLAY_URL}" rel="noreferrer">Get Radar on Google Play</a>
<small>Joining is free. After installing, reopen this invite or enter the code in Radar.</small>
</main>
</body></html>`;

  return new Response(html, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "private, no-store",
      "Referrer-Policy": "no-referrer",
      "X-Robots-Tag": "noindex, nofollow, noarchive",
      "Content-Security-Policy": `default-src 'none'; style-src 'nonce-${nonce}'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'`,
    },
  });
}
