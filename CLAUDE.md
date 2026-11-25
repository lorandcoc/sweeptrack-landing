# SweepTrack Pro Landing Page — Project Guide

## Critical Rules

### ALWAYS Check Git Before Making Changes
Before writing ANY code, run `git log --oneline -10` and `git diff HEAD` to understand what's already been done. Never re-implement existing work. Verify the current state of the codebase first. This is the #1 rule — violating it wastes tokens and time.

## Stack
- Next.js 16 (App Router) + Tailwind CSS v4 + TypeScript
- Deployed to Vercel (auto-deploys from GitHub on push)
- Domain: sweeptrack.pro

## Key Files
- `app/layout.tsx`: root layout, fonts (Source Serif 4 headings, Inter body, JetBrains Mono for data), metadata
- `components/LandingPage.tsx`: homepage sections + JSON-LD, rendered by `app/page.tsx` and `app/[locale]/page.tsx`
- `app/globals.css`: the app's Tactical tokens (`--background`, `--surface`, `--surface-variant`, `--hairline`, `--outline`, `--accent`, `--gold`, exposed to Tailwind as `bg-surface`, `border-hairline`, `text-on-accent`...), heading styles, and the shared marks: `.panel`, `.accent-rule`, `.st-label`, `.rows`, `.readout`, `.press`
- `components/PageSection.tsx` + `InfoCard.tsx` + `Badge.tsx`: shared blocks for the feature pages (hero, section, card grid, plan comparison, `FeatureShot` = copy beside a real app screen, closing). `Badge` is the app's StatusTag: sentence case, 4px corners, Pro gold, Free accent
- `components/FeatureBento.tsx` (the five big areas as spec rows, each with its real screen) and `PricingTable.tsx` (plan cards + comparison table, read off the app's paywall and `SubscriptionService` limits): the homepage's feature hierarchy and pricing
- `components/Reveal.tsx`: scroll reveal (`.rv` in `globals.css`); `components/BackToTop.tsx` is rendered by `Footer`
- `components/Hero.tsx`: homepage hero using the current native tracking screenshot
- `components/MapCompareSlider.tsx`: Old Map (USGS topo) vs satellite comparison (real app screens)
- `dictionaries/*.json`: 14 locales; every file must have the same key set
- `components/BlogPostFrame.tsx` + `.post-body` in `app/globals.css`: blog posts are plain semantic HTML (`h2`, `h3`, `p`, `ul`/`ol`, `blockquote`, `figure`, `strong`, `em`, links) with no styling classes; the only classes are `.post-note` (asides), `.post-letter` (fill-in templates), `.post-table` (a wrapper around a `table`) and `.post-shot` (a figure holding a phone screenshot). Pass `updatedDate` to the frame, `blogMeta`, `articleJsonLd` and `lib/posts.ts` after a substantial rewrite. `MapCompareStage` from `MapCompareSlider.tsx` embeds the old map vs satellite slider in a post
- `lib/playStore.ts`: Google Play URLs. Links on the site use `useSitePlayUrl()` (client) or `sitePlayUrl("page")` (server) so Play Console attributes installs per page; only JSON-LD uses the bare `PLAY_URL`

## Design Rules
On 2026-11-25 the owner asked for the site to reflect the 2.0 app and to stop looking AI-generated. The site now uses the app's own design system (app repo `SweepTrack-intl` CLAUDE.md, "Design System"): **a field instrument with an identity**. This replaces the 2026-09-30 look carried over from ro.sweeptrack.pro (one colour per feature, count-up stats, the turning gold border, glowing lifting cards), so the shared components no longer match the RO site.
- **The app's ground and lines.** Tactical dark tones from the app's `tone()`: page `#090E0B`, panel `#111814`, inset `#1A231E`, ink `#EAEEEC`, muted `#9FADA5`, hairline `#2A362F`, control outline `#67796F`. Never hardcode a grey or the old violet-black `#050510`; use the tokens.
- **Flat panels, hairlines, rows.** A panel is `.panel` (surface fill, 1px hairline, 10px corners). Lists of specifics are hairline-divided rows (`.rows`), not dotted bullets. No gradients, glows, drop shadows on panels, accent-tinted washes, icons in tinted tiles, uppercase letter-spaced labels or cards that lift on hover. Radius scale: tags 4px, buttons and chips 8px, panels 10px.
- **Where the accent goes:** the primary action, the selected state, and the accent rule, the app's one repeated mark: a short 28x3px bar under a page or section title (`.accent-rule`) and the 3x12px bar of a section label (`.st-label`). Gold (`--gold`) only for Pro: Pro tags, the Pro plan's edge, Pro checks. One accent across the site; features don't get their own colours.
- **Tags** (`Badge`) are sentence case ("Pro", "Free · 1 entry", "US only"). Numbers that are data (prices, limits, readouts) are mono (`.readout`); words never are.
- **Feature hierarchy is visible on the homepage.** The Old Map comparison is the flagship section. Then `FeatureBento`: the five big areas (tracking, map overlays, Finds Intelligence, Radar, permissions) as spec rows with their real screens, and every other tool as one plain line linking to /features.
- **Pricing follows the app's Pro screen:** Free and lifetime Pro above the comparison table, with the app's own limits table (sessions per month 10, waypoints 5, Permission Vault entries 1, detector presets 1; Pro unlimited, presets 10) and its Pro groups. Pro is a single one-time Google Play purchase (`sweeptrack_founder_lifetime`, the RevenueCat lifetime package): "One-time payment. No subscription." No trial, no plans. Every Pro purchaser receives the Founder badge. The website lists $39.99 USD; the app loads the localized store price. Keep `pricing.pro_price`, `pricing.pro_sublabel` and `faq.a8` synchronized across all 14 dictionaries and the homepage JSON-LD offer. The Pro card has a gold hairline edge.
- **Motion** is a short reveal (`Reveal`, below the fold only) and controls that give under the pointer (`.press`). No count-ups, no looping animation, no hover lift. Every animation stops under `prefers-reduced-motion`, and revealed content stays visible without JavaScript.
- Headings stay serif (`font-display`), one color, no trailing period.
- The desktop nav appears from `xl` (1280px): with six links, the language toggle and the Play button, several locales don't fit below that. The active link gets the accent rule under it, not a tinted fill.
- **Real app screenshots only, no drawn demos.** Assets are optimized WebP copies of native captures from the emulator scenario in `O:\SweepTrack Assets\play-screenshots-2026-11-15` (fictional Maryland data; the owner's phone is never used) and its 2026-11-25 re-captures. Use raw captures (no caption band) inside the site's phone frames.
- **No invented details**: map pins, stats and dates must match what the image or app actually shows, and every claim about the app must be checkable in the app repo (UI text in `util/strings/StringsEn.kt`, limits in `service/SubscriptionService.kt`, the paywall in `ui/screens/paywall/PaywallScreen.kt`).
- Copy is plain and specific: no triads ("Plan. Track. Review."), no "not X, but Y", no lines about the page itself, no em dashes. Use the app's own names (Old Map, Tracks, Find Log, Measurements, Perimeter Guard, Permission Vault, Detector Presets, conditions index, Green light / Caution / Hold off).
- Blog post pages keep their plain editorial style (`.post-body`); only the blog index uses cards.

## Branding
- App name: **SweepTrack Pro** (no space between Sweep and Track)
- Brand: "by Loriba"
- Accent color: #00FF6A (Tactical green)
- Background: #0A0A1A

## Language Rules
- **NEVER use "hunt", "hunting", "hunter", or any hunting-derived language.** This is a metal detecting app, NOT a hunting app. The same applies to Romanian ("vânătoare", "vânător", etc.).
- Use metal-detecting terminology: **session**, **detecting trip**, **dig**, **outing**, **detectorist**, **detecting buddy**, **fellow detectorists**.
- "Bounty Hunter" is acceptable ONLY as a detector brand name.

## Deployment
- GitHub: github.com/lorandcoc/sweeptrack-landing
- Vercel: sweeptrack-landing.vercel.app
- Push to `master` → auto-deploy
