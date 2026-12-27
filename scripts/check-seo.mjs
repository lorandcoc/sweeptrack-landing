// Run against a production build with: node scripts/check-seo.mjs http://localhost:3000
import assert from "node:assert/strict";

const base = new URL(process.argv[2] || "http://localhost:3000");
const site = "https://sweeptrack.pro";
const languages = "en ro de es fr nl pl it pt sv tr da hu ru".split(" ");
const home = (lang) => lang === "en" || lang === "x-default" ? "/" : "/" + lang;
const absolute = (path) => path === "/" ? site : site + path;
const sections = [
  "", "/features", "/coverage", "/overlays", "/permissions", "/finds-intelligence",
  "/radar", "/pricing", "/whats-new", "/iphone", "/trust", "/clubs",
  "/blog/how-to-track-metal-detecting-sessions-gps",
];
const route = (lang, suffix) => ((home(lang) === "/" ? "" : home(lang)) + suffix) || "/";
const translated = new Map(languages.flatMap((lang) =>
  sections.map((suffix) => [route(lang, suffix), { lang, suffix }])
));
const targets = ["/coverage#continue-session", "/coverage#return-here", "/permissions#field-history", "/finds-intelligence#unsorted-review"];
const tags = (doc, tag) => doc.match(new RegExp("<" + tag + "\\b[^>]*>", "gi")) || [];
function attr(tag, name) {
  return tag.match(new RegExp('\\s' + name + '="([^"]*)"', "i"))?.[1];
}

async function get(path, headers = {}) {
  const response = await fetch(new URL(path, base), { redirect: "manual", headers, signal: AbortSignal.timeout(25000) });
  assert.equal(response.status, 200, path + " returned " + response.status);
  assert.doesNotMatch(response.headers.get("x-robots-tag") || "", /noindex/i, path);
  return response.text();
}

const sitemap = await get("/sitemap.xml");
const paths = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(([, url]) => {
  assert.equal(new URL(url).origin, site);
  return new URL(url).pathname;
});
assert.equal(new Set(paths).size, paths.length, "Duplicate sitemap URL");
for (const path of [...translated.keys(), "/blog"]) {
  assert.ok(paths.includes(path), "Missing sitemap URL " + path);
}
for (const block of sitemap.split("<url>").slice(1)) {
  const path = new URL(block.match(/<loc>(.*?)<\/loc>/)[1]).pathname;
  const entry = translated.get(path);
  if (!entry) continue;
  const choices = tags(block, "xhtml:link");
  for (const code of [...languages, "x-default"]) {
    assert.ok(choices.some((tag) => attr(tag, "hreflang") === code && attr(tag, "href") === absolute(route(code, entry.suffix))), path + " sitemap " + code);
  }
}
const titles = new Set();
const descriptions = new Set();
async function check(path) {
  const source = await get(path);
  const page = source.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
  const links = tags(page, "link");
  const metadata = tags(page, "meta");
  const title = page.match(/<title>(.+?)<\/title>/)?.[1];
  assert.ok(title && (title.match(/sweeptrack pro/gi) || []).length <= 1, path + " title " + title);
  const canonicals = links.filter((tag) => attr(tag, "rel") === "canonical").map((tag) => attr(tag, "href"));
  assert.deepEqual(canonicals, [absolute(path)], path + " canonical");
  assert.ok(!metadata.some((tag) => /^(robots|googlebot)$/i.test(attr(tag, "name")) && /noindex/i.test(attr(tag, "content"))), path + " noindex");
  assert.ok(metadata.some((tag) => attr(tag, "property") === "og:image" && attr(tag, "content")?.startsWith(site + "/")), path + " preview image");
  const variant = translated.get(path);
  if (!variant) return;
  const { lang, suffix } = variant;
  assert.equal(tags(page, "h1").length, 1, path + " heading");
  const schemas = [...source.matchAll(/<script[^>]+type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)]
    .flatMap(([, json]) => { const data = JSON.parse(json); return data["@graph"] || [data]; });
  assert.ok(schemas.some((item) => item.url === absolute(path) && item.inLanguage === lang), path + " schema");
  for (const target of targets) {
    const [url, id] = target.split("#");
    if (suffix === url) {
      assert.ok(page.includes('id="' + id + '"'), "Missing " + target);
      assert.ok(tags(page, "track").some((t) => attr(t, "src") === "/demos/" + id + "." + lang + ".vtt" && attr(t, "srclang") === lang && t.includes("default")), path + " captions " + id);
    }
  }
  assert.equal(attr(tags(page, "html")[0], "lang"), lang, path + " document language");
  const summary = attr(metadata.find((tag) => attr(tag, "name") === "description") || "", "content");
  assert.ok(summary && !titles.has(suffix + title) && !descriptions.has(suffix + summary), path + " missing or repeated search copy");
  titles.add(suffix + title);
  descriptions.add(suffix + summary);
  const anchors = tags(page, "a");
  const alternates = links.filter((tag) => attr(tag, "hreflang"));
  assert.equal(alternates.length, languages.length + 1, path + " alternate count");
  for (const code of [...languages, "x-default"]) {
    assert.ok(alternates.some((tag) => attr(tag, "hreflang") === code && attr(tag, "href") === absolute(route(code, suffix))), path + " alternate " + code);
    if (code !== "x-default") assert.ok(anchors.some((tag) => attr(tag, "hreflang") === code && attr(tag, "href") === route(code, suffix)), path + " language link " + code);
  }
  if (suffix && suffix !== "/features" && suffix !== "/whats-new") return;
  for (const url of [...targets, "/whats-new", "/iphone"]) {
    assert.ok(anchors.some((tag) => attr(tag, "href") === route(lang, url)), path + " product link " + url);
  }
}

for (let i = 0; i < paths.length; i += 4) {
  await Promise.all(paths.slice(i, i + 4).map(check));
}
for (const country of ["RO", "PL", "DE"]) {
  const headers = { "Accept-Language": country.toLowerCase(), cookie: "st-geo-lang=" + country.toLowerCase() };
  if (base.origin !== site) headers["x-vercel-ip-country"] = country;
  const root = await get("/", headers);
  assert.equal(attr(tags(root, "html")[0], "lang"), "en");
}
console.log("Passed", paths.length, "sitemap URLs,", titles.size, "localized pages in", languages.length, "languages and", targets.length, "feature destinations");
