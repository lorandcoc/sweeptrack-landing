import {
  Box3,
  CatmullRomCurve3,
  Color,
  DirectionalLight,
  Group,
  HemisphereLight,
  MathUtils,
  Mesh,
  MeshStandardMaterial,
  OrthographicCamera,
  PCFShadowMap,
  PMREMGenerator,
  Quaternion,
  Raycaster,
  Scene,
  SRGBColorSpace,
  Texture,
  TubeGeometry,
  Vector2,
  Vector3,
  WebGLRenderer,
  type Material,
  type Object3D,
} from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import {
  nodes,
  partOwner,
  travel,
  type Layer,
  type Model,
  type NodeId,
  type Piece,
  type View,
} from "./parts";

type Point = [number, number, number];
type Pose = { at: Vector3; q: Quaternion; scale: number; visible: boolean };
type Parts = Record<NodeId, Object3D>;
type Handlers = {
  inspect: (p: Piece) => void;
  layer: (p: Layer) => void;
  stopSpin: () => void;
  ready: () => void;
  error: () => void;
};
const v = (x = 0, y = 0, z = 0) => new Vector3(x, y, z);
const axis = (xyz: Vector3, angle: number) => new Quaternion().setFromAxisAngle(xyz, angle);
const viewAngle = (yaw: number, tilt: number, roll: number) =>
  axis(v(0, 0, 1), roll)
    .multiply(axis(v(1), tilt))
    .multiply(axis(v(0, 1), -yaw));

const separation: Partial<Record<NodeId, Point>> = {
  skid: [-530, -168, 0],
  coil: [-385, 56, 0],
  bolt: [-284, 0, 80],
  tx: [-480, -95, 0],
  rx: [-434, -21, 0],
  lower: [-169, 0, 0],
  mid: [14, 0, 0],
  upper: [217, 0, 0],
  grip: [152, 112, 0],
  pod: [69, 209, 0],
  cuff: [410, 62, 0],
};
const xpSeparation: Partial<Record<NodeId, Point>> = {
  upper: [393, 0, 0],
  grip: [215, 0, 0],
  pod: [166, 155, 0],
  cuff: [565, 0, 0],
};
const coilStack: Partial<Record<NodeId, number>> = {
  coil: 176,
  rx: 88,
  spacer: 0,
  tx: -88,
  skid: -176,
};
const fold = axis(v(0, 0, 1), (58 * Math.PI) / 180);
function pose(id: NodeId, state: View): Pose {
  const { mode, focus, model } = state;
  const at = v(),
    q = new Quaternion();
  const inside = focus === "inside";
  const layer = coilStack[id];
  const internal = id === "rx" || id === "tx" || id === "spacer";
  // The buried windings are a concept diagram, never separate service parts.
  const owner = partOwner(state.model, id);
  const visible = inside ? layer !== undefined : !internal && (!focus || owner === focus);
  if (inside) {
    q.copy(fold);
    at.y = layer ?? 0;
  } else if (!focus && mode === "collapsed") {
    // The M11 tips about the transverse bolt as the tubes nest. The XP
    // middle tube passes through the handle with the remote off its clip.
    if (model === "manticore" && (id === "coil" || id === "skid"))
      q.setFromAxisAngle(v(0, 0, 1), -MathUtils.degToRad(travel.manticore.tip));
    if (id === "mid") at.x = -travel[model].partial;
    else if (id === "pod" && model === "deus") at.set(-665, 104, 30);
    else if (["upper", "grip", "pod", "cuff"].includes(id)) at.x = -travel[model].total;
  } else if (!focus && (mode === "exploded" || (mode === "build" && !state.fitted.includes(owner)))) {
    at.fromArray((model === "deus" ? xpSeparation[id] : undefined) ?? separation[id] ?? [0, 0, 0]);
  }
  return { at, q, scale: 1, visible };
}

function orientation({ focus, mode }: View, aspect: number) {
  if (focus === "pod") return viewAngle(1.36, 0.245, 0.025);
  if (focus === "inside") return viewAngle(0.6, 0.315, 0);
  if (focus === "coil") return viewAngle(1.185, 0.322, -0.164);
  if (focus === "cuff") return viewAngle(-0.62, 0.31, 0.06);
  if (focus === "grip") return viewAngle(0.39, 0.15, -0.09);
  if (focus === "lower" || focus === "mid") return viewAngle(0.57, 0.4, Math.atan(0.86 / aspect) + 0.25);
  const compact = mode === "collapsed";
  const apart = mode === "exploded";
  // Compose along the usable diagonal, keeping the display turned to camera.
  const slope = Math.atan(
    (aspect < 1.2 ? (compact ? 0.94 : 1.28) : compact ? 0.54 : apart ? 0.47 : 0.77) / aspect,
  );
  return viewAngle(
    compact ? 0.68 : 0.72,
    0.225,
    slope + 0.16 - MathUtils.smoothstep(aspect, 2.15, 3.65) * 0.105,
  );
}

function release(root: Object3D) {
  const maps = new Set<Texture>();
  const materials = new Set<Material>();
  root.traverse((o) => {
    if (!(o instanceof Mesh)) return;
    o.geometry.dispose();
    for (const mat of [o.material].flat()) materials.add(mat);
  });
  materials.forEach((m) => {
    for (const map of Object.values(m)) if (map instanceof Texture) maps.add(map);
    m.dispose();
  });
  maps.forEach((t) => {
    t.dispose();
    if (typeof ImageBitmap !== "undefined" && t.image instanceof ImageBitmap) t.image.close();
  });
}

// The gland is at (-10,24,18.5) on the M11. A short bend takes the cable
// to the far side of the lower tube. Its phase returns to zero under each
// retainer, including where it passes the back of the first lever.
function cable(retraction: number) {
  const shift = retraction * travel.manticore.total;
  const start = 85 + 38 * retraction;
  const end = 744 - 568 * retraction;
  const swing = -MathUtils.degToRad(travel.manticore.tip) * retraction;
  const cam = 459 - travel.manticore.partial * retraction;
  const middle = Math.max(cam, start + (end - start) * 0.55);
  const pts = [
    v(-10, 18.5, -24).applyAxisAngle(v(0, 0, 1), swing - MathUtils.degToRad(58)),
    v(21, 24.9, -24).applyAxisAngle(v(0, 0, 1), swing),
    v(42, 26, -20),
    v(60, 16, -14),
    v(start - 11, 1, -12.2 - retraction * 13.5),
  ];
  for (let i = 0; i <= 168; i++) {
    // Four turns on the lower rod and three on the middle rod.
    const a = (i * Math.PI) / 12;
    const t = i < 96 ? i / 96 : (i - 96) / 72;
    const x = i < 96 ? MathUtils.lerp(start, middle, t) : MathUtils.lerp(middle, end, t);
    const collar = 1 - MathUtils.smoothstep(Math.abs(x - cam - 6), 22, 42);
    const lift = 1 - MathUtils.smoothstep(Math.abs(x - 844 + shift), 29, 48);
    const radius = (i < 96 ? 11.76 : 13.47) + 10 * collar + 12 * lift;
    const r = MathUtils.lerp(radius, 25.6, retraction * retraction);
    pts.push(v(x, -r * Math.sin(a), -r * Math.cos(a)));
  }
  // An angled run from the final keeper to the rear connector.
  pts.push(
    v(end + 9 - 19 * retraction, 5, -14 - 7 * retraction),
    v(769 - 644 * retraction, 32, -11),
    v(803 - 712 * retraction, 64 - 7 * retraction, -6),
    v(844 - shift, 84 - 2 * retraction, -1.2),
    v(864 - shift, 90.5, 0),
    v(877 - shift, 98, 0),
  );
  return new TubeGeometry(new CatmullRomCurve3(pts), 304, 2.85, 10, false);
}

// The M11 cable is captive. Keep a loose service loop with the coil in the
// exploded view, instead of suspending an unplugged connector on the handgrip.
function looseCable() {
  const pos = v(-10, 18.5, -24).applyQuaternion(fold.clone().invert());
  const pts = [pos, v(31, 47, -28), v(78, 61, -22)];
  for (let i = 0; i <= 108; i++) {
    const a = (2 * Math.PI * i) / 48;
    pts.push(v(132 + 53 * Math.sin(a), 119 - 53 * Math.cos(a), -20 + i * 0.35));
  }
  pts.push(v(183, 141, 16), v(172, 159, 13), v(170, 179, 6), v(181, 195, 0), v(200, 206, 0));
  return new TubeGeometry(new CatmullRomCurve3(pts), 274, 2.85, 10, false);
}

function finish(material: MeshStandardMaterial) {
  if (material.map) {
    material.map.colorSpace = SRGBColorSpace;
    material.map.anisotropy = 4;
    // The light faceplate and LCD should keep their greys under the key light.
    if (material.name.endsWith("LCD")) {
      material.color.setScalar(0.42);
      material.envMapIntensity = 0.22;
      material.roughness = 0.36;
    } else if (material.name.includes("silkscreen") || material.name.includes("Key legends")) {
      material.color.setScalar(/^(XP|DEUS|deus)/.test(material.name) ? 0.54 : 0.7);
      material.envMapIntensity = 0.53;
    }
  }
  if (/graphite resin|EPDM boot|socket/.test(material.name)) material.envMapIntensity = 0.24;
  if (
    !/twill|Soft grip|Webbing|M11 stipple|FMF satin casting|XP grip rubber|MANTICORE graphite/.test(
      material.name,
    )
  )
    return;
  const carbon = material.name.includes("twill");
  const stipple = material.name === "M11 stipple";
  // Object-space grain stays fixed to each part during rotation. Fade subpixel
  // detail on distant surfaces instead of letting the pattern shimmer.
  material.customProgramCacheKey = () => (carbon ? "twill" : stipple ? "cast" : "grain");
  material.onBeforeCompile = (shader) => {
    if (stipple) {
      // Injection-moulded grain breaks up the reflected softbox.
      shader.fragmentShader = shader.fragmentShader.replace(
        "#include <roughnessmap_fragment>",
        `#include <roughnessmap_fragment>
         roughnessFactor = clamp(roughnessFactor + (grain-.5) * .25 * detail, .28, .65);`,
      );
    }
    shader.vertexShader =
      "varying vec3 vSurface;\n" +
      shader.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\nvSurface = position * length(modelMatrix[0].xyz);",
      );
    shader.fragmentShader =
      "varying vec3 vSurface;\n" +
      shader.fragmentShader.replace(
        "#include <color_fragment>",
        `#include <color_fragment>
      vec2 uvGrain = vec2(vSurface.x + vSurface.z*.16, vSurface.y + vSurface.z*.82);
      float detail = 1.0 - smoothstep(.5,2.4,length(fwidth(uvGrain)));
      ${
        carbon
          ? `
        vec2 weave = vec2(uvGrain.x+uvGrain.y,uvGrain.x-uvGrain.y)*1.6;
        float twill = sin(weave.x)*sin(weave.y);
        diffuseColor.rgb *= 1.0 + detail*.56*twill;
      `
          : `
        float grain = fract(sin(dot(floor(uvGrain*3.),vec2(12.9898,78.233)))*43758.55);
        diffuseColor.rgb *= 1.0 + detail*.62*(grain-.5);
      `
      }`,
      );
  };
}

export function createViewer(canvas: HTMLCanvasElement, marks: HTMLElement, initial: View, events: Handlers) {
  const context = canvas.getContext("webgl2", {
    antialias: true,
    alpha: true,
    powerPreference: "high-performance",
  });
  if (!context) throw Error("WebGL 2 unavailable");
  const renderer = new WebGLRenderer({ canvas, context, antialias: true, alpha: true });
  const scene = new Scene(),
    root = new Group();
  const camera = new OrthographicCamera(-1, 1, 1, -1, 0.1, 10000);
  camera.position.z = 4000;
  scene.add(root);
  const env = new RoomEnvironment();
  const pmrem = new PMREMGenerator(renderer);
  const room = pmrem.fromScene(env, 0.04);
  scene.environment = room.texture;
  scene.environmentIntensity = 0.33;
  env.dispose();
  pmrem.dispose();
  const key = new DirectionalLight(0xfff9f0, 2.1);
  key.position.set(-450, 900, 520);
  const rim = new DirectionalLight(0xd0e6ff, 4.2);
  rim.position.set(380, 670, -500);
  const fill = new DirectionalLight(0xffffff, 0.45);
  fill.position.set(440, -80, 590);
  const strip = new DirectionalLight(0xfffaff, 0.92);
  strip.position.set(980, 54, 236);
  const bounce = new DirectionalLight(0xdeedff, 0.28);
  bounce.position.set(685, 690, 54);
  scene.add(key, rim, strip, bounce, fill, new HemisphereLight(0xf8fdff, 0xdac6ae, 0.33));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  Object.assign(key.shadow.camera, { left: -880, right: 880, bottom: -880, top: 880, near: 1, far: 2400 });
  key.shadow.camera.updateProjectionMatrix();
  key.shadow.bias = -0.0002;
  key.shadow.normalBias = 0.65;

  const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
  const raycaster = new Raycaster();
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const ghost = new MeshStandardMaterial({
    color: new Color("#abb9b8"),
    roughness: 0.7,
    metalness: 0,
    transparent: true,
    opacity: 0.43,
  });
  const cableMat = new MeshStandardMaterial({ color: 0x151619, roughness: 0.45 });
  const lead = new Mesh(cable(0), cableMat);
  lead.castShadow = true;
  lead.receiveShadow = true;
  const originals = new Map<Mesh, Material | Material[]>();
  const samples = new Map<NodeId, Vector3[]>();
  const states = new Map<NodeId, Pose>();
  let plug: Object3D | undefined;
  const cableKeepers = new Map<Mesh, number>();
  let remoteScreen: { texture: Texture; startup: number } | undefined;
  let packing: number | null = null;
  const loose = new Mesh(looseCable(), cableMat);
  loose.castShadow = true;
  let model: Model | null = null,
    hardware: Parts | null = null,
    current = initial;
  let disposed = false,
    shown = true,
    spin = false,
    pending = 0,
    frame = 0,
    timestamp = 0;
  let w = 1,
    h = 1,
    lastFold = 0;
  const target = v(),
    center = v(),
    pan = new Vector2(),
    desired = new Quaternion();
  let viewWidth = 1550,
    desiredWidth = viewWidth,
    zoom = 1,
    goalZoom = 1;
  let inertiaX = 0,
    inertiaY = 0;
  let userTurned = false;
  let safetyWidth = 0;
  let failed = false;
  function fail() {
    if (failed || disposed) return;
    failed = true;
    ++pending;
    cancelAnimationFrame(frame);
    frame = 0;
    pointerMap.clear();
    stopSpin();
    events.error();
  }
  const pointerMap = new Map<number, Vector2>();
  let start = new Vector2(),
    travelled = false,
    dragTime = 0;
  const abort = new AbortController();
  const signal = abort.signal;

  function queue() {
    if (!frame && !disposed && !failed && shown) frame = requestAnimationFrame(draw);
  }
  function stopSpin() {
    if (spin) events.stopSpin();
    spin = false;
  }
  function home(instant = false, resizeOnly = false) {
    if (!hardware || !model || failed) return;
    if (!resizeOnly) {
      zoom = goalZoom = 1;
      pan.set(0, 0);
      inertiaX = inertiaY = 0;
      userTurned = false;
    }
    safetyWidth = 0;
    const aspect = w / h;
    const measuring = !!current.dimensioned;
    const upright = aspect < 1.1;
    if (!resizeOnly || !userTurned || measuring) {
      desired.copy(measuring ? viewAngle(0, 0, upright ? Math.PI / 2 : 0) : orientation(current, aspect));
    }
    const box = new Box3();
    const pt = v();
    for (const id of nodes) {
      // Build targets remain at their assembled locations.
      const place = pose(id, current.mode === "build" ? { ...current, mode: "assembled" } : current);
      if (!place.visible) continue;
      for (const sample of samples.get(id)!) {
        pt.copy(sample).applyQuaternion(place.q).add(place.at).applyQuaternion(desired);
        box.expandByPoint(pt);
      }
    }
    if (measuring) {
      // Keep space for the dimension line, including on a phone in portrait.
      const dims = travel[current.model];
      const length = current.mode === "collapsed" ? dims.packed : dims.length;
      const left = current.mode === "collapsed" ? dims.packedStart : dims.start;
      const bottom = current.model === "deus" ? -240 : -190;
      for (const x of [left, left + length]) box.expandByPoint(v(x, bottom, 0).applyQuaternion(desired));
    }
    const size = box.getSize(v());
    box.getCenter(target).applyQuaternion(desired.clone().invert());
    const detail = current.focus !== null;
    const padX = detail ? 0.78 : current.mode === "build" ? 0.82 : w < 730 ? 0.84 : 0.805;
    const padY = detail ? 0.82 : current.mode === "build" ? Math.min(0.84, 1 - 48 / Math.max(100, h)) : 0.835;
    desiredWidth = Math.max(size.x / padX, (size.y * aspect) / padY);
    if (instant) {
      center.copy(target);
      viewWidth = desiredWidth;
      root.quaternion.copy(desired);
    }
    queue();
  }
  function update(state: View, instant = false) {
    if (disposed || failed) return;
    const was = current;
    current = state;
    if (state.model !== model) {
      if (was.model !== state.model) load(state.model);
      return;
    }
    if (!hardware) return;
    // The detachable RC uses its manufacturer startup screen when on
    // display. Its inspection card explains the program 4 example.
    if (remoteScreen)
      remoteScreen.texture.offset.x = remoteScreen.startup + (state.focus === "pod" ? 5 / 16 : 0);
    const building = state.mode === "build";
    for (const id of nodes) {
      const o = hardware[id],
        goal = pose(id, state);
      const owner = partOwner(state.model, id);
      const lost = building && !state.fitted.includes(owner);
      const muted = lost || (state.focus === "inside" && state.layer !== undefined && state.layer !== id);
      if (lost) goal.at.set(0, 0, 0);
      if (!o.visible && goal.visible && !instant) {
        o.position.copy(goal.at);
        if (id === "tx" || id === "rx" || id === "spacer") o.position.y = 0;
        o.quaternion.copy(goal.q);
      }
      if (was.mode === "build" && building && !lost && !was.fitted.includes(owner) && !instant) {
        const offset = state.model === "deus" ? xpSeparation[id] : undefined;
        o.position.fromArray(offset ?? separation[id] ?? [0, 0, 0]).multiplyScalar(0.22);
      }
      o.visible = goal.visible;
      o.traverse((child) => {
        if (child instanceof Mesh) {
          child.material = muted ? ghost : originals.get(child)!;
          child.castShadow = !muted;
        }
      });
      if (instant) {
        o.position.copy(goal.at);
        o.quaternion.copy(goal.q);
      }
      states.set(id, goal);
    }
    lead.visible =
      state.model === "manticore" &&
      !state.focus &&
      state.mode !== "exploded" &&
      (!building || state.fitted.length === 6);
    loose.visible = state.model === "manticore" && !state.focus && state.mode === "exploded";
    if (plug) plug.visible = lead.visible || loose.visible;
    if (
      !instant &&
      state.model === "deus" &&
      !was.focus &&
      !state.focus &&
      ((was.mode === "assembled" && state.mode === "collapsed") ||
        (was.mode === "collapsed" && state.mode === "assembled"))
    ) {
      packing ??= was.mode === "collapsed" ? 1 : 0;
    } else if (instant || state.focus || was.mode !== state.mode) packing = null;
    if (
      instant ||
      was.mode !== state.mode ||
      was.focus !== state.focus ||
      was.dimensioned !== state.dimensioned
    )
      home(instant);
    queue();
  }

  async function load(name: Model) {
    const version = ++pending;
    model = null;
    let loading: Object3D | undefined;
    try {
      const gltf = await loader.loadAsync("/detectors/" + name + ".glb");
      loading = gltf.scene;
      if (disposed || version !== pending) {
        release(gltf.scene);
        return;
      }
      for (const id of nodes) {
        if (!gltf.scene.getObjectByName(id)) throw Error("Missing assembly " + id);
      }
      if (root.children.length) {
        for (const [mesh, material] of originals) mesh.material = material;
        root.remove(lead, loose);
        release(root);
        root.clear();
        hardware = null;
      }
      originals.clear();
      remoteScreen = undefined;
      cableKeepers.clear();
      // glTF and the studio file use metres. Joint offsets are in mm.
      for (const id of nodes) gltf.scene.getObjectByName(id)?.scale.multiplyScalar(1000);
      plug = gltf.scene.getObjectByName("connector");
      plug?.scale.multiplyScalar(1000);
      gltf.scene.updateMatrixWorld(true);
      const parts = {} as Parts;
      for (const id of nodes) {
        const part = gltf.scene.getObjectByName(id);
        if (!part) throw Error("Missing assembly " + id);
        parts[id] = part;
        const points: Vector3[] = [];
        part.traverse((o) => {
          if (!(o instanceof Mesh)) return;
          o.userData.piece = partOwner(name, id);
          o.userData.part = id;
          o.receiveShadow = true;
          originals.set(o, o.material);
          for (const mat of [o.material].flat()) {
            finish(mat);
            if (mat.name === "Webbing lower keeper") cableKeepers.set(o, 0.88);
            if (mat.name === "Webbing mid keeper") cableKeepers.set(o, 0.245);
            if (name === "deus" && !remoteScreen && mat.name.endsWith("LCD") && mat.map) {
              // Reserve a private UV transform, leaving the key legends and
              // other atlas users untouched. gltfpack supplies the base U.
              const texture: Texture = mat.map.clone();
              remoteScreen = { texture, startup: texture.offset.x };
              mat.map = texture;
              mat.emissiveMap = texture;
              mat.needsUpdate = true;
            }
          }
          const positions = o.geometry.getAttribute("position");
          // Keep the six extreme vertices even when sampling a dense casting.
          const step = Math.max(1, Math.floor(positions.count / 132));
          const sample = v();
          const extremes: Vector3[] = [];
          for (let i = 0; i < positions.count; i++) {
            sample.fromBufferAttribute(positions, i).applyMatrix4(o.matrixWorld);
            if (i % step === 0) points.push(sample.clone());
            if (step === 1) continue;
            if (!i) for (let j = 0; j < 6; j++) extremes.push(sample.clone());
            for (let j = 0; j < 3; j++) {
              if (sample.getComponent(j) < extremes[j].getComponent(j)) extremes[j].copy(sample);
              if (sample.getComponent(j) > extremes[j + 3].getComponent(j)) extremes[j + 3].copy(sample);
            }
          }
          points.push(...extremes);
        });
        samples.set(id, points);
      }
      hardware = parts;
      model = name;
      root.add(gltf.scene, lead, loose);
      loading = undefined;
      update(current, true);
      events.ready();
    } catch (e) {
      if (loading) release(loading);
      if (!disposed && version === pending) {
        console.error("Detector viewer", e);
        fail();
      }
    }
  }

  const anchors: Partial<Record<NodeId, Point>> = {
    coil: [-50, 15, -126],
    lower: [200, 0, 9],
    mid: [613, 3, 11],
    grip: [973, 61, 18],
    pod: [938, 226, 31],
    cuff: [1258, 96, 57],
  };
  function positionMarks() {
    if (!hardware || marks.hidden) return;
    const dimension = marks.querySelector<HTMLElement>("[data-line]");
    if (current.dimensioned && dimension) {
      const dims = travel[current.model];
      const length = current.mode === "collapsed" ? dims.packed : dims.length;
      const left = current.mode === "collapsed" ? dims.packedStart : dims.start;
      const end = (x: number) => {
        const p = v(x, current.model === "deus" ? -240 : -190, 0)
          .applyMatrix4(root.matrixWorld)
          .project(camera);
        return new Vector2(((p.x + 1) * w) / 2, ((1 - p.y) * h) / 2);
      };
      const a = end(left),
        b = end(left + length);
      dimension.style.width = a.distanceTo(b) + "px";
      dimension.style.transform =
        "translate(" + a.x + "px," + a.y + "px) rotate(" + Math.atan2(b.y - a.y, b.x - a.x) + "rad)";
      dimension.style.opacity =
        root.quaternion.angleTo(desired) < 0.02 && Math.abs(viewWidth - desiredWidth) < 4 ? "1" : "0";
      return;
    }
    const rects: number[][] = [];
    const narrow = w < 665,
      build = current.mode === "build",
      inside = current.focus === "inside";
    const compact = current.mode === "collapsed";
    const xp = current.model === "deus";
    const items = marks.querySelectorAll<HTMLButtonElement>("[data-point]");
    let layerIndex = 0;
    for (const el of items) {
      const id = el.dataset.point as NodeId;
      const part = hardware[id];
      let anchor = v().fromArray(anchors[id] ?? [0, 0, 0]);
      if (inside) {
        const points: Partial<Record<NodeId, Point>> = {
          coil: [-128, -22, 78],
          rx: [-105, -27, 24],
          spacer: [-129, -31, 75],
          tx: [-118, -35, 88],
          skid: [-127, -41, 78],
        };
        anchor.fromArray(points[id]!);
        if (xp) anchor.x -= 16;
        anchor.applyQuaternion(fold.clone().invert());
      } else if (id === "cuff" && xp) anchor.set(1255, -85, 55);
      else if (id === "pod" && xp) anchor.set(917, 69, 31);
      else if (id === "grip" && xp) anchor.set(927, -80, 16);
      else if (id === "mid" && compact) anchor = xp ? v(746, 3, 11) : v(484, 4, 11);
      else if (id === "coil") anchor = v(xp ? -135 : -119, -25, 94).applyQuaternion(fold.clone().invert());
      anchor.multiplyScalar(0.001).applyMatrix4(part.matrixWorld).project(camera);
      const x = (w * (anchor.x + 1)) / 2,
        y = (h * (1 - anchor.y)) / 2;
      const layerNumber = layerIndex++;
      el.hidden = !part.visible || (!build && (x < 6 || y < 6 || x > w - 6 || y > h - 6));
      if (el.hidden) continue;
      if (build) {
        // Keep all remaining numbers selectable even end-on and at phone sizes.
        // A leader identifies the physical socket when the target needs moving.
        const margin = 23;
        const candidate = (a: number, b: number) => [
          MathUtils.clamp(a, margin, w - margin),
          MathUtils.clamp(b, margin, h - margin),
        ];
        let [u, t] = candidate(x, y);
        const overlaps = (a: number, b: number) => rects.some(([px, py]) => Math.hypot(px - a, py - b) < 46);
        if (overlaps(u, t)) {
          let best = Infinity,
            bestX = u,
            bestY = t;
          for (let r = 1; r <= 6 && best === Infinity; r++) {
            for (let j = 0; j < 16; j++) {
              const angle = (j * Math.PI) / 8;
              const [a, b] = candidate(u + 24 * r * Math.cos(angle), t + 24 * r * Math.sin(angle));
              const distance = Math.hypot(a - x, b - y);
              if (!overlaps(a, b) && distance < best) {
                best = distance;
                bestX = a;
                bestY = b;
              }
            }
          }
          u = bestX;
          t = bestY;
        }
        rects.push([u, t]);
        el.style.transform = "translate3d(" + u + "px," + t + "px,0)";
        el.querySelector("path")?.setAttribute("d", "M0 0 L" + (x - u) + " " + (y - t));
        continue;
      }
      el.style.transform = "translate3d(" + x + "px," + y + "px,0)";
      const text = el.querySelector<HTMLElement>("[data-caption]");
      const path = el.querySelector("path");
      if (!text || !path) continue;
      const width = text.offsetWidth;
      // Five vertical anchors can be closer than a fingertip on phones.
      // Alternate the callouts and link them back to the actual layers.
      if (inside && (h < 285 || (narrow && w < 360))) {
        const right = layerNumber % 2 === 1;
        const inset = Math.min(w * 0.43, Math.max(width + 31, w * 0.5 - Math.min(h * 0.44, w * 0.24)));
        const markerX = right ? w - inset : inset;
        const markerY = 20 + (h - 40) * (layerNumber / 4);
        const labelOffset = right ? 15 : -width - 15;
        el.style.transform = "translate3d(" + markerX + "px," + markerY + "px,0)";
        text.style.transform = "translate(" + labelOffset + "px,-15px)";
        text.style.visibility = "";
        path.style.visibility = "";
        path.setAttribute("d", "M0 0 L" + (x - markerX) + " " + (y - markerY));
        continue;
      }
      const small = narrow || h < 380;
      const left = inside || id === "pod" || (id === "mid" && !(compact && xp)) || id === "coil";
      const top = id === "pod" || id === "mid" || id === "coil";
      let dx = (left ? -1 : 1) * (small ? 31 : 65);
      let dy = (top ? -1 : 1) * (small ? 52 : Math.min(h * 0.18, 110));
      if (id === "coil" && !narrow) {
        dx = -65;
        dy = -Math.min(102, h * 0.2);
      }
      if (id === "cuff") {
        dx = small ? 27 : 46;
        dy = small ? 80 : compact ? 183 : Math.min(h * 0.34, Math.max(xp ? 160 : 136, w * 0.113));
        if (!narrow && current.mode === "exploded") {
          dx = -36;
          dy = -94;
        }
      }
      if (id === "mid") dx = small ? -24 : -58;
      if (id === "grip") {
        dx = small ? 31 : 62;
        dy = small ? 69 : 119;
      }
      if (id === "pod" && !small) {
        dx = -50;
        dy = -58;
      }
      if (narrow) {
        dy = top ? -34 : 34;
        if (id === "coil") {
          dx = -19;
          dy = -55;
        }
        if (id === "cuff") {
          dx = 31;
          dy = 90;
        }
        if (id === "pod") {
          dx = -32;
          dy = -51;
        }
        if (id === "grip") {
          dx = 34;
          dy = 66;
        }
      }
      if (id === "mid" && compact && xp) {
        dx = small ? 35 : 60;
        dy = small ? -52 : -78;
      }
      if (id === "coil" && narrow && !inside) dy = -83;
      if (inside) {
        dx = narrow ? -34 : -61;
        dy = 0;
      }
      let tx = x + dx + (left ? -width - 9 : 9);
      let ty = y + dy;
      if (!inside && (tx < 8 || tx + width > w - 8)) tx = x + dx - width / 2;
      const safeRight = !current.focus && w > 730 ? Math.min(w * 0.05, 84) + 60 : 10;
      tx = MathUtils.clamp(tx, 10, w - width - safeRight);
      ty = MathUtils.clamp(ty, 15, h - 15);
      let end = tx > x ? tx - 4 : tx + width < x ? tx + width + 4 : tx + width / 2;
      const centerLabel = end >= tx && end <= tx + width;
      const lineY = ty - y + (centerLabel ? (ty < y ? 15 : -15) : 0);
      if (centerLabel) end = MathUtils.clamp(x + dx, tx, tx + width);
      const overlap = rects.some(([a, b, c]) => a < tx + width + 5 && tx < b + 5 && Math.abs(ty - c) < 32);
      const hidden =
        overlap || Math.hypot(end - x, lineY) < (inside ? 12 : 24) || (!inside && userTurned && w < 680);
      text.style.visibility = hidden ? "hidden" : "";
      path.style.visibility = hidden ? "hidden" : "";
      if (!hidden) rects.push([tx, tx + width, ty]);
      text.style.transform = "translate(" + (tx - x) + "px," + (ty - y - 15) + "px)";
      const elbow = centerLabel
        ? end - x
        : Math.sign(end - x) * Math.min(Math.abs(end - x) * 0.69, Math.abs(lineY) * 0.68);
      path.setAttribute("d", "M0 0 L" + elbow + " " + lineY + " H" + (end - x));
    }
  }

  // Rotating the shaft changes its projected span. At 1x, protect all four
  // edges during the turn, including the animated cable and the loose end.
  // Deliberate close-ups still use the chosen zoom above this fitted size.
  const projected = v(),
    shifted = v();
  const partAngle = new Quaternion();
  function requiredWidth() {
    if (!hardware) return 0;
    let x = 0,
      y = 0;
    const include = (p: Vector3) => {
      x = Math.max(x, Math.abs(p.x));
      y = Math.max(y, Math.abs(p.y));
    };
    for (const id of nodes) {
      const part = hardware[id];
      if (!part.visible) continue;
      partAngle.multiplyQuaternions(root.quaternion, part.quaternion);
      shifted.copy(part.position).sub(center).applyQuaternion(root.quaternion);
      for (const sample of samples.get(id)!) {
        include(projected.copy(sample).applyQuaternion(partAngle).add(shifted));
      }
    }
    for (const cable of [lead, loose]) {
      if (!cable.visible) continue;
      const coords = cable.geometry.getAttribute("position");
      for (let i = 0; i < coords.count; i += 5) {
        include(
          projected
            .fromBufferAttribute(coords, i)
            .add(cable.position)
            .sub(center)
            .applyQuaternion(root.quaternion),
        );
      }
      if (cable === loose) {
        const tip = projected
          .set(216, 214, 0)
          .add(loose.position)
          .sub(center)
          .applyQuaternion(root.quaternion);
        include(tip);
      }
    }
    const pad = current.mode === "build" ? 25 : 12;
    return 2.04 * Math.max((x * w) / Math.max(1, w - 2 * pad), (y * w) / Math.max(1, h - 2 * pad));
  }

  function draw(now: number) {
    frame = 0;
    if (!hardware || !model || !shown || disposed || failed) return;
    const dt = MathUtils.clamp((now - timestamp) * 0.001, 0, 0.04);
    timestamp = now;
    const amount = motion.matches ? 1 : 1 - Math.exp(-dt * 9.8);
    let moving = false;
    if (spin) {
      desired.premultiply(axis(v(0, 1), dt * 0.42));
      userTurned = true;
      moving = true;
    }
    if (!pointerMap.size && Math.abs(inertiaX) + Math.abs(inertiaY) > 0.02 && !motion.matches) {
      desired.premultiply(viewAngle(-inertiaX * dt, inertiaY * dt, 0));
      inertiaX *= Math.exp(-dt * 6.8);
      inertiaY *= Math.exp(-dt * 6.8);
      moving = true;
    }
    // Lift the RC clear before pushing the middle tube through the top
    // guide. Reverse the order when extending, including on an interrupted move.
    if (packing !== null) {
      const goal = current.mode === "collapsed" ? 1 : 0;
      packing = motion.matches ? goal : MathUtils.clamp(packing + dt * (goal ? 1.52 : -1.52), 0, 1);
      const pull = MathUtils.smoothstep(packing, 0, 0.27);
      const slide = MathUtils.smoothstep(packing, 0.23, 1);
      for (const id of ["upper", "grip", "cuff"] as const) hardware[id].position.x = -720 * slide;
      hardware.mid.position.x = -360 * slide;
      hardware.pod.position.set(-720 * slide + 55 * pull, 104 * pull, 30 * pull);
      if (packing === goal) packing = null;
      else moving = true;
    }
    for (const id of nodes) {
      const object = hardware[id],
        goal = states.get(id)!;
      if (!object.visible || packing !== null) continue;
      object.position.lerp(goal.at, amount);
      object.quaternion.slerp(goal.q, amount);
      if (object.position.distanceToSquared(goal.at) > 0.001 || object.quaternion.angleTo(goal.q) > 0.0005)
        moving = true;
      else {
        object.position.copy(goal.at);
        object.quaternion.copy(goal.q);
      }
    }
    if (plug) {
      loose.position.copy(hardware.coil.position);
      if (loose.visible) plug.position.copy(loose.position).add(v(-677, 108, 0));
      else plug.position.copy(hardware.pod.position);
    }
    const ratio = MathUtils.clamp(-hardware.upper.position.x / travel.manticore.total, 0, 1);
    for (const [keeper, limit] of cableKeepers) keeper.visible = !lead.visible || ratio < limit;
    if (lead.visible && lastFold !== ratio) {
      lead.geometry.dispose();
      lead.geometry = cable(ratio);
      lastFold = ratio;
    }
    viewWidth = MathUtils.lerp(viewWidth, desiredWidth, amount);
    zoom = MathUtils.lerp(zoom, goalZoom, amount);
    center.lerp(target, amount);
    root.quaternion.slerp(desired, pointerMap.size ? 1 : amount);
    moving ||=
      Math.abs(zoom - goalZoom) > 0.001 ||
      Math.abs(viewWidth - desiredWidth) > 0.03 ||
      center.distanceToSquared(target) > 0.001 ||
      root.quaternion.angleTo(desired) > 0.0003;
    const needed = requiredWidth();
    safetyWidth = Math.max(needed, MathUtils.lerp(safetyWidth, needed, amount));
    moving ||= safetyWidth > Math.max(needed, viewWidth) + 0.1;
    const scale = Math.max(viewWidth, safetyWidth) / (w * zoom);
    const maxPan = Math.max(0, goalZoom - 1) * 0.5 + 0.15;
    pan.set(MathUtils.clamp(pan.x, -w * maxPan, w * maxPan), MathUtils.clamp(pan.y, -h * maxPan, h * maxPan));
    root.position.copy(center).applyQuaternion(root.quaternion).multiplyScalar(-1);
    root.position.x += pan.x * scale;
    root.position.y -= pan.y * scale;
    camera.left = (-w * scale) / 2;
    camera.right = -camera.left;
    camera.bottom = (-h * scale) / 2;
    camera.top = -camera.bottom;
    camera.updateProjectionMatrix();
    renderer.render(scene, camera);
    positionMarks();
    if (moving) queue();
  }

  function resize() {
    const rect = canvas.getBoundingClientRect();
    // A background browser pane can be briefly reduced to a 1px placeholder.
    // Keep the last useful drawing buffer and the corresponding hit targets.
    if (rect.height < 50 || rect.width < 50 || disposed || failed) return;
    shown =
      rect.bottom > 0 && rect.top < window.innerHeight && rect.right > 0 && rect.left < window.innerWidth;
    pan.x *= rect.width / w;
    pan.y *= rect.height / h;
    w = rect.width;
    h = rect.height;
    renderer.setPixelRatio(
      Math.min(Math.max(1.5, window.devicePixelRatio || 1), 2, Math.sqrt(3200000 / (w * h))),
    );
    renderer.setSize(w, h, false);
    home(true, true);
    // Resizing clears WebGL. Paint the new buffer and its matching HTML
    // targets together, even when animation frames have been suspended.
    if (hardware && shown) {
      cancelAnimationFrame(frame);
      draw(performance.now());
    }
  }
  const size = new ResizeObserver(resize);
  size.observe(canvas);
  document.addEventListener(
    "visibilitychange",
    () => {
      if (!document.hidden) resize();
    },
    { signal },
  );
  const visibility = new IntersectionObserver((entries) => {
    shown = entries[entries.length - 1].isIntersecting;
    if (shown) queue();
  });
  visibility.observe(canvas);
  function magnify(factor: number, x = w / 2, y = h / 2) {
    if (current.dimensioned) return;
    const before = goalZoom;
    goalZoom = MathUtils.clamp(goalZoom * factor, 0.48, 6);
    if (goalZoom <= 1) pan.set(0, 0);
    else {
      pan.x += (x - w / 2 - pan.x) * (1 - goalZoom / before);
      pan.y += (y - h / 2 - pan.y) * (1 - goalZoom / before);
    }
    queue();
  }
  function turn(dx: number, dy: number) {
    userTurned = true;
    desired.premultiply(viewAngle(-dx, dy, 0));
    queue();
  }
  function pick(e: PointerEvent) {
    if (
      !hardware ||
      (current.focus && current.focus !== "inside") ||
      current.mode === "build" ||
      canvas.closest("[data-clean=true]")
    )
      return;
    const rect = canvas.getBoundingClientRect();
    const mouse = new Vector2(((e.clientX - rect.x) * 2) / w - 1, 1 - ((e.clientY - rect.y) * 2) / h);
    raycaster.setFromCamera(mouse, camera);
    const [hit] = raycaster.intersectObjects(
      nodes.filter((id) => hardware![id].visible).map((id) => hardware![id]),
      true,
    );
    if (hit && current.focus === "inside") events.layer(hit.object.userData.part);
    else if (hit?.object.userData.piece) events.inspect(hit.object.userData.piece);
  }
  canvas.addEventListener(
    "pointerdown",
    (e) => {
      if (current.dimensioned || (e.button !== 0 && e.button !== 2)) return;
      stopSpin();
      inertiaX = inertiaY = 0;
      start = new Vector2(e.clientX, e.clientY);
      pointerMap.set(e.pointerId, start.clone());
      travelled = pointerMap.size > 1;
      dragTime = e.timeStamp;
      canvas.setPointerCapture(e.pointerId);
    },
    { signal },
  );
  canvas.addEventListener(
    "pointermove",
    (e) => {
      const from = pointerMap.get(e.pointerId);
      if (!from) return;
      const point = new Vector2(e.clientX, e.clientY);
      const delta = point.clone().sub(from);
      if (point.distanceTo(start) > 4) travelled = true;
      if (pointerMap.size === 2) {
        const other = [...pointerMap.values()].find((p) => p !== from)!;
        const old = from.distanceTo(other);
        if (old > 3) {
          const rect = canvas.getBoundingClientRect();
          magnify(
            point.distanceTo(other) / old,
            (from.x + other.x) / 2 - rect.x,
            (from.y + other.y) / 2 - rect.y,
          );
        }
        pan.addScaledVector(delta, 0.5);
        queue();
      } else if (e.buttons === 2 || e.shiftKey) {
        pan.add(delta);
        queue();
      } else if (travelled) {
        const speed = 4.2 / Math.min(Math.max(340, w), 740);
        turn(delta.x * speed, delta.y * speed);
        const dt = Math.max(12, e.timeStamp - dragTime) / 1000;
        inertiaX = MathUtils.clamp((delta.x * speed) / dt, -3, 3);
        inertiaY = MathUtils.clamp((delta.y * speed) / dt, -3, 3);
      }
      dragTime = e.timeStamp;
      from.copy(point);
    },
    { signal },
  );
  canvas.addEventListener(
    "pointerup",
    (e) => {
      if (!pointerMap.delete(e.pointerId)) return;
      if (e.timeStamp - dragTime > 60) inertiaX = inertiaY = 0;
      if (!travelled && e.button === 0 && !e.shiftKey) pick(e);
      queue();
    },
    { signal },
  );
  const cancelDrag = (e: PointerEvent) => {
    if (pointerMap.delete(e.pointerId)) inertiaX = inertiaY = 0;
  };
  canvas.addEventListener("lostpointercapture", cancelDrag, { signal });
  canvas.addEventListener("pointercancel", cancelDrag, { signal });
  canvas.addEventListener("contextmenu", (e) => e.preventDefault(), { signal });
  canvas.addEventListener(
    "wheel",
    (e) => {
      if (current.dimensioned || (!e.ctrlKey && !canvas.closest("[data-full=true]"))) return;
      e.preventDefault();
      magnify(Math.exp(-MathUtils.clamp(e.deltaY, -120, 120) * 0.002), e.offsetX, e.offsetY);
    },
    { passive: false, signal },
  );
  canvas.addEventListener(
    "keydown",
    (e) => {
      if (current.dimensioned || e.ctrlKey || e.metaKey || e.altKey) return;
      if (!["ArrowUp", "ArrowLeft", "ArrowRight", "ArrowDown", "=", "+", "-", "Home", "0"].includes(e.key))
        return;
      e.preventDefault();
      stopSpin();
      if (e.key === "Home" || e.key === "0") home();
      else if (e.key === "-" || e.key === "=" || e.key === "+") magnify(e.key === "-" ? 0.8 : 1.25);
      else
        turn(
          e.key === "ArrowLeft" ? -0.22 : e.key === "ArrowRight" ? 0.22 : 0,
          e.key === "ArrowUp" ? -0.22 : e.key === "ArrowDown" ? 0.22 : 0,
        );
    },
    { signal },
  );
  canvas.addEventListener("webglcontextlost", fail, { signal });
  resize();
  load(initial.model);

  return {
    update,
    home: () => {
      stopSpin();
      home();
    },
    magnify,
    spin: (on: boolean) => {
      if (on && !spin) {
        inertiaX = inertiaY = 0;
        pan.set(0, 0);
        // Start a turntable shot with both ends in frame after a close-up.
        if (goalZoom > 1) goalZoom = zoom = 1;
      }
      spin = on;
      queue();
    },
    redraw: queue,
    wasDragged: () => travelled,
    save: () => {
      if (!hardware || !model || failed) return;
      // Fit the complete visible assembly in an independent camera. A crop
      // made for inspection must not cut off the coil or cuff in a PNG.
      root.updateMatrixWorld(true);
      const bounds = new Box3();
      root.traverseVisible((obj) => {
        if (!(obj instanceof Mesh)) return;
        const vertices = obj.geometry.getAttribute("position");
        for (let i = 0; i < vertices.count; i++) {
          bounds.expandByPoint(projected.fromBufferAttribute(vertices, i).applyMatrix4(obj.matrixWorld));
        }
      });
      if (bounds.isEmpty()) return;
      const rect = canvas.closest("section")?.getBoundingClientRect();
      const aspect = rect && rect.height ? rect.width / rect.height : w / h;
      const extents = bounds.getSize(v()),
        middle = bounds.getCenter(v());
      const width = Math.max(extents.x, extents.y * aspect) * 1.1;
      const shot = camera.clone();
      shot.left = middle.x - width / 2;
      shot.right = middle.x + width / 2;
      shot.top = middle.y + width / (2 * aspect);
      shot.bottom = middle.y - width / (2 * aspect);
      shot.updateProjectionMatrix();
      const pixelRatio = renderer.getPixelRatio();
      const filename = current.model + "-" + (current.focus ?? current.mode) + ".png";
      const longEdge = Math.min(3200, Math.max(2400, canvas.width, canvas.height));
      try {
        renderer.setPixelRatio(1);
        renderer.setSize(
          Math.round(longEdge * Math.min(1, aspect)),
          Math.round(longEdge * Math.min(1, 1 / aspect)),
          false,
        );
        renderer.render(scene, shot);
        canvas.toBlob((blob) => {
          if (!blob || disposed) return;
          const link = document.createElement("a");
          link.download = filename;
          link.href = URL.createObjectURL(blob);
          link.click();
          window.setTimeout(() => URL.revokeObjectURL(link.href), 5000);
        }, "image/png");
      } finally {
        renderer.setSize(w, h, false);
        renderer.setPixelRatio(pixelRatio);
        queue();
      }
    },
    destroy: () => {
      disposed = true;
      abort.abort();
      cancelAnimationFrame(frame);
      size.disconnect();
      visibility.disconnect();
      for (const [mesh, material] of originals) mesh.material = material;
      root.remove(lead, loose);
      release(root);
      lead.geometry.dispose();
      loose.geometry.dispose();
      cableMat.dispose();
      ghost.dispose();
      room.dispose();
      key.shadow.dispose();
      renderer.dispose();
    },
  };
}

export type Viewer = ReturnType<typeof createViewer>;
