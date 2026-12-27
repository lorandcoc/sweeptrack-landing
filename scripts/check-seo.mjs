// Run against a production build with: node scripts/check-seo.mjs http://localhost:3000
import assert from "node:assert/strict";

const base = new URL(process.argv[2] || "http://localhost:3000");
const site = "https://sweeptrack.pro";
const languages = "en ro de es fr nl pl it pt sv tr da hu ru".split(" ");
const home = (lang) => lang === "en" || lang === "x-default" ? "/" : "/" + lang;
const absolute = (path) => path === "/" ? site : site + path;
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
for (const path of [...languages.map(home), "/blog", "/features", "/whats-new", "/iphone", ...targets.map((u) => u.split("#")[0])]) {
  assert.ok(paths.includes(path), "Missing sitemap URL " + path);
}
const titles = new Set();
const descriptions = new Set();
async function check(path) {
  const page = (await get(path)).replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
  const links = tags(page, "link");
  const metadata = tags(page, "meta");
  const title = page.match(/<title>(.+?)<\/title>/)?.[1];
  assert.ok(title && (title.match(/sweeptrack pro/gi) || []).length <= 1, path + " title " + title);
  const canonicals = links.filter((tag) => attr(tag, "rel") === "canonical").map((tag) => attr(tag, "href"));
  assert.deepEqual(canonicals, [absolute(path)], path + " canonical");
  assert.ok(!metadata.some((tag) => /^(robots|googlebot)$/i.test(attr(tag, "name")) && /noindex/i.test(attr(tag, "content"))), path + " noindex");
  assert.ok(metadata.some((tag) => attr(tag, "property") === "og:image" && attr(tag, "content")?.startsWith(site + "/")), path + " preview image");
  for (const target of targets) {
    const [url, id] = target.split("#");
    if (path === url) assert.ok(page.includes('id="' + id + '"'), "Missing " + target);
  }
  const lang = languages.find((code) => home(code) === path);
  if (!lang) return;
  assert.equal(attr(tags(page, "html")[0], "lang"), lang, path + " document language");
  const summary = attr(metadata.find((tag) => attr(tag, "name") === "description") || "", "content");
  assert.ok(summary && !titles.has(title) && !descriptions.has(summary), path + " missing or repeated search copy");
  titles.add(title);
  descriptions.add(summary);
  const anchors = tags(page, "a");
  const alternates = links.filter((tag) => attr(tag, "hreflang"));
  assert.equal(alternates.length, languages.length + 1, path + " alternate count");
  for (const code of [...languages, "x-default"]) {
    assert.ok(alternates.some((tag) => attr(tag, "hreflang") === code && attr(tag, "href") === absolute(home(code))), path + " alternate " + code);
    if (code !== "x-default") assert.ok(anchors.some((tag) => attr(tag, "hreflang") === code && attr(tag, "href") === home(code)), path + " language link " + code);
  }
  for (const url of [...targets, "/whats-new", "/iphone"]) {
    assert.ok(anchors.some((tag) => attr(tag, "href") === url), path + " product link " + url);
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
console.log("Passed", paths.length, "sitemap URLs,", titles.size, "languages and", targets.length, "feature destinations");
