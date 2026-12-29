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
const guidePath = "/blog/choosing-a-metal-detecting-app";
const demoPaths = targets.map((target) => "/videos/" + target.split("#")[1]);
const xmlBlocks = sitemap.split("<url>").slice(1);
for (const path of [guidePath, ...demoPaths]) assert.ok(paths.includes(path), "Missing " + path);
const feed = await get("/blog/feed.xml");
assert.ok(feed.includes("<link>" + site + guidePath + "</link>"), "Field test missing from RSS");
const robots = await get("/robots.txt");
assert.ok(robots.includes("Sitemap: " + site + "/sitemap.xml"), "Sitemap not advertised in robots.txt");

function checkDiscovery(path, page, schemas, anchors) {
  const hasLink = (href) => anchors.some((tag) => attr(tag, "href") === href);
  const findSchema = (type) => schemas.find((item) => item["@type"] === type);
  if (path === "/" || path === "/blog") assert.ok(hasLink(guidePath), "Missing field test link on " + path);
  if (path === "/") {
    const app = findSchema("SoftwareApplication");
    assert.ok(app.alternateName.includes("SweepTrack Metal Detecting App"));
    assert.equal(app.sameAs, "https://play.google.com/store/apps/details?id=com.sweeptrack.native");
    assert.match(app.description, /field companion app/i);
    assert.match(page.match(/<main[\s\S]*?<\/main>/)?.[0] || "", /field companion app/i);
  }
  if (path === guidePath) {
    assert.equal(findSchema("BlogPosting")?.author?.name, "Loriba");
    assert.ok(hasLink("/field-test.csv") && page.includes('id="field-test"'));
  }
  targets.forEach((target, i) => {
    if (path === target.split("#")[0]) assert.ok(hasLink(demoPaths[i]), "Missing watch link on " + path);
  });
  if (!demoPaths.includes(path)) return;
  const video = findSchema("VideoObject");
  const player = tags(page, "video")[0];
  const xml = xmlBlocks.find((entry) => entry.includes("<loc>" + site + path + "</loc>"));
  assert.equal(video.url, site + path);
  assert.equal(video.contentUrl, site + attr(player, "src"));
  assert.equal(video.thumbnailUrl, site + attr(player, "poster"));
  assert.ok(video.transcript.length > 100 && page.includes("Video transcript"), path + " transcript");
  assert.ok(xml.includes("<video:content_loc>" + video.contentUrl + "</video:content_loc>"));
  assert.ok(xml.includes("<video:thumbnail_loc>" + video.thumbnailUrl + "</video:thumbnail_loc>"));
  const seconds = xml.match(/<video:duration>(\d+)<\/video:duration>/)?.[1];
  assert.ok(seconds && video.duration === "PT" + seconds + "S", path + " duration");
  for (const code of languages) {
    assert.ok(tags(page, "track").some((t) => attr(t, "srclang") === code && attr(t, "src") === attr(player, "src").replace(".mp4", "." + code + ".vtt")), path + " caption " + code);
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
  const schemas = [...source.matchAll(/<script[^>]+type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)]
    .flatMap(([, json]) => { const data = JSON.parse(json); return data["@graph"] || [data]; });
  const anchors = tags(page, "a");
  checkDiscovery(path, page, schemas, anchors);
  const variant = translated.get(path);
  if (!variant) return;
  const { lang, suffix } = variant;
  assert.equal(tags(page, "h1").length, 1, path + " heading");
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
