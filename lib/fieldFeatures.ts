// These fragment URLs are shared by all translated homepages and the release notes.
export const fieldFeatures = {
  "continue-session": {
    name: "Continue Session",
    page: "/coverage",
    duration: "0:28",
    alt: "The current GPS path in green between blue and orange dashed lines from two earlier visits",
  },
  "return-here": {
    name: "Return Here",
    page: "/coverage",
    duration: "0:24",
    alt: "The photo and map pin of an 1853 Seated Liberty dime with the Return here button below",
  },
  "field-history": {
    name: "Field History",
    page: "/permissions",
    duration: "0:31",
    alt: "Visits here showing the September, October and November sessions at West Field",
  },
  "unsorted-review": {
    name: "Unsorted Review",
    page: "/finds-intelligence",
    duration: "0:32",
    alt: "The second of three finds with a photo of a button, its map pin, six categories and Skip",
  },
} as const;

export type FieldFeature = keyof typeof fieldFeatures;
export const fieldIds = Object.keys(fieldFeatures) as FieldFeature[];
