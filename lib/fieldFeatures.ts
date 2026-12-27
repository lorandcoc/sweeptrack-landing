// These fragment URLs are shared by all translated homepages and the release notes.
export const fieldFeatures = {
  "continue-session": {
    page: "/coverage",
    duration: "0:28",
  },
  "return-here": {
    page: "/coverage",
    duration: "0:24",
  },
  "field-history": {
    page: "/permissions",
    duration: "0:31",
  },
  "unsorted-review": {
    page: "/finds-intelligence",
    duration: "0:32",
  },
} as const;

export type FieldFeature = keyof typeof fieldFeatures;
export const fieldIds = Object.keys(fieldFeatures) as FieldFeature[];
