import {
  DS_ACCENTS,
  DS_NAV_LAYOUTS,
  DS_THEMES,
  type AppShellVariant,
  type DsAccentId,
  type DsNavLayout,
  type DsTheme,
} from "@ds";

/** Opções de layout do `AppShell` que o customizer controla (todas obrigatórias aqui). */
type CustomizableVariant = Required<
  Pick<
    AppShellVariant,
    "sidebarColor" | "topbarColor" | "sidebarSize" | "width" | "position"
  >
>;

/** `end` = breadcrumb à direita do título (padrão); `above` = linha própria acima do título. */
export type BreadcrumbPlacement = "end" | "above";

/** Tudo que o usuário pode ajustar no customizer. Fonte e marca ficam de fora de propósito. */
export type AppearancePrefs = {
  theme: DsTheme;
  navLayout: DsNavLayout;
  accent: DsAccentId;
  breadcrumb: BreadcrumbPlacement;
} & CustomizableVariant;

export type AppearanceKey = keyof AppearancePrefs;

/** Marca fixa do showcase (a troca de marca muda fontes e foge do escopo do customizer). */
export const SHOWCASE_BRAND = "paces" as const;

/** Valores padrão: espelham o que o `AppShell` renderiza quando nenhuma opção é passada. */
export const APPEARANCE_DEFAULTS: AppearancePrefs = {
  theme: "light",
  navLayout: "vertical",
  accent: "blue",
  breadcrumb: "end",
  sidebarColor: "dark",
  topbarColor: "light",
  sidebarSize: "default",
  width: "fluid",
  position: "fixed",
};

export type OptionDef<T extends string> = { id: T; label: string };

export const SIDEBAR_COLORS: OptionDef<AppearancePrefs["sidebarColor"]>[] = [
  { id: "dark", label: "Dark" },
  { id: "light", label: "Light" },
  { id: "gray", label: "Gray" },
  { id: "gradient", label: "Gradient" },
  { id: "image", label: "Image" },
];

export const TOPBAR_COLORS: OptionDef<AppearancePrefs["topbarColor"]>[] = [
  { id: "light", label: "Light" },
  { id: "gray", label: "Gray" },
  { id: "dark", label: "Dark" },
  { id: "gradient", label: "Gradient" },
];

export const SIDEBAR_SIZES: OptionDef<AppearancePrefs["sidebarSize"]>[] = [
  { id: "default", label: "Default" },
  { id: "compact", label: "Compact" },
  { id: "on-hover", label: "On hover" },
  { id: "offcanvas", label: "Offcanvas" },
];

export const LAYOUT_WIDTHS: OptionDef<AppearancePrefs["width"]>[] = [
  { id: "fluid", label: "Fluid" },
  { id: "boxed", label: "Boxed" },
];

export const LAYOUT_POSITIONS: OptionDef<AppearancePrefs["position"]>[] = [
  { id: "fixed", label: "Fixed" },
  { id: "scrollable", label: "Scrollable" },
];

export const BREADCRUMB_PLACEMENTS: OptionDef<BreadcrumbPlacement>[] = [
  { id: "end", label: "Right" },
  { id: "above", label: "Above title" },
];

export const THEME_OPTIONS: OptionDef<DsTheme>[] = DS_THEMES;

export const NAV_LAYOUT_OPTIONS: OptionDef<DsNavLayout>[] = DS_NAV_LAYOUTS;

/** Valores aceitos por chave; usado para validar o que vem do `localStorage`. */
export const VALID_VALUES: {
  [K in AppearanceKey]: readonly AppearancePrefs[K][];
} = {
  theme: THEME_OPTIONS.map((option) => option.id),
  navLayout: NAV_LAYOUT_OPTIONS.map((option) => option.id),
  accent: DS_ACCENTS.map((accent) => accent.id),
  breadcrumb: BREADCRUMB_PLACEMENTS.map((option) => option.id),
  sidebarColor: SIDEBAR_COLORS.map((option) => option.id),
  topbarColor: TOPBAR_COLORS.map((option) => option.id),
  sidebarSize: SIDEBAR_SIZES.map((option) => option.id),
  width: LAYOUT_WIDTHS.map((option) => option.id),
  position: LAYOUT_POSITIONS.map((option) => option.id),
};

export const APPEARANCE_KEYS = Object.keys(VALID_VALUES) as AppearanceKey[];
