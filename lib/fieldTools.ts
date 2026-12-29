export const toolsPath = "/tools";
export const toolsTitle = "Free metal detecting tools";
export const placePath = "/blog/metal-detecting-laws-in-the-us";
export const placeTitle = "Metal detecting by US state";
export const tools = [
  {
    key: "permission", slug: "metal-detecting-permission-letter",
    title: "Metal detecting permission letter generator",
    text: "Write a request for a landowner. Include the area, dates and how you’ll handle finds, then copy or print your letter.",
    guide: "metal-detecting-permission-letter-template", read: "How to ask for permission",
  },
  {
    key: "checklist", slug: "metal-detecting-checklist",
    title: "Metal detecting checklist",
    text: "Choose a field, park or beach. Tick off permissions, kit and end-of-session checks, then save the list for offline use.",
    guide: "do-i-need-a-pinpointer", read: "Do I need a pinpointer?",
  },
  {
    key: "settings", slug: "metal-detector-settings",
    title: "Metal detector settings library",
    text: "Compare search modes on Minelab, Nokta and Garrett detectors. Build a settings card for your coil and soil.",
    guide: "metal-detector-settings-ground-balance", read: "How to adjust ground balance",
  },
  {
    key: "targets", slug: "target-id-chart",
    title: "Metal detector target ID chart",
    text: "Make a personal target ID reference. Record readings at two angles for known objects and export a printable chart or CSV.",
    guide: "metal-detector-target-id-numbers", read: "What target ID numbers mean",
  },
  {
    key: "log", slug: "metal-detecting-logbook",
    title: "Metal detecting finds logbook",
    text: "Connect each find to a bag and photo. Keep depth, signal and field observations together in a printable session log or CSV.",
    guide: "metal-detecting-finds-log", read: "How to document a find",
  },
  {
    key: "compare", slug: "compare-detecting-sessions",
    title: "Compare two metal detecting sessions",
    text: "Run a field test on your next visit. Compare signals checked per hour and find out which pass produced more of the targets you chose.",
    guide: "how-to-grid-a-field-metal-detecting", read: "How to grid a field",
  },
] as const;

export type FieldTool = (typeof tools)[number];
export type ToolKey = FieldTool["key"];
export const toolPath = (key: ToolKey) => toolsPath + "/" + tools.find(t => t.key === key)!.slug;
export const toolAlternates = (key?: ToolKey) => {
  const en = "https://sweeptrack.pro/tools" + (key ? "/" + english[key] : "");
  const ro = "https://ro.sweeptrack.pro/instrumente" + (key ? "/" + romanian[key] : "");
  return { en, ro, "x-default": en };
};
const local = Object.fromEntries(tools.map(t => [t.key, t.slug])) as Record<ToolKey, string>;
const english = local;
const romanian: Record<ToolKey, string> = {
  permission: "cerere-acord-proprietar",
  checklist: "lista-echipament-detector-metale",
  settings: "setari-detectoare-metale",
  targets: "tabel-vdi-detector-metale",
  log: "jurnal-detectie-metale",
  compare: "compara-sesiuni-detectie",
};
