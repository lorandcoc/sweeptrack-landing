export const models = {
  manticore: {
    name: "Minelab MANTICORE",
    coil: "M11 · 11″ DD",
    system: "Multi-IQ+",
    manual:
      "https://usa.minelab.com/media/minelab/global-website/product-manuals/3228-0200/user-guides/4901-0428-2_Inst_Manual_Manticore_EN.pdf",
    drawing: 9,
    sizes: 80,
  },
  deus: {
    name: "XP DEUS II",
    coil: "FMF 28 · 28 cm DD",
    system: "RC",
    manual: "https://www.xpmetaldetectors.com/uploads/files/document/gb-rc-deusii.pdf",
    drawing: 7,
    sizes: 43,
  },
};
export type Model = keyof typeof models;
export const modes = ["assembled", "collapsed", "exploded", "build"] as const;
export type Mode = (typeof modes)[number];
export const pieces = ["coil", "lower", "mid", "grip", "pod", "cuff"] as const;
export type Piece = (typeof pieces)[number];
export const nodes = [
  "skid",
  "coil",
  "bolt",
  "lower",
  "mid",
  "upper",
  "grip",
  "pod",
  "cuff",
  "tx",
  "spacer",
  "rx",
] as const;
export type NodeId = (typeof nodes)[number];
export type Focus = Piece | "inside";
export type Layer = (typeof layers)[number][0];
export type View = {
  model: Model;
  mode: Mode;
  focus: Focus | null;
  fitted: Piece[];
  layer?: Layer;
  dimensioned?: boolean;
};
export const pieceOf: Record<NodeId, Piece> = {
  skid: "coil",
  coil: "coil",
  bolt: "lower",
  lower: "lower",
  mid: "mid",
  upper: "mid",
  grip: "grip",
  pod: "pod",
  cuff: "cuff",
  tx: "coil",
  rx: "coil",
  spacer: "coil",
};
export const partOwner = (model: Model, id: NodeId): Piece =>
  model === "deus" && id === "upper" ? "cuff" : pieceOf[id];
export const travel = {
  manticore: { partial: 408, total: 754, tip: 23.74, start: -118, length: 1440, packedStart: -62, packed: 630 },
  deus: { partial: 360, total: 720, tip: 0, start: -11, length: 1300, packedStart: -11, packed: 580 },
} as const;
export const order: Focus[] = ["coil", "inside", "lower", "mid", "grip", "pod", "cuff"];

export function partInfo(model: Model) {
  const xp = model === "deus";
  return {
    coil: {
      name: "Search coil",
      spec: xp ? "FMF 28 · 28 cm Double-D" : "M11 · 11 in Double-D",
      text: xp
        ? "The round head houses the windings, a battery and electronics. It processes the response close to the source, then sends data by radio to a paired remote or headset."
        : "Inside the M11, two overlapping windings transmit a changing magnetic field and pick up the response. A cable wraps around the shaft and connects the coil to the control unit. The thin cover underneath takes the scrapes.",
      hint: "Find the end that glides just above the ground.",
    },
    inside: {
      name: "Inside the coil",
      spec: "Double-D · Illustrative section",
      text: "Two D-shaped windings overlap along the middle. One creates a changing field. The other senses a target’s response. Tap a layer to explore it.",
      hint: "Concept drawing only. The winding routes, turn counts and spacing are illustrative.",
    },
    lower: {
      name: "Lower stem",
      spec: xp ? "Pivot · Washer and spacer" : "Yoke · Two friction washers",
      text: xp
        ? "A rubber washer sits inside the lower stem. The stem fits between two lugs on the coil. A screw, spacer and nut secure the pivot, which lets the coil stay parallel to the ground."
        : "The yoke grips a pair of friction washers at the coil bracket. A transverse bolt holds the angle. A little slack at the bottom of the cable lets the head tilt over uneven ground.",
      hint: "The narrow end with a pivot fits against the search head.",
    },
    mid: {
      name: xp ? "S-telescopic stem" : "Carbon shaft",
      spec: xp ? "58–130 cm · Stem only" : "63–144 cm · Detector length",
      text: xp
        ? "The search coil sits on the slim lower stem. The middle tube slides through the guide at the top of the grip. In the packed view the remote is unclipped so the tube can slide past the mount."
        : "Two camlocks secure the nested carbon-fibre sections. Set the length so the coil stays level with your arm relaxed. The cable wraps around the shaft and meets a locking connector behind the display.",
      hint: "Look for the sliding section between the grip and the narrow stem.",
    },
    grip: {
      name: "Handgrip",
      spec: xp ? "Angled grip · Clip mount" : "Li-ion · 3.7 V · 6,800 mAh",
      text: xp
        ? "The grip drops from the sliding tube to a separate armrest rail. The rubber grip has five smooth recesses. The remote slides onto a clip at the top and can also travel on your belt."
        : "The grip houses the rechargeable battery and vibration motor. Vibration gives you a tactile cue when the detector registers a target, useful when you can’t hear a tone clearly.",
      hint: "Your hand wraps around this part under the display.",
    },
    pod: {
      name: xp ? "Remote control" : "Control pod",
      spec: xp ? "Removable RC · FMF" : "3.5 in colour LCD · Multi-IQ+",
      text: xp
        ? "The remote sets the program, reactivity and tones. This example shows target index 46 in program 4. F and NF are the ferrous and non-ferrous response bars. Their strength changes as the coil moves."
        : "This example shows ID 88. Conductivity rises from left to right on the 2D map. Vertical position describes the ferrous response. A compact trace near the centre line suggests a non-ferrous target. An ID alone can’t tell you what you’ve found.",
      hint: "The controls need to face the operator above the hand.",
    },
    cuff: {
      name: "Armrest",
      spec: xp ? "Open cuff · Rear support" : "SCORPION · Adjustable cuff",
      text: xp
        ? "The curved arm cup sits on a short rail below the handle. The standard S-Telescopic stem has three screw positions for adjusting the cup. Two flared feet support it on the ground."
        : "The cuff slides on a toothed rail. Lock it just below your elbow and adjust the strap to keep the detector steady. The feet beneath the shaft support it when you set it down.",
      hint: "Find the support farthest from the coil, beside your elbow.",
    },
  };
}

export const layers = [
  ["coil", "Housing"],
  ["rx", "Receive"],
  ["spacer", "Spacer"],
  ["tx", "Transmit"],
  ["skid", "Skid plate"],
] as const;

export function layerInfo(model: Model) {
  return {
    coil:
      model === "deus"
        ? "The upper shell carries the pivot lugs, charging contacts and indicator. The DEUS II coil also contains electronics and its own rechargeable cell, omitted here so you can see the windings."
        : "This upper moulding carries the pivot and the flexible strain relief where the cable exits. The windings are sealed inside, so a knock against a stone needn’t disturb their alignment.",
    rx: "A changing field induces a voltage in this winding. Its position helps cancel direct pickup from the transmitter. A nearby metal object disturbs that balance and leaves a measurable signal.",
    spacer:
      "This diagram separates the transmit and receive paths. A real coil must hold the windings in alignment as you swing. The spacer shown here illustrates that job. Its design and placement are unverified.",
    tx: "Alternating current through these turns of wire produces a changing magnetic field. In a conductor such as a buried coin, that field drives small circulating currents.",
    skid: "The replaceable cover takes the wear as you sweep across sand or stubble. Material caught between the cover and housing can move as you swing, causing false signals.",
  };
}
