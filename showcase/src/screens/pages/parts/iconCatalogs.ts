import type { IconifyJSON } from "@iconify/react";
import lucide from "@iconify-json/lucide/icons.json";
import remix from "@iconify-json/ri/icons.json";
import tabler from "@iconify-json/tabler/icons.json";
import type { IconSetId } from "@/data/pages/iconPages";

/** Descreve como obter o JSON de cada conjunto e quais ícones listar no catálogo. */
export type IconCatalogSource = {
  /** Chave de cache do carregamento (um conjunto é registrado uma única vez). */
  key: string;
  load: () => Promise<{ default: IconifyJSON }>;
  /** Mantém só os ícones da variante exibida no Spark (ex.: solar duotone). */
  includes: (iconName: string) => boolean;
};

const SOLAR_VARIANT_SUFFIX = "-bold-duotone";

/**
 * Tabler, Lucide e Remix já estão registrados por `@/components/Icon`; reaproveita os mesmos módulos.
 * Solar é grande (vários MB): só é importado quando a página de Solar abre.
 */
export const ICON_CATALOG_SOURCES: Record<IconSetId, IconCatalogSource> = {
  tabler: { key: "tabler", load: async () => ({ default: tabler as IconifyJSON }), includes: () => true },
  lucide: { key: "lucide", load: async () => ({ default: lucide as IconifyJSON }), includes: () => true },
  remix: { key: "ri", load: async () => ({ default: remix as IconifyJSON }), includes: () => true },
  solar: {
    key: "solar",
    load: () => import("@iconify-json/solar/icons.json").then((module) => ({ default: module.default as IconifyJSON })),
    includes: (iconName) => iconName.endsWith(SOLAR_VARIANT_SUFFIX),
  },
};

/** Nomes ordenados dos ícones do conjunto, já filtrados pela variante. */
export function listIconNames(collection: IconifyJSON, source: IconCatalogSource): string[] {
  return Object.keys(collection.icons).filter(source.includes).sort();
}
