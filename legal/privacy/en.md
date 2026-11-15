# Privacy Policy

**SweepTrack Pro** — GPS Tracking Application for Metal Detecting

Effective Date: May 12, 2026 · Last Updated: November 15, 2026

Operated by: Coc Lorand-Adrian P.F.A., trading as "Loriba"

CUI: 41299288 · Reg. F24/646/2019

Website: sweeptrack.pro

---

## 1. Introduction

This Privacy Policy explains how SweepTrack Pro ("the App") and the website at sweeptrack.pro ("the Website") collect, use, store, and protect your information. We are committed to protecting your privacy and ensuring transparency about our data practices.

The App is designed with a **privacy-first architecture**: your saved detecting data — sessions, finds, vault entries — is stored locally on your device, we do not sell it, and we do not use it to profile you. Some data leaves your device only for the user-initiated functions described in Sections 3.2, 3.3, and 3.5: real-time API features, optional backup, optional diagnostics, optional feedback, and — if you choose to create or join a group — the optional Live Group location sharing that is the whole purpose of the Radar feature. The Website operates separately and has its own data practices, described in Section 4.

## 2. Data Controller

For the purposes of the EU General Data Protection Regulation (GDPR) and Romanian data protection law (Law 190/2018), the data controller is:

**Coc Lorand-Adrian P.F.A.** (trading as Loriba)
CUI: 41299288 · Reg. F24/646/2019
Email: [support@sweeptrack.pro](mailto:support@sweeptrack.pro)

## 3. Data We Collect (Android App)

### 3.1 Data Stored Locally on Your Device

The following data is created by you and stored **exclusively on your device**. We never have access to this data unless you explicitly share it.

**Location and Session Data:**

- GPS coordinates (latitude, longitude) during active tracking sessions
- Speed, altitude, heading, and accuracy readings from device sensors
- Session metadata: name, date, start/end time, duration, distance, tags
- Path coordinates with timestamps
- Location names (obtained via reverse geocoding)

**Find and Discovery Records:**

- Find type (Treasure, Gold, Coin, Relic, Jewelry, Trash, Unsorted/Quick Drop)
- Find location (GPS coordinates at time of logging)
- Optional metadata: name, notes, depth, estimated value, weight
- Media attachments: photographs, audio recordings, and video recordings

**Permission Vault Data:**

- Site names and locations
- Landowner names and contact information
- Permit numbers, issue dates, expiry dates
- Site boundary coordinates (polygon)
- Digital signatures (SVG format)
- Custom tags and notes

**Waypoints:** User-placed map markers — coordinates, name, category, and optional notes.

**Other Local Data:** Detector presets (the machine you picked, a name, and your own notes), map overlays (map images you import and how you aligned them), offline map packs (map tiles you downloaded), app preferences (theme, units, language, map settings), and weather snapshots associated with sessions.

### 3.2 Data Processed Temporarily (Not Stored)

The following data is sent to third-party APIs for real-time functionality and is **not stored by us, and not stored by these services beyond the immediate request**:

- Your position, rounded to three decimal places (about 100 m), sent to Open-Meteo for the weather forecast and the conditions index
- The points of a session's track (precise coordinates) sent to Open-Meteo's elevation service, only when you open that session's elevation profile
- Coordinates resolved to place names via Android's platform geocoder (provided by Google Play Services on most devices) for reverse geocoding — the middle of a session's track or the centre of a measurement, used to label it with a place name
- Place names you type into a search, sent to the same platform geocoder (Google) to find them on the map
- Tide station identifiers sent to NOAA for tide predictions (U.S. coastal stations); the list of stations is downloaded without any location
- Map tile requests (which reveal the approximate area of the map you are viewing or downloading) sent to: USGS The National Map, for the offline map packs you download in the United States; Esri/ArcGIS, for the U.S. historical topographic map layer and for the satellite image on a permission letter you generate; and — for the Romanian historical "Old Map" overlay — a caching proxy we operate on Cloudflare that fetches tiles from geo-spatial.org (eHarta). Downloaded offline map packs are stored on your device. The default Google map base is covered under Google Maps SDK in Section 3.3

### 3.3 Data Processed by Third-Party Services

**Google Maps SDK:** Your device's location is processed by Google Maps for map display. Subject to [Google's Privacy Policy](https://policies.google.com/privacy).

**Google Sign-In and Google Drive (Optional):** If you enable Google Drive backup, your Google account email is stored locally to identify the authenticated account. Backup data is uploaded to your own Google Drive account. We do not have access to your Google Drive.

**RevenueCat (Pro Purchase):** To verify and restore your one-time Pro purchase made through Google Play, the App identifies itself to RevenueCat with your device's Android ID for this app, prefixed with `device:`. The App shows it on the SweepTrack Pro screen as **Support ID** (tap to copy), so you can quote it to us. It stays the same when you reinstall the App or clear its data, and changes when the phone is factory reset. It is not your name, email address or Google account. If the phone provides no Android ID, a random ID generated by RevenueCat is used instead. Subject to [RevenueCat's Privacy Policy](https://www.revenuecat.com/privacy).

**Free Monthly Session Count (Firebase Realtime Database):** While you use the free version, each session you start adds one to a counter for the current month, kept in our Firebase Realtime Database under the same Android ID. The counter is a single number per month: no location, no times, no content. It keeps the free monthly session limit in place when the App's data is cleared. With Pro, nothing is written. To reach that database the App signs in with Firebase Anonymous Authentication (see Section 3.5). To have the counter deleted, email us with your Support ID.

**Firebase Analytics and Crashlytics (Optional — Disabled by Default):** Two Google Firebase SDKs are integrated in the App, but **both remain dark until you explicitly opt in** via the first-run consent prompt or **Settings → Diagnostics**. Until you opt in, no events are sent and no crash reports are uploaded. You can revoke consent at any time; revocation takes effect on the next event. Debug builds never enable Crashlytics.

When enabled:

- **Firebase Analytics** logs nine aggregate event names with non-identifying parameters: `session_started`, `session_ended`, `find_logged`, `paywall_shown`, `premium_purchased`, `feature_gated`, `share_card_generated`, `preset_added`, `overlay_saved`. Event payloads **never** include GPS coordinates, addresses, find names, photographs, audio recordings, vault data, or any personally identifying information — only counts, durations, distances, find types (category only), and feature identifiers. The `find_logged` event reports type as a coarse category (`valuable`, `find`, `trash`, `unsorted`, or `other` for any unrecognized type) rather than the specific find type, so the aggregate dashboard cannot infer the distribution of valuables an individual user logs.
- **Firebase Crashlytics** uploads crash stack traces with device model, OS version, and app version to help us diagnose bugs. Before any crash or non-fatal error is forwarded to Crashlytics, the App **scrubs coordinate-shaped substrings from the exception message** (e.g. `lat=`/`lon=` patterns, signed decimals with three or more fractional digits) so GPS positions cached in local variables cannot leak through error reporting. Stack frames (class, method, line) are preserved for grouping; runtime values are not. A process-wide uncaught-exception handler applies the same scrubbing to fatal crashes captured automatically by the SDK.

Both services are subject to [Google's Privacy Policy](https://policies.google.com/privacy) and [Firebase Privacy and Security disclosures](https://firebase.google.com/support/privacy).

**In-App Feedback (Optional):** If you send feedback through the App's feedback form, the App transmits the information you enter — your message, the selected category, and whether it is a bug report or a feature idea — together with your device model, Android version, app version, and locale, and, **only if you choose to provide it, your email address**, to a Supabase Edge Function we operate, so that we can read and respond. Nothing is sent unless you submit the form. Supabase, Inc. acts as our data processor (EU region). Subject to [Supabase's Privacy Policy](https://supabase.com/privacy).

### 3.4 Data the App Does NOT Collect

- **The App** does not collect your name or phone number. The identifiers it uses are the device ID described under RevenueCat (also the key of the free monthly session count), the anonymous Firebase ID of the Radar backend, and an email address only if you enter one when submitting in-app feedback (see Sections 3.3 and 3.5)
- **The App** does not use analytics or crash reporting unless you explicitly opt in (see the Firebase section above; opt-in is off by default and revocable at any time in Settings → Diagnostics)
- **The App** does not use advertising frameworks or ad identifiers
- **The App** does not track usage patterns or feature usage, apart from the monthly count of sessions started on the free version (Section 3.3) and, only if you opt in, the analytics events listed above
- **The App** does not create user profiles or behavioral fingerprints
- **The App** does not sell, rent, or trade your data, and shares it only where you initiate it: the real-time API calls in Section 3.2, optional Google Drive backup, opt-in Firebase diagnostics, optional Live Group location sharing (Section 3.5), and feedback you choose to submit (Section 3.3)
- **The App** does not operate servers that store your saved detecting data (sessions, finds, vault entries) — with one exception you control: the optional Live Group feature (Section 3.5) shares your live location with a group you create or join, via Google's Firebase Realtime Database, while you are in that group. Aside from Live Group, the only content that reaches a server we operate is feedback you choose to submit (Section 3.3)

Website data practices are covered separately in Section 4.

### 3.5 Live Group Location Sharing (optional — the Radar feature)

SweepTrack Pro includes **Radar**, a live group-positioning feature reached from the RADAR button on the home map. It stays off unless you **create or join a group**. Creating (hosting) a group is a Pro feature; joining a group is free. While you are in a group, the following is transmitted to Google's **Firebase Realtime Database** and made visible, in real time, to the other members of that same group:

- **Your display name** — a name you choose; it need not be your real name.
- **Your precise location** — GPS latitude and longitude with accuracy and heading, updated while you are in the group (about every 30 seconds, and every few seconds during an SOS).
- **Your status** — online, paused, or stationary, and whether you have triggered an **SOS** (including your location at that moment).
- **Your device battery level, map marker color and icon**, and any **pins** you share (their type — dig, find, rally point or hazard — and an optional name), **quick messages** you send (preset phrases such as "On my way"), or **base point** you set, each tagged with your display name and, for pins and the base, their coordinates.

**Who can see it:** only members of the group. Anyone with the group's join code or QR can join and see the live map, so share a code only with people you intend to share your location with. Access is enforced by server-side security rules; a person must join the group (becoming visible themselves) before they can read positions.

**Authentication:** the group backend uses **Firebase Anonymous Authentication** — a random identifier for your app installation, not linked to your name, email, phone number, or Google account.

**How long it is kept:** group location data is transient. A group **expires** 12 hours after it is created, after which it stops accepting new positions and can no longer be joined. Leaving a group deletes your member entry immediately, and the group is deleted when its last member leaves. If a group is abandoned without anyone leaving, the last positions shared before expiry remain stored in the expired group until it is deleted. We do not keep a long-term history of your movements on our servers, and you can request deletion at any time (Section 18).

The standalone free companion app has its own, fuller disclosure in the [SweepTrack Radar Privacy Policy](https://sweeptrack.pro/privacy-radar).

## 4. Website Data Practices (sweeptrack.pro)

This section covers data practices specific to our website at sweeptrack.pro. The Android App described in Sections 3 and 5–18 operates independently and does not share infrastructure with the Website.

### 4.1 Waitlist Email Collection

When you submit your email through any waitlist form on the Website, we collect:

- **Email address** you provide
- **Timestamp** of signup
- **IP address** (transient) — used for rate-limiting; not stored beyond the duration of the request

**Purpose:** To notify you when SweepTrack Pro launches on Google Play and send occasional updates about the product. We will not use your email for any other purpose, will not share it, and will not sell it.

**Legal basis (GDPR):** Consent (Art. 6(1)(a)) — provided when you submit the form.

**Storage:** Email addresses are stored in a Supabase Postgres database hosted in the EU (Ireland region). Supabase, Inc. acts as our data processor under their standard Data Processing Agreement.

**Email delivery:** Outbound emails are sent via Resend, Inc. (EU region, Ireland) acting as our email service processor under their standard Data Processing Agreement.

**Retention:** Until you unsubscribe, or 12 months after the public launch of SweepTrack Pro on Google Play, whichever comes first.

**Unsubscribe:** Reply "remove" to any email we send, or use the List-Unsubscribe link your email client renders (Gmail and Outlook display this next to the From address).

**Your rights:** Access, rectification, erasure, restriction, portability, and the right to withdraw consent. Email [support@sweeptrack.pro](mailto:support@sweeptrack.pro) to exercise any of these.

### 4.2 Website Analytics

The Website uses:

- **Vercel Analytics** — privacy-respecting analytics that do not use cookies and do not store individual IP addresses. Measures aggregate page views only.
- **Vercel Speed Insights** — Core Web Vitals measurement (page load timing, layout shift, interaction delays) on an aggregated basis.

Both tools are operated by Vercel Inc. and subject to [Vercel's Privacy Policy](https://vercel.com/legal/privacy-policy). They do not collect personally identifiable information and do not create user profiles.

### 4.3 Cookies

The Website does not set first-party cookies for tracking, advertising, or profiling. Vercel Analytics is cookieless by design. A locale preference, if you change it, is stored in your browser's `localStorage` (not a cookie) and is only readable by your own browser.

### 4.4 Hosting and Server Logs

The Website is hosted by Vercel Inc. Vercel may automatically log standard request metadata (IP address, user agent, request path, timestamp) for operational, performance, and security purposes. These logs are retained per Vercel's standard policies and are not used by us for tracking or profiling individuals.

### 4.5 Your Rights for Website Data

The same GDPR, UK GDPR, Australian, Canadian, CCPA, LGPD, and NZ Privacy Act rights described in Section 10 apply equally to your Website-collected data. To exercise any right with respect to your waitlist email, contact [support@sweeptrack.pro](mailto:support@sweeptrack.pro). We will respond within 30 days.

## 5. Legal Basis for Processing (GDPR)

- **GPS/session data, find records, vault entries:** Consent (Art. 6(1)(a)) — you actively initiate these actions
- **API calls (weather, geocoding, map tiles):** Legitimate interest (Art. 6(1)(f)) — necessary for core functionality
- **Google Drive backup:** Consent (Art. 6(1)(a)) — you explicitly enable and authenticate
- **Pro purchase verification:** Contract performance (Art. 6(1)(b)) — necessary to provide the features you paid for
- **Firebase Analytics and Crashlytics (optional):** Consent (Art. 6(1)(a)) — opted in via the first-run prompt or Settings, revocable at any time
- **Live Group location sharing (optional):** Consent (Art. 6(1)(a)) — you actively create or join a group, with a foreground notification shown while sharing is active; withdraw by leaving the group or closing the feature
- **In-app feedback (optional):** Consent (Art. 6(1)(a)) — sent only when you submit the feedback form
- **Waitlist email (Website):** Consent (Art. 6(1)(a)) — see Section 4.1

You may withdraw consent at any time by stopping the relevant activity, by uninstalling the App, or by unsubscribing from Website emails.

## 6. How We Use Your Data

Almost all App data processing occurs **locally on your device**. We use App data to provide the App's features: map display, session tracking, find logging, permission management, weather/tide data, exports, backup, and Pro purchase verification. Data leaves your device only for the user-initiated functions in Sections 3.2 and 3.3 (real-time APIs, optional backup, optional diagnostics, optional feedback).

Website data (your waitlist email) is used only to send launch and pre-launch communications as described in Section 4.

## 7. Data Storage and Security

**App data:**

- Session and find data stored in a Room (SQLite) database in the App's sandboxed private storage on your device — protected by Android's app-isolation model and the device's user-data encryption at rest
- On supported devices, sensitive preferences and Permission Vault data use Android's EncryptedSharedPreferences (AES-256) backed by the Android Keystore. If the Keystore or EncryptedSharedPreferences is unavailable on a device, the App falls back to app-private (sandboxed) storage and shows a persistent in-app warning that this data is not separately encrypted on that device
- Media files stored in the App's private internal storage, inaccessible to other apps
- Android cloud backup **disabled** (`android:allowBackup="false"`) to prevent unintended data exposure
- Google Drive backups are transmitted over HTTPS/TLS and stored solely in your own account. You can optionally protect a backup with a passphrase, which encrypts the archive (AES-256-GCM) on your device before upload so it cannot be read without your passphrase
- Optional in-app feedback you submit is transmitted over HTTPS/TLS to a Supabase Edge Function (EU region)

For the App, we do not operate servers that store your saved detecting data. The one exception is the optional Live Group feature (Section 3.5), which holds transient, auto-expiring group location data in Google's Firebase while you are in a group.

**Website data:** Waitlist emails are stored in a Supabase Postgres database hosted in the EU (Ireland). Connections are encrypted (TLS). Access is restricted to administrative purposes only. Outbound email is sent via Resend (EU, Ireland) over TLS. See Section 4.

## 8. Data Retention

**App data:** Local data is retained until you choose to delete it. You can delete individual items within the App, clear all data via Android Settings, or uninstall the App. Google Drive backups persist until you manually delete them from your account.

**Website data:** Waitlist emails are retained until you unsubscribe, or 12 months after public launch, whichever comes first. After that, addresses are deleted from the Supabase database.

## 9. Data Sharing and Disclosure

We do not sell, rent, or trade your personal data. You may choose to share App data through exports (GPX, KML, CSV, JSON), session share cards, Google Drive backup, or live location sharing in a Radar group (Section 3.5) — all user-initiated. If you submit in-app feedback, it is processed on our behalf by Supabase (see Section 3.3). Website waitlist data is processed only by our named processors (Supabase, Resend) for the purposes described in Section 4.

## 10. Your Rights (GDPR and International)

### GDPR Rights (EU/EEA Residents)

- **Access** — your App data is fully accessible on your device; for Website data, email [support@sweeptrack.pro](mailto:support@sweeptrack.pro)
- **Rectification** — edit all records directly in the App, or email us for Website data corrections
- **Erasure** — delete via in-app deletion or uninstalling; for Website data, unsubscribe or email us
- **Restriction** — control all processing by starting/stopping features
- **Data Portability** — export App data via GPX, KML, CSV, JSON
- **Objection** — stop any feature at any time
- **Withdraw Consent** — at any time without affecting prior processing

### United Kingdom (UK GDPR)

Your rights under the UK GDPR and Data Protection Act 2018 are equivalent to the GDPR rights above. You may contact the [ICO](https://ico.org.uk).

### Australia (Privacy Act 1988)

You have rights under the Australian Privacy Principles (APPs) including access and correction. You may contact the [OAIC](https://www.oaic.gov.au).

### Canada (PIPEDA)

You have rights under PIPEDA and applicable provincial privacy legislation including access, correction, and consent withdrawal. You may contact the [Office of the Privacy Commissioner of Canada](https://www.priv.gc.ca).

### California Residents (CCPA/CPRA)

We do **not** sell or share any personal information. We do not use data for cross-context behavioral advertising. You have rights to know, delete, limit sensitive data use, and non-discrimination.

### Brazilian Residents (LGPD)

Equivalent rights under the Lei Geral de Proteção de Dados apply. You may contact the [ANPD](https://www.gov.br/anpd).

### New Zealand (Privacy Act 2020)

You have rights under the Privacy Act 2020 including access and correction. You may contact the [NZ Privacy Commissioner](https://www.privacy.org.nz).

### Other Jurisdictions

Regardless of your location, you have full control over your data. Where local law grants additional privacy rights that cannot be waived by contract, those rights apply.

## 11. Children's Privacy

Neither the App nor the Website is directed at children under 18. The App's intended user is an adult metal detectorist; many features (permission-vault permits, landowner agreements, digital signatures, purchases) require legal adult status in most jurisdictions. We do not knowingly collect personal information from children under 18. If you believe a child has used the App or Website, you can delete their data by clearing App data, uninstalling, or unsubscribing from the waitlist.

## 12. Permissions Explained (App)

- **ACCESS_FINE_LOCATION** — GPS for path tracking during sessions and, while you are in a Radar group, for sharing your position with that group
- **ACCESS_COARSE_LOCATION** — approximate location fallback when precise GPS is unavailable
- **FOREGROUND_SERVICE / FOREGROUND_SERVICE_LOCATION** — keep the GPS tracker running as a foreground service so tracking (and Radar sharing, while you are in a group) continues with the screen off
- **CAMERA** — capture photos and videos for find logging, and scan a Radar group's QR code
- **RECORD_AUDIO** — record audio notes for finds
- **READ/WRITE_CALENDAR** — write permission vault expiry reminders to your device's local calendar. If you have cloud calendar sync enabled in Android (e.g., Google Calendar sync), those reminder events will sync to your account along with the rest of your calendar — that sync is controlled by your Android settings, not the App
- **INTERNET** — weather, geocoding, tides, maps and offline map downloads, the Pro purchase, Radar, Google Drive backup, and optional diagnostics and feedback
- **ACCESS_NETWORK_STATE** — detect offline state before making network calls
- **REQUEST_IGNORE_BATTERY_OPTIMIZATIONS** — ask Android not to stop the GPS tracker during long sessions, or Radar sharing while the screen is off. Android shows its own prompt, and you can refuse
- **POST_NOTIFICATIONS** — the GPS tracking notification and perimeter guard alerts
- **VIBRATE** — perimeter guard boundary alerts and the App's touch feedback
- **com.android.vending.BILLING** — the one-time Pro purchase through Google Play
- **WAKE_LOCK** — declared by libraries the App uses (Google Play services, Firebase, Android's background work scheduler) to finish short background tasks
- **USE_BIOMETRIC / USE_FINGERPRINT** — declared by a library the App includes; the App itself never asks for your fingerprint or face
- **ACCESS_ADSERVICES_ATTRIBUTION** — declared by Google's Firebase Analytics library; the App shows no ads, and the advertising ID permission (AD_ID) is removed from the App
- **Install referrer (BIND_GET_INSTALL_REFERRER_SERVICE)** and **READ_GSERVICES** — declared by Google libraries the App uses (Firebase, Google Play services)

You may revoke any permission at any time through Android Settings.

## 13. Cookies and Tracking

**The App** does not use cookies, web beacons, pixel tags, device fingerprinting, or any other tracking technologies. **The Website** does not set first-party cookies; see Section 4.3 for full Website cookie disclosure.

## 14. International Data Transfers

**App data:** Since your saved detecting data is stored locally on your device, no international transfers of that data occur under our control. Third-party API calls (Section 3.2), optional Google Drive backup, optional Firebase diagnostics, optional Live Group location sharing (Section 3.5, via Google's Firebase), and optional feedback may be processed in jurisdictions where those services operate.

**Website data:** Waitlist emails are stored in the EU (Ireland) by Supabase and processed by Resend (EU, Ireland). If you are accessing the Website from outside the EU, your email is transferred to the EU for processing.

## 15. Data Breach Notification

**App:** Your saved detecting data is stored on your device, not on servers we operate, so it is not exposed by a breach of our infrastructure. The one exception is the optional Live Group feature (Section 3.5): while you are in a group, your live location is held transiently in Google's Firebase, access-restricted by server-side rules to members of that group. If we become aware of a vulnerability in the App, we will issue an update and notify users through the App or website. Optional feedback you submit is held by our processor Supabase under its own breach-notification protocols.

**Website:** Our processors (Supabase, Resend) maintain their own breach notification protocols. In the unlikely event of a breach affecting your waitlist email, we will notify you and the relevant supervisory authority (ANSPDCP) within 72 hours as required by GDPR.

## 16. Changes to This Policy

We may update this Privacy Policy to reflect changes in functionality or applicable laws. The "Last Updated" date will be revised. Material changes will be communicated via the App or website.

## 17. Third-Party Privacy Policies

- [Google (Maps, Drive, Sign-In, platform geocoder)](https://policies.google.com/privacy)
- [Firebase (Analytics and Crashlytics — opt-in only)](https://firebase.google.com/support/privacy)
- [RevenueCat](https://www.revenuecat.com/privacy)
- [Open-Meteo](https://open-meteo.com/en/terms)
- [USGS The National Map](https://www.usgs.gov/privacy-policies) (offline map downloads in the United States)
- [Esri/ArcGIS](https://www.esri.com/en-us/privacy/overview)
- [eHarta / geo-spatial.org](https://www.geo-spatial.org)
- [Cloudflare](https://www.cloudflare.com/privacypolicy/) (historical-map tile proxy)
- [NOAA](https://www.noaa.gov/privacy-policy)
- [Vercel](https://vercel.com/legal/privacy-policy) (Website hosting + analytics)
- [Supabase](https://supabase.com/privacy) (Website database + in-app feedback)
- [Resend](https://resend.com/legal/privacy-policy) (Website email)

## 18. Contact Us

**Coc Lorand-Adrian P.F.A.** (trading as Loriba)
CUI: 41299288 · Reg. F24/646/2019
Email: [support@sweeptrack.pro](mailto:support@sweeptrack.pro)
Website: [https://sweeptrack.pro](https://sweeptrack.pro)

For GDPR-related inquiries, you may also contact ANSPDCP (Autoritatea Națională de Supraveghere a Prelucrării Datelor cu Caracter Personal) at [dataprotection.ro](https://www.dataprotection.ro).

---

This Privacy Policy is effective as of May 12, 2026 and applies to all versions of SweepTrack Pro.
