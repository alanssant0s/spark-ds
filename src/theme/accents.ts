import type { DsBrand } from "./brands";

export type DsAccentId =
  | "blue"
  | "azure"
  | "indigo"
  | "teal"
  | "green"
  | "orange"
  | "pink"
  | "purple";

export type DsAccent = {
  id: DsAccentId;
  label: string;
  primary: string;
  focus: string;
  onDark: string;
  onPrimary: string;
};

/** Brand-default remaps when accent id is still `blue`. */
const BRAND_PRIMARY: Partial<Record<DsBrand, DsAccent>> = {
  spark: {
    id: "blue",
    label: "Blue",
    primary: "#236dc9",
    focus: "#1e5dab",
    onDark: "#6ea8ef",
    onPrimary: "#ffffff",
  },
  loom: {
    id: "blue",
    label: "Cobalt",
    primary: "#1868db",
    focus: "#4d8ced",
    onDark: "#4d8ced",
    onPrimary: "#ffffff",
  },
  basecamp: {
    id: "blue",
    label: "Soft Blue",
    primary: "#2377d2",
    focus: "#1a66b8",
    onDark: "#5ba3f0",
    onPrimary: "#ffffff",
  },
  snowflake: {
    id: "blue",
    label: "Sky",
    primary: "#249edc",
    focus: "#1a8bc4",
    onDark: "#5bc0f0",
    onPrimary: "#ffffff",
  },
  databricks: {
    id: "blue",
    label: "Coral",
    primary: "#eb1600",
    focus: "#ff3621",
    onDark: "#ff5f46",
    onPrimary: "#ffffff",
  },
  circleci: {
    id: "blue",
    label: "CI Green",
    primary: "#00db75",
    focus: "#00f583",
    onDark: "#00f583",
    onPrimary: "#005700",
  },
  algolia: {
    id: "blue",
    label: "Electric",
    primary: "#1e59ff",
    focus: "#457aff",
    onDark: "#76a0ff",
    onPrimary: "#ffffff",
  },
  paypal: {
    id: "blue",
    label: "Ink",
    primary: "#000000",
    focus: "#001c64",
    onDark: "#60cdff",
    onPrimary: "#ffffff",
  },
  sap: {
    id: "blue",
    label: "SAP Blue",
    primary: "#0057d2",
    focus: "#0040b0",
    onDark: "#6bc0ff",
    onPrimary: "#ffffff",
  },
  cursor: {
    id: "blue",
    label: "Cursor Orange",
    primary: "#f54e00",
    focus: "#d04200",
    onDark: "#ff7a3d",
    onPrimary: "#ffffff",
  },
  linear: {
    id: "blue",
    label: "Lavender",
    primary: "#5e6ad2",
    focus: "#828fff",
    onDark: "#828fff",
    onPrimary: "#ffffff",
  },
  notion: {
    id: "blue",
    label: "Notion Blue",
    primary: "#0075de",
    focus: "#005bab",
    onDark: "#62aef0",
    onPrimary: "#ffffff",
  },
};

export const DS_ACCENTS: DsAccent[] = [
  {
    id: "blue",
    label: "Apple Blue",
    primary: "#0066cc",
    focus: "#0071e3",
    onDark: "#2997ff",
    onPrimary: "#ffffff",
  },
  {
    id: "azure",
    label: "Azure",
    primary: "#0a84ff",
    focus: "#409cff",
    onDark: "#64d2ff",
    onPrimary: "#ffffff",
  },
  {
    id: "indigo",
    label: "Indigo",
    primary: "#5856d6",
    focus: "#6c6ae8",
    onDark: "#7d7aff",
    onPrimary: "#ffffff",
  },
  {
    id: "teal",
    label: "Teal",
    primary: "#0a7f8c",
    focus: "#0d97a6",
    onDark: "#5ac8d8",
    onPrimary: "#ffffff",
  },
  {
    id: "green",
    label: "Green",
    primary: "#248a3d",
    focus: "#28c840",
    onDark: "#32d74b",
    onPrimary: "#ffffff",
  },
  {
    id: "orange",
    label: "Orange",
    primary: "#c93400",
    focus: "#ff9500",
    onDark: "#ff9f0a",
    onPrimary: "#ffffff",
  },
  {
    id: "pink",
    label: "Pink",
    primary: "#d30f45",
    focus: "#ff2d55",
    onDark: "#ff375f",
    onPrimary: "#ffffff",
  },
  {
    id: "purple",
    label: "Purple",
    primary: "#8944ab",
    focus: "#af52de",
    onDark: "#bf5af2",
    onPrimary: "#ffffff",
  },
];

export function getAccent(id: DsAccentId, brand: DsBrand = "spark"): DsAccent {
  if (id === "blue" && BRAND_PRIMARY[brand]) return BRAND_PRIMARY[brand]!;
  return DS_ACCENTS.find((accent) => accent.id === id) ?? DS_ACCENTS[0];
}

/** Variáveis CSS do accent para um tema (escuro usa a variante brilhante). */
export function getAccentCssVars(
  accent: DsAccent,
  theme: "light" | "dark" | "semi-dark",
): Record<string, string> {
  const useBright = theme === "dark";
  return {
    "--color-ds-primary": useBright ? accent.onDark : accent.primary,
    "--color-ds-primary-focus": accent.focus,
    "--color-ds-primary-on-dark": accent.onDark,
    "--color-ds-on-primary":
      useBright && accent.onPrimary.toLowerCase() === "#ffffff" ? "#000000" : accent.onPrimary,
  };
}

export function applyAccentToDocument(
  accent: DsAccent,
  theme: "light" | "dark" | "semi-dark",
) {
  const root = document.documentElement;
  for (const [name, value] of Object.entries(getAccentCssVars(accent, theme))) {
    root.style.setProperty(name, value);
  }
  root.dataset.dsAccent = accent.id;
}
