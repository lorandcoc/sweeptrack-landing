import { socialImage } from "@/lib/social";
import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Source_Serif_4 } from "next/font/google";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";

const GA_MEASUREMENT_ID = "G-E8V2DG5WMC";

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  weight: ["400", "600"],
  display: "swap",
  preload: false,
});

// Headings use a serif that echoes the lettering on the old topo maps the app
// overlays; body text stays a plain sans like the app UI. Source Serif 4 also
// covers Cyrillic, which Space Grotesk did not (the /ru headings fell back to
// a system font). The opsz axis gives large headings their display cut.
const sourceSerif = Source_Serif_4({
  variable: "--font-display",
  subsets: ["latin"],
  axes: ["opsz"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#090E0B",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://sweeptrack.pro"),
  title: {
    default: "Metal Detecting App for Android | SweepTrack Pro",
    template: "%s | SweepTrack Pro",
  },
  description:
    "Metal detecting app for Android. GPS tracking, old USGS topo map overlays, offline maps for the US, Permission Vault, Detecting Forecast and Cloud Backup. Free download, no ads.",
  openGraph: { images: [socialImage] },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  other: {
    "google-site-verification": "NxYPPcarbhOOTS89dkKan0TTRaaK3DZlT_hAcxbaMLU",
  },
  icons: {
    // The manifest already lists the Android icons. Apple needs the dedicated
    // <link rel="apple-touch-icon"> at 180×180 (flattened PNG on the brand
    // background, since iOS ignores transparency).
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
};

export default function SiteDocument({
  language = "en",
  children,
}: Readonly<{
  children: React.ReactNode;
  language?: string;
}>) {
  return (
    <html
      lang={language}
      className={`${inter.variable} ${jetbrainsMono.variable} ${sourceSerif.variable} antialiased overflow-x-clip`}
    >
      <body className="min-h-full overflow-x-clip">
        <div className="relative z-10 flex flex-col min-h-full w-full">{children}</div>
        <Analytics />
        <SpeedInsights />
      </body>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${GA_MEASUREMENT_ID}');
        `}
      </Script>
    </html>
  );
}
