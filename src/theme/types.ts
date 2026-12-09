export type DsTheme = "light" | "dark" | "semi-dark";
export type DsNavLayout = "vertical" | "horizontal";

export type { DsAccent, DsAccentId } from "./accents";
export { DS_ACCENTS, getAccent, applyAccentToDocument } from "./accents";

export type { DsBrand } from "./brands";
export {
  DS_BRANDS,
  DS_BRAND_IDS,
  applyBrandToDocument,
  isDsBrand,
} from "./brands";

export const DS_THEMES: { id: DsTheme; label: string }[] = [
  { id: "light", label: "Light" },
  { id: "dark", label: "Dark" },
  { id: "semi-dark", label: "Semi dark" },
];

export const DS_NAV_LAYOUTS: { id: DsNavLayout; label: string }[] = [
  { id: "vertical", label: "Vertical" },
  { id: "horizontal", label: "Horizontal" },
];
