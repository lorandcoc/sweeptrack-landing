// Run from the site root with a local production server.
import assert from "node:assert/strict";
const route = "/how-a-metal-detector-works";
const server = process.argv[2] ?? "http://localhost:3000";
async function get(path) {
  const request = await fetch(new URL(path, server));
  assert.equal(request.status, 200, path);
  return request;
}
const page = await (await get(route)).text();
for (const name of ["anatomy", "signal", "compare"]) assert.ok(page.includes('id="' + name + '"'), name);
assert.ok(page.includes('href="https://sweeptrack.pro' + route + '"'));
assert.ok((await (await get("/sitemap.xml")).text()).includes(route));
for (const link of ["/", "/blog"]) {
  assert.ok((await (await get(link)).text()).includes('href="' + route + '"'), link);
}
for (const model of ["deus", "manticore"]) {
  const data = Buffer.from(await (await get("/detectors/" + model + ".glb")).arrayBuffer());
  assert.equal(data.toString("ascii", 0, 4), "glTF");
  const gltf = JSON.parse(data.toString("utf8", 20, 20 + data.readUInt32LE(12)));
  assert.ok(gltf.extensionsRequired.includes("EXT_meshopt_compression"));
  const names = gltf.nodes.map((node) => node.name);
  assert.equal(names.includes("connector"), model === "manticore");
  for (const id of [
    "coil",
    "skid",
    "bolt",
    "tx",
    "rx",
    "spacer",
    "upper",
    "mid",
    "lower",
    "grip",
    "pod",
    "cuff",
  ]) {
    assert.ok(names.includes(id), model + " " + id);
  }
  for (const id of [
    "assembled",
    "collapsed",
    "exploded",
    "inside",
    "coil",
    "lower",
    "mid",
    "grip",
    "pod",
    "cuff",
  ]) {
    const poster = await get("/detectors/" + model + "-" + id + ".webp");
    assert.equal(poster.headers.get("content-type"), "image/webp");
    await poster.arrayBuffer();
  }
}
assert.equal((await get("/detectors/preview.jpg")).headers.get("content-type"), "image/jpeg");
console.log(
  "Passed detector discovery, static content, 25 GLB nodes, 20 fallback images and social preview.",
);
