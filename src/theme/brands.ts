export type DsBrand =
  | "spark"
  | "apple"
  | "loom"
  | "basecamp"
  | "snowflake"
  | "databricks"
  | "circleci"
  | "algolia"
  | "paypal"
  | "sap"
  | "cursor"
  | "linear"
  | "notion";

export const DS_BRANDS: { id: DsBrand; label: string; blurb: string }[] = [
  {
    id: "spark",
    label: "Spark",
    blurb: "Nunito · Blue #236dc9 · sidebar escura",
  },
  {
    id: "apple",
    label: "Apple",
    blurb: "SF Pro · Action Blue · chrome discreto",
  },
  {
    id: "loom",
    label: "Loom",
    blurb: "Jakarta · Cobalt · raios pillowy",
  },
  {
    id: "basecamp",
    label: "Basecamp",
    blurb: "Source Sans · Soft blue · papel pastel",
  },
  {
    id: "snowflake",
    label: "Snowflake",
    blurb: "Archivo + Lato · Sky blue · cool grey",
  },
  {
    id: "databricks",
    label: "Databricks",
    blurb: "DM Sans · Coral · navy-teal",
  },
  {
    id: "circleci",
    label: "CircleCI",
    blurb: "Inter · Green · cool-grey bands",
  },
  {
    id: "algolia",
    label: "Algolia",
    blurb: "Sora · Electric blue · midnight",
  },
  {
    id: "paypal",
    label: "PayPal",
    blurb: "Inter 900 · Ink · sky moments",
  },
  {
    id: "sap",
    label: "SAP",
    blurb: "Plex · Flat blue · chrome bands",
  },
  {
    id: "cursor",
    label: "Cursor",
    blurb: "Outfit 400 · Orange · cream editorial",
  },
  {
    id: "linear",
    label: "Linear",
    blurb: "Inter 600 · Lavender · preciso",
  },
  {
    id: "notion",
    label: "Notion",
    blurb: "Inter 700 · Blue · paper + pills",
  },
];

export const DS_BRAND_IDS = DS_BRANDS.map((item) => item.id);

export function isDsBrand(value: string | null | undefined): value is DsBrand {
  return Boolean(value && DS_BRAND_IDS.includes(value as DsBrand));
}

export function applyBrandToDocument(brand: DsBrand) {
  document.documentElement.dataset.dsBrand = brand;
}
