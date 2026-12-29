import type { Metadata } from "next";

// Shared by the two root layouts and pages that replace their Open Graph metadata.
export const socialImage = {
  url: "https://sweeptrack.pro/opengraph-image",
  width: 1200,
  height: 630,
  alt: "SweepTrack Pro, a metal detecting GPS app for Android",
};

export function legalMetadata(path: string, title: string, description: string): Metadata {
  const card = { title, description, images: [socialImage] };
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { ...card, url: path, type: "website", siteName: "SweepTrack Pro" },
    twitter: { ...card, card: "summary_large_image" },
  };
}
