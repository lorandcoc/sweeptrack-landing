"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { useI18n } from "@/lib/i18n";

/* ── Locale-keyed dynamic loaders ────────────────────────────── */

type Loaders = Record<string, () => Promise<{ default: string }>>;

const termsLoaders: Loaders = {
  en: () => import("@/legal/terms/en.md"),
  ro: () => import("@/legal/terms/ro.md"),
  de: () => import("@/legal/terms/de.md"),
  es: () => import("@/legal/terms/es.md"),
  fr: () => import("@/legal/terms/fr.md"),
  nl: () => import("@/legal/terms/nl.md"),
  pl: () => import("@/legal/terms/pl.md"),
  it: () => import("@/legal/terms/it.md"),
  pt: () => import("@/legal/terms/pt.md"),
  sv: () => import("@/legal/terms/sv.md"),
  tr: () => import("@/legal/terms/tr.md"),
  da: () => import("@/legal/terms/da.md"),
  hu: () => import("@/legal/terms/hu.md"),
  ru: () => import("@/legal/terms/ru.md"),
};

const privacyLoaders: Loaders = {
  en: () => import("@/legal/privacy/en.md"),
  ro: () => import("@/legal/privacy/ro.md"),
  de: () => import("@/legal/privacy/de.md"),
  es: () => import("@/legal/privacy/es.md"),
  fr: () => import("@/legal/privacy/fr.md"),
  nl: () => import("@/legal/privacy/nl.md"),
  pl: () => import("@/legal/privacy/pl.md"),
  it: () => import("@/legal/privacy/it.md"),
  pt: () => import("@/legal/privacy/pt.md"),
  sv: () => import("@/legal/privacy/sv.md"),
  tr: () => import("@/legal/privacy/tr.md"),
  da: () => import("@/legal/privacy/da.md"),
  hu: () => import("@/legal/privacy/hu.md"),
  ru: () => import("@/legal/privacy/ru.md"),
};

// Data-deletion page is EN-only for launch. The loader fallback in the effect
// hook below already falls back to .en when a locale-specific loader is
// missing, so non-English visitors see the EN page until translations land.
const dataDeletionLoaders: Loaders = {
  en: () => import("@/legal/data-deletion/en.md"),
};

// Radar privacy is EN-only for launch. The effect-hook fallback below loads .en
// when a locale-specific loader is missing, so non-English visitors see the EN
// page until translations land (same pattern as data-deletion above).
const radarPrivacyLoaders: Loaders = {
  en: () => import("@/legal/privacy-radar/en.md"),
};

// SweepTrack RO (com.sweeptrack.ro) is a SEPARATE Play listing from SweepTrack Pro
// (com.sweeptrack.native) with materially different data handling — notably it bills
// RevenueCat under a stable device identifier (Android SSAID) rather than Pro's random
// anonymous ID, and it keeps a free-tier monthly session counter in Firebase. Pro's
// /privacy page must therefore NOT be reused for it. Romanian is the app's primary
// language; Hungarian falls back to EN via the effect-hook fallback below.
const privacyRoAppLoaders: Loaders = {
  ro: () => import("@/legal/privacy-ro-app/ro.md"),
  en: () => import("@/legal/privacy-ro-app/en.md"),
};

const pageLoaders = {
  terms: termsLoaders,
  privacy: privacyLoaders,
  "data-deletion": dataDeletionLoaders,
  "privacy-radar": radarPrivacyLoaders,
  "privacy-ro-app": privacyRoAppLoaders,
};

/* ── Tiny Markdown → HTML converter (no deps) ───────────────── */

function md(src: string): string {
  // Normalise line endings
  let s = src.replace(/\r\n?/g, "\n");

  // Stash code blocks and links before any other transformation runs over
  // them, so later passes for bold/italic/etc. can't reach inside their
  // contents. Restoring happens at the end.
  //
  // The previous version applied bold/italic regexes after wrapping code in
  // `<code>`, which meant `<code>**bold**</code>` ended up as
  // `<code><strong>bold</strong></code>`.
  const stashed: string[] = [];
  const stash = (html: string) => {
    const token = `\u0000STASH${stashed.length}\u0000`;
    stashed.push(html);
    return token;
  };

  // Fenced code blocks (```…```)
  s = s.replace(/```(\w*)\n([\s\S]*?)```/g, (_, _lang, code) =>
    stash(`<pre><code>${esc(code.trimEnd())}</code></pre>`),
  );

  // Inline code
  s = s.replace(/`([^`]+)`/g, (_, c) => stash(`<code>${esc(c)}</code>`));

  // Horizontal rules
  s = s.replace(/^---+$/gm, "<hr />");

  // Headings
  s = s.replace(/^### (.+)$/gm, '<h3 class="text-base font-semibold text-foreground/90 mb-2 mt-6">$1</h3>');
  s = s.replace(/^## (.+)$/gm, '<h2 class="text-lg font-semibold text-accent mb-3 mt-8">$1</h2>');
  s = s.replace(/^# (.+)$/gm, '<h1 class="text-3xl font-bold mb-1">$1</h1>');

  // Bold + italic — safe to run on the whole string now because stashed code
  // blocks have been replaced with opaque tokens.
  s = s.replace(/\*\*\*(.+?)\*\*\*/g, "<strong><em>$1</em></strong>");
  s = s.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  s = s.replace(/\*(.+?)\*/g, "<em>$1</em>");

  // Links — stash these too so the link target attribute can't be mangled by
  // later transformations (e.g. an underscore in the URL becoming italic).
  // mailto: links open inline; everything else opens in a new tab.
  s = s.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, text, url) => {
    const isMailto = url.startsWith("mailto:");
    const attrs = isMailto
      ? `href="${url}" class="text-accent hover:underline"`
      : `href="${url}" class="text-accent hover:underline" target="_blank" rel="noopener noreferrer"`;
    return stash(`<a ${attrs}>${text}</a>`);
  });

  // Unordered lists: gather consecutive `- ` lines into <ul>
  s = s.replace(/(^- .+$\n?)+/gm, (block) => {
    const items = block
      .trim()
      .split("\n")
      .map((line) => `<li>${line.replace(/^- /, "")}</li>`)
      .join("\n");
    return `<ul class="list-disc list-inside space-y-1.5 ml-2 mb-3">${items}</ul>\n`;
  });

  // Paragraphs: blank-line-separated non-tag text
  s = s
    .split("\n\n")
    .map((block) => {
      const t = block.trim();
      if (!t) return "";
      // Don't wrap blocks that already start with an HTML block-level tag
      if (/^<(h[1-6]|ul|ol|li|pre|hr|div|section|table|blockquote)/i.test(t)) return t;
      return `<p class="mb-3">${t.replace(/\n/g, "<br />")}</p>`;
    })
    .join("\n");

  // Restore stashed code blocks and links in one pass.
  s = s.replace(/\u0000STASH(\d+)\u0000/g, (_, n) => stashed[Number(n)] ?? "");

  return s;
}

function esc(s: string) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

/* ── Component ───────────────────────────────────────────────── */

export default function LegalPage({ page, initialText }: { page: keyof typeof pageLoaders; initialText?: string }) {
  const { t, locale } = useI18n();
  // Render server-supplied policy text even if the browser blocks client scripts.
  const [raw, setRaw] = useState<string | null>(initialText ?? null);

  useEffect(() => {
    if (initialText && locale === "en") return;
    const loaders = pageLoaders[page];
    const loader = loaders[locale] || loaders.en;
    loader().then((m) => setRaw(typeof m === "string" ? m : m.default)).catch(() => {
      // Fallback to English if the locale file doesn't exist
      loaders.en().then((m) => setRaw(typeof m === "string" ? m : m.default));
    });
  }, [locale, page, initialText]);

  const html = useMemo(() => (raw ? md(raw) : ""), [raw]);

  if (!raw) {
    return (
      <main className="flex-1 flex justify-center px-4 py-12">
        <div className="max-w-2xl w-full animate-pulse space-y-4">
          <div className="h-4 bg-surface-variant rounded w-24" />
          <div className="h-8 bg-surface-variant rounded w-64" />
          <div className="h-4 bg-surface-variant rounded w-full" />
          <div className="h-4 bg-surface-variant rounded w-5/6" />
          <div className="h-4 bg-surface-variant rounded w-4/6" />
        </div>
      </main>
    );
  }

  return (
    <main className="flex-1 flex justify-center px-4 py-12">
      <article className="max-w-2xl w-full">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-muted hover:text-accent transition-colors mb-8 text-sm"
        >
          &larr; {t("legal.back")}
        </Link>

        <div
          className="space-y-2 text-foreground/90 leading-relaxed text-sm legal-prose"
          dangerouslySetInnerHTML={{ __html: html }}
        />

        <div className="mt-12 pt-8 border-t border-surface-variant text-center text-muted text-xs">
          &copy; {new Date().getFullYear()} Coc Lorand-Adrian P.F.A. {t("legal.rights")}
        </div>
      </article>
    </main>
  );
}
