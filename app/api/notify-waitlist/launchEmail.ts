// Launch email for the waitlist: SweepTrack Pro is on Google Play.
//
// Rewritten 2026-11-15 for the production release. The earlier version invited
// people to Play's internal test and promised "a trial - annual or monthly" with
// "365 days completely free"; none of that exists. Pro is sold one way, a single
// one-time purchase, and the only thing said about how it is paid for is the
// app's own sentence: "One-time payment. No subscription." No price here: the
// price lives in Play Console.
//
// Same visual system as WELCOME_BODY_HTML in route.ts (dark card, #050510 bg /
// #0C0C1C card / #00FF6A accent) with a green button to the Play listing.
//
// {{PLAY_LINK}} is replaced by scripts/sendLaunchEmail.ts with the Play listing
// URL (PLAY_URL in lib/playStore.ts, tagged with a campaign referrer).

export const LAUNCH_SUBJECT = "SweepTrack Pro is on Google Play";

export const LAUNCH_BODY = `Hey,

You asked to hear when SweepTrack Pro launched. It's out now on Google Play:

{{PLAY_LINK}}

What it does:
- Records your track on the map as you sweep, so you can see the ground you've covered and what you've missed.
- Logs every find with its type, photos, depth and value, pinned where it came out of the ground.
- Radar: see your group on the map, live, with pins and quick messages.
- Keeps your permissions in one vault, with the boundary drawn on the map and a permission letter as a PDF.

The app is free to install. Pro unlocks the rest. One-time payment. No subscription.

Android only for now. If anything feels off, hit reply and tell me - that feedback shapes what comes next.

Thanks for signing up early. Good luck out there.

Lorand
sweeptrack.pro
`;

// HTML version — all CSS inlined so it renders in Gmail/Outlook/Apple Mail
// without a <style> block. Mirrors the welcome email's structure.
export const LAUNCH_BODY_HTML = `<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml" lang="en">
<head>
<meta http-equiv="Content-Type" content="text/html; charset=UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<meta name="x-apple-disable-message-reformatting" />
<meta name="color-scheme" content="dark light" />
<meta name="supported-color-schemes" content="dark light" />
<title>SweepTrack Pro is on Google Play</title>
</head>
<body style="margin:0;padding:0;background-color:#050510;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,'Helvetica Neue',Arial,sans-serif;color:#E8E8F0;-webkit-font-smoothing:antialiased;">
<div style="display:none;max-height:0;overflow:hidden;mso-hide:all;">You asked to hear when it launched. SweepTrack Pro is out now on Google Play.</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#050510;min-width:100%;">
<tr>
<td align="center" style="padding:48px 16px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:560px;">

<tr>
<td align="center" style="padding-bottom:28px;">
<table role="presentation" cellpadding="0" cellspacing="0" border="0">
<tr>
<td valign="middle" style="padding-right:12px;">
<img src="https://sweeptrack.pro/icon.svg" width="36" height="36" alt="" style="display:block;border-radius:8px;" />
</td>
<td valign="middle">
<span style="color:#E8E8F0;font-size:18px;font-weight:700;letter-spacing:-0.02em;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif;">SweepTrack <span style="color:#00FF6A;">Pro</span></span>
</td>
</tr>
</table>
</td>
</tr>

<tr>
<td style="background-color:#0C0C1C;border:1px solid rgba(0,255,106,0.12);border-radius:16px;padding:40px 32px;">

<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin-bottom:24px;">
<tr>
<td style="width:6px;background-color:#00FF6A;border-radius:3px;font-size:0;line-height:0;">&nbsp;</td>
<td style="padding-left:12px;color:#00FF6A;font-size:14px;font-weight:600;">Now on Google Play</td>
</tr>
</table>

<p style="margin:0 0 20px;color:#E8E8F0;font-size:16px;line-height:1.65;">Hey,</p>
<p style="margin:0 0 24px;color:#E8E8F0;font-size:16px;line-height:1.65;">You asked to hear when SweepTrack Pro launched. It's <strong style="color:#E8E8F0;">out now on Google Play</strong>.</p>

<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 28px;">
<tr>
<td align="center" bgcolor="#00FF6A" style="border-radius:12px;">
<a href="{{PLAY_LINK}}" target="_blank" style="display:inline-block;padding:15px 36px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif;font-size:16px;font-weight:700;color:#050510;text-decoration:none;border-radius:12px;letter-spacing:-0.01em;">Get it on Google Play &rarr;</a>
</td>
</tr>
</table>

<p style="margin:0 0 14px;color:#E8E8F0;font-size:16px;line-height:1.5;font-weight:600;">What it does</p>
<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 24px;">
<tr>
<td valign="top" style="padding:0 12px 14px 0;color:#00FF6A;font-size:16px;font-weight:700;line-height:1.5;">&bull;</td>
<td valign="top" style="padding:0 0 14px;color:#E8E8F0;font-size:16px;line-height:1.5;">Records your track on the map as you sweep, so you can see the ground you've covered and what you've missed.</td>
</tr>
<tr>
<td valign="top" style="padding:0 12px 14px 0;color:#00FF6A;font-size:16px;font-weight:700;line-height:1.5;">&bull;</td>
<td valign="top" style="padding:0 0 14px;color:#E8E8F0;font-size:16px;line-height:1.5;">Logs every find with its type, photos, depth and value, pinned where it came out of the ground.</td>
</tr>
<tr>
<td valign="top" style="padding:0 12px 14px 0;color:#00FF6A;font-size:16px;font-weight:700;line-height:1.5;">&bull;</td>
<td valign="top" style="padding:0 0 14px;color:#E8E8F0;font-size:16px;line-height:1.5;"><strong style="color:#E8E8F0;">Radar:</strong> see your group on the map, live, with pins and quick messages.</td>
</tr>
<tr>
<td valign="top" style="padding:0 12px 0 0;color:#00FF6A;font-size:16px;font-weight:700;line-height:1.5;">&bull;</td>
<td valign="top" style="color:#E8E8F0;font-size:16px;line-height:1.5;">Keeps your permissions in one vault, with the boundary drawn on the map and a permission letter as a PDF.</td>
</tr>
</table>

<p style="margin:0 0 24px;color:#E8E8F0;font-size:16px;line-height:1.65;">The app is free to install. Pro unlocks the rest. <strong style="color:#E8E8F0;">One-time payment. No subscription.</strong></p>

<p style="margin:0;color:#B0B0CC;font-size:14px;line-height:1.65;">Android only for now. If anything feels off, hit reply and tell me - that feedback shapes what comes next.</p>

<p style="margin:32px 0 4px;color:#E8E8F0;font-size:16px;line-height:1.5;">Thanks for signing up early. Good luck out there.</p>
<p style="margin:16px 0 4px;color:#E8E8F0;font-size:16px;line-height:1.5;">Lorand</p>
<p style="margin:0;font-size:14px;"><a href="https://sweeptrack.pro" style="color:#00FF6A;text-decoration:none;font-weight:500;">sweeptrack.pro</a></p>

</td>
</tr>

<tr>
<td align="center" style="padding-top:24px;">
<p style="margin:0;color:rgba(232,232,240,0.4);font-size:12px;line-height:1.5;">SweepTrack Pro</p>
</td>
</tr>

</table>
</td>
</tr>
</table>
</body>
</html>`;
