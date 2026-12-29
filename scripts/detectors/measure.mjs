// Node 22.18+. Check real, decoded mesh bounds. This checks our implementation
// against the published nominal spans, not physical manufacturing tolerances.
import { readFile } from "node:fs/promises";
import assert from "node:assert/strict";
import { Box3, Vector3 } from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import { nodes, travel } from "../../components/detectors/parts.ts";

const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
// Geometry test only. Skip the browser-specific image path in Node.
loader.register(() => ({ name: "SkipImages", loadTexture: async () => null }));
for (const model of ["manticore", "deus"]) {
  const src = await readFile(new URL("../../public/detectors/" + model + ".glb", import.meta.url));
  // Check UV channels before skipping browser-only image decoding. An
  // invalid UV index can cause WebGL to drop an otherwise valid mesh.
  const info = JSON.parse(src.toString("utf8", 20, 20 + src.readUInt32LE(12)));
  for (const mesh of info.meshes) {
    for (const prim of mesh.primitives) {
      const mat = info.materials[prim.material];
      for (const tex of [mat?.pbrMetallicRoughness?.baseColorTexture, mat?.emissiveTexture]) {
        if (!tex) continue;
        const uv = tex.extensions?.KHR_texture_transform?.texCoord ?? tex.texCoord ?? 0;
        assert(prim.attributes["TEXCOORD_" + uv] !== undefined, model + " missing UVs for " + mat.name);
      }
    }
  }
  const { scene } = await loader.parseAsync(
    src.buffer.slice(src.byteOffset, src.byteOffset + src.byteLength),
    "",
  );
  scene.updateMatrixWorld(true);
  const dims = travel[model];
  const stemOnly = model === "deus";
  const parts = Object.fromEntries(
    nodes.map((id) => {
      const mesh = scene.getObjectByName(id);
      assert.ok(mesh, model + " " + id);
      const box = new Box3().setFromObject(mesh, true);
      assert.ok(!box.isEmpty(), id + " is empty");
      box.min.multiplyScalar(1000);
      box.max.multiplyScalar(1000);
      return [id, box];
    }),
  );
  function near(label, value, target, tol = 1) {
    console.log(model, label, value.toFixed(2) + " mm", "target", target);
    assert.ok(Math.abs(value - target) <= tol, model + " " + label + " outside model tolerance");
  }
  near("coil width", parts.skid.getSize(new Vector3()).z, stemOnly ? 280 : 279.4, 0.4);
  // Exclude the coil, pivot fastener and removable RC for XP's stem spec.
  const groups = stemOnly
    ? ["lower", "mid", "upper", "grip", "cuff"]
    : ["skid", "coil", "bolt", "lower", "mid", "upper", "grip", "cuff", "pod"];
  for (const packed of [false, true]) {
    const envelope = new Box3();
    for (const id of groups) {
      const offset =
        id === "mid" ? dims.partial : ["upper", "grip", "pod", "cuff"].includes(id) ? dims.total : 0;
      let bounds = parts[id].clone();
      if (packed && dims.tip && (id === "coil" || id === "skid")) {
        const head = scene.getObjectByName(id);
        head.rotation.z = -(dims.tip * Math.PI) / 180;
        head.updateMatrixWorld(true);
        bounds = new Box3().setFromObject(head, true);
        bounds.min.multiplyScalar(1000);
        bounds.max.multiplyScalar(1000);
      }
      envelope.union(bounds.translate(new Vector3(packed ? -offset : 0, 0, 0)));
    }
    const label = packed ? "collapsed" : "extended";
    near(label + " start", envelope.min.x, packed ? dims.packedStart : dims.start);
    near(
      label + (stemOnly ? " stem" : " detector"),
      envelope.max.x - envelope.min.x,
      (stemOnly ? [1300, 580] : [1440, 630])[Number(packed)],
    );
  }
}
