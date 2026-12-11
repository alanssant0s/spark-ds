export type MapTheme = "road" | "satellite" | "dark";

export type MapPalette = {
  land: string;
  block: string;
  park: string;
  water: string;
  avenue: string;
  avenueCasing: string;
};

const mix = (token: string, percent: number, base: string) =>
  `color-mix(in srgb, var(--color-ds-${token}) ${percent}%, var(--color-ds-${base}))`;

/** Paletas das cenas de cidade, derivadas apenas de tokens do DS. */
export const MAP_PALETTES: Record<MapTheme, MapPalette> = {
  road: {
    land: "var(--color-ds-canvas)",
    block: "var(--color-ds-surface-pearl)",
    park: mix("success", 28, "canvas"),
    water: mix("info", 32, "canvas"),
    avenue: "var(--color-ds-canvas)",
    avenueCasing: "var(--color-ds-hairline)",
  },
  satellite: {
    land: mix("success", 24, "surface-black"),
    block: mix("ink-muted-48", 55, "surface-black"),
    park: mix("success", 55, "surface-black"),
    water: mix("info", 50, "surface-black"),
    avenue: mix("canvas", 25, "surface-black"),
    avenueCasing: "transparent",
  },
  dark: {
    land: "var(--color-ds-surface-black)",
    block: mix("canvas", 9, "surface-black"),
    park: mix("success", 22, "surface-black"),
    water: mix("info", 30, "surface-black"),
    avenue: mix("canvas", 18, "surface-black"),
    avenueCasing: "transparent",
  },
};
