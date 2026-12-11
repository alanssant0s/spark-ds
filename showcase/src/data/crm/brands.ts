import type { BrandKey } from "./types";

export type BrandInfo = {
  label: string;
  /** Arquivo do logotipo em `public/images/logos/<logo>.svg`. Sem ele, a tela mostra a inicial. */
  logo?: string;
};

/** Marcas dos logotipos do Paces (SVGs do tema em `public/images/logos`). */
export const BRANDS: Record<BrandKey, BrandInfo> = {
  google: { label: "Google", logo: "google" },
  microsoft: { label: "Microsoft", logo: "microsoft" },
  amazon: { label: "Amazon", logo: "amazon" },
  airbnb: { label: "Airbnb", logo: "airbnb" },
  dropbox: { label: "Dropbox", logo: "dropbox" },
  openai: { label: "OpenAI", logo: "openai" },
  apple: { label: "Apple", logo: "apple" },
  shell: { label: "Shell", logo: "shell" },
  figma: { label: "Figma", logo: "figma" },
  starbucks: { label: "Starbucks", logo: "starbucks" },
  slack: { label: "Slack", logo: "slack" },
  asana: { label: "Asana", logo: "asana" },
  meta: { label: "Meta", logo: "meta" },
  spotify: { label: "Spotify", logo: "spotify" },
  hm: { label: "H&M" },
};
