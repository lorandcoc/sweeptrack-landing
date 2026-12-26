# SweepTrack Radar Privacy Policy

**Android · Effective June 8, 2026 · Updated December 26, 2026**

## 1. Before you join

**Starting or joining a trip shares your precise location with the group once you grant permission.** Members can join from SweepTrack Radar or SweepTrack Pro. Keep the code, invitation link and QR code private. Anyone with one can join an active trip. Someone who has joined can see the group before their own marker appears.

**Sharing can continue when the screen is off or you switch apps.** To stop sharing, choose **Leave trip**. Pause stops routine updates, but your last position can remain visible. You can try the sample map without starting a live trip.

[Request deletion of your Radar data](/radar/data-deletion) or email [support@sweeptrack.pro](mailto:support@sweeptrack.pro). You can do this even if you have uninstalled the app.

## 2. Who is responsible

The data controller is **Coc Lorand-Adrian P.F.A.**, trading as Loriba, Romania. CUI 41299288, registration F24/646/2019.

Contact [support@sweeptrack.pro](mailto:support@sweeptrack.pro) about privacy, access, corrections or deletion.

## 3. What Radar processes

### 3.1 Your group

When you start or join a trip, Radar uses Google Firebase Realtime Database to share information with the group.

- Your chosen display name, marker color and icon. A nickname is enough.
- Your latest reported coordinates, accuracy, heading, speed and update time, where available.
- Your connection, pause, stationary and SOS status and, when available, battery level.
- Quick messages, shared pins and labels, pings and the base point, including their locations and author details where applicable.

The app can use your position to guide you locally while paused. A shared pin or base can reveal a location even during a pause. Confirming SOS resumes sharing and alerts the group. **SOS does not contact emergency services.**

### 3.2 Sign-in and trip details

Radar signs in to Firebase automatically using a generated identifier. You do not need an email, password or public account. This is a pseudonymous ID. It can connect your display name, membership and contributions across trips. Firebase also processes connection information such as IP addresses.

The host index associates hosted trips with this identifier. A signed-in app with a code can check trip details such as the host name and identifier, trip tier and dates before joining. Membership is required to fetch the live map and group content.

If your browser handles an invitation, its address includes the code. Your browser, messaging service and our web host may process or retain that address. Android can also open a verified invite directly in Radar. On the invite page you can choose to open Radar or SweepTrack Pro. The selected app receives the code. After installing, reopen your original invite to join.

### 3.3 Information on your device

Radar stores your preferences, display name, recent trip details, private saved spots and a trail for retracing your steps. The app caches some group data and can queue writes during connectivity loss. A saved spot is private unless you share its location. The trail is separate from the position updates sent to the group.

You can export your trail to a **GPX or KML** file using Android's file picker. Your chosen destination may be a cloud service. You control those files and any copies you share.

### 3.4 Google services and diagnostics

- **Google Maps** displays the map. Its SDK can process IP address, device and request information, a Maps-specific identifier, crash metrics and interactions such as panning or zooming.
- **Google ML Kit** reads invite codes on your device. The scanner can send technical details such as app and device information, installation identifiers, usage and errors. You can enter a code without using the camera.
- **Firebase Crashlytics** helps us diagnose failures using crash traces, installation identifiers and app and device information. Reporting is on by default. Change it in **Settings → Share crash reports**. For handled errors, recent Radar versions use an operation label, error type and stack frames and omit the original error text. Automatic crash reports are handled by the SDK. The switch controls Crashlytics and does not change independent Maps or scanner diagnostics.

### 3.5 Purchases and SweepTrack Pro

Joining is free. After a trial, hosting requires eligible access. Options include a 24-hour Host Pass, lifetime access and subscriptions. Google Play processes payments. Radar initializes RevenueCat to load offers and verify purchases. RevenueCat can process an app user identifier, purchase and refund history, transaction details, app and device information and country inferred from an IP address. Google Play also sends purchase and refund updates to RevenueCat. We do not receive your full payment card details.

Radar checks the signature of an installed SweepTrack Pro app before using its on-device access response. This includes access status, the time it was checked and a response version. Radar caches the result locally. This check does not transfer your Pro billing identity or location. If you choose to open a trip in Pro, Radar passes the invite code separately.

## 4. Legal bases

Where the GDPR applies, we rely on consent for sharing your location with your group, performance of our contract to provide requested features and paid access, and our legitimate interests in securing the service and diagnosing faults. We also process information to meet applicable legal obligations, including responding to privacy requests. You can withdraw location consent by leaving the trip or revoking location permission. This does not affect earlier lawful processing.

## 5. How we use information

We use this information to display the map and group updates, calculate distances and directions, support retracing, deliver group alerts, verify access, diagnose failures and respond to support requests. Radar does not sell personal data or use it for targeted advertising.

## 6. Storage and access

Radar connects over encrypted connections. The shared Realtime Database is hosted in Google's Europe West region. Database rules restrict group content to members of an active trip. An invite is a way to gain access, so avoid posting it publicly. Android cloud backup of Radar app data is disabled. Local storage, exported files and information other members have already received are separate from the live database.

## 7. How long information remains

- **Trip activity.** A Radar trial normally lasts three hours and a standard Radar trip lasts 12 hours. The host can extend a trip. Leaving requests removal of your location and membership. If the last person leaves, the app attempts to remove the group. Connectivity loss can delay or prevent cleanup.
- **Expired trips.** While a timed trip is expired, new reads of positions, the base, messages, pins and pings are blocked. The host may still extend it. After seven days past expiry, the trip and its contents are eligible for removal in our next cleanup. This is a separate operation. Records may remain longer between runs. Older or incomplete records without a reliable expiry need individual review.
- **Your device.** Radar clears the current trail when you finish the trip. Saved spots and preferences can remain until you remove them, clear app storage or uninstall. Delete exported copies separately.
- **Sign-in.** Your Firebase sign-in can remain after you leave or uninstall. Use the deletion controls below. Firebase describes a period of up to 180 days to remove remaining authentication information from its live and backup systems after deletion is initiated.
- **Diagnostics.** Firebase starts removing Crashlytics traces and related identifiers after 90 days. Other SDK diagnostics follow the respective providers’ policies.
- **Purchases and support.** Purchase records can outlast a pass or subscription for restoration, refunds, accounting and fraud prevention. We keep support correspondence as needed to resolve requests, document our response and meet legal obligations.

## 8. Deletion and other recipients

Choose **Settings → Delete my data** while online. Radar stops sharing, requests removal of your presence and accessible contributions in trips it can identify, deletes your anonymous Firebase sign-in and clears your local profile, saved spots and trail. If deletion fails, reconnect and retry. A crash-reporting opt-out is preserved in current versions.

Earlier guest contributions, shared bases, host details, inaccessible groups, SDK caches or copies received by others may remain. Deleting the app or its data does not cancel subscriptions or erase provider records. For help, [request deletion without the app](/radar/data-deletion).

We use the Google and RevenueCat services described above. Members may keep information received during a trip. We may also disclose data where required by law.

## 9. Your privacy rights

Where applicable, you can request access, correction, erasure, restriction or portability of your information, object to processing and withdraw consent. Contact [support@sweeptrack.pro](mailto:support@sweeptrack.pro). You may also complain to your local data protection authority. We may request limited information to identify the relevant records and verify your request.

### United Kingdom (UK GDPR)

Your rights under the UK GDPR and Data Protection Act 2018 are equivalent to the GDPR rights above. You may contact the [ICO](https://ico.org.uk).

### Australia (Privacy Act 1988)

You have rights under the Australian Privacy Principles (APPs) including access and correction. You may contact the [OAIC](https://www.oaic.gov.au).

### Canada (PIPEDA)

You have rights under PIPEDA and applicable provincial privacy legislation, including access, correction, and consent withdrawal. You may contact the [Office of the Privacy Commissioner of Canada](https://www.priv.gc.ca).

### California Residents (CCPA/CPRA)

We do not sell personal information or share it for cross-context behavioral advertising. You have rights to know, delete, limit sensitive-data use, and non-discrimination.

### Brazilian Residents (LGPD)

Equivalent rights under the Lei Geral de Proteção de Dados apply. You may contact the [ANPD](https://www.gov.br/anpd).

### New Zealand (Privacy Act 2020)

You have rights under the Privacy Act 2020 including access and correction. You may contact the [NZ Privacy Commissioner](https://www.privacy.org.nz).

### Other Jurisdictions

Local rights continue to apply. Contact support if you need help exercising them.

## 10. Children

SweepTrack Radar is intended for adults. If you believe a child has used it, contact [support@sweeptrack.pro](mailto:support@sweeptrack.pro) to request removal. Please avoid sending the child's location or photos in your initial message.

## 11. Android permissions

- **Location** lets the app show your position, guide you and update the trip. Android may offer approximate location. The live group features need precise location.
- **Location foreground service** lets a user-started trip continue when you switch apps or turn off the screen. Radar posts an ongoing notification. Your notification settings can affect where Android shows it. Radar does not request the separate background location permission.
- **Notifications and vibration** support service updates, group alerts and SOS.
- **Camera** is optional for QR scanning.
- **Network access** connects to the group, map, diagnostics and purchase services.

You can change permissions in Android Settings.

## 12. Advertising and identifiers

Radar does not request the Android advertising ID or display third-party ads. It uses the technical identifiers described in section 3 to operate the service.

## 13. International transfers

Service providers may process data outside your country, including in the United States. Where required, transfers are subject to applicable safeguards. Contact us for information about the safeguards for a particular transfer.

## 14. Security incidents

We investigate suspected incidents and notify regulators and affected people as required by law. Contact support if you suspect someone has gained access to your trip. Leave the trip to stop sharing.

## 15. Changes to this policy

We update the date above when this notice changes. We will communicate material changes in the app or on the website.

## 16. Provider information

- [Google Privacy Policy](https://policies.google.com/privacy)
- [Firebase privacy and retention](https://firebase.google.com/support/privacy)
- [Google Maps SDK data](https://developers.google.com/maps/documentation/android-sdk/play-data-disclosure)
- [ML Kit data](https://developers.google.com/ml-kit/android-data-disclosure)
- [RevenueCat Privacy Policy](https://www.revenuecat.com/privacy)

## 17. Contact

**Coc Lorand-Adrian P.F.A.** (Loriba), Romania. CUI 41299288, registration F24/646/2019.

[Email support@sweeptrack.pro](mailto:support@sweeptrack.pro) or [request Radar data deletion](/radar/data-deletion).

Romania’s data protection authority is [ANSPDCP](https://www.dataprotection.ro).
