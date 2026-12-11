import type { Tone } from "@/screens/ui2/parts/tones";

/** Rótulo de "anterior"/"próximo": texto (`Previous`, `«`) ou ícone Iconify. */
export type PagerLabel = { text: string } | { icon: string };

export type PaginationShape = "joined" | "boxed" | "rounded";
export type PaginationSize = "sm" | "md" | "lg";
export type PaginationAlign = "start" | "center" | "end";

export type PaginationStripConfig = {
  id: string;
  shape: PaginationShape;
  size?: PaginationSize;
  prev: PagerLabel;
  next: PagerLabel;
  /** Página destacada ao carregar (sem valor = nenhuma). */
  initialPage?: number;
  activeTone?: Tone;
  activeStyle?: "solid" | "soft";
  /** "Anterior" desabilitado de forma fixa. */
  prevDisabled?: boolean;
  align?: PaginationAlign;
};

export const PAGINATION_PAGES: readonly number[] = [1, 2, 3];
export const PAGINATION_PAGES_LONG: readonly number[] = [1, 2, 3, 4, 5];

const PREVIOUS: PagerLabel = { text: "Previous" };
const NEXT: PagerLabel = { text: "Next" };
const GUILLEMET_PREV: PagerLabel = { text: "«" };
const GUILLEMET_NEXT: PagerLabel = { text: "»" };

export type PaginationCardConfig = {
  title: string;
  /** Faixas do cartão e o conjunto de páginas de cada uma. */
  strips: readonly (PaginationStripConfig & { long?: boolean })[];
};

export const DEFAULT_PAGINATION: PaginationCardConfig = {
  title: "Default Pagination",
  strips: [{ id: "default", shape: "joined", prev: PREVIOUS, next: NEXT }],
};

export const ALIGNMENT_PAGINATION: PaginationCardConfig = {
  title: "Alignment",
  strips: [
    { id: "center", shape: "joined", prev: PREVIOUS, next: NEXT, prevDisabled: true, align: "center" },
    { id: "end", shape: "joined", prev: PREVIOUS, next: NEXT, prevDisabled: true, align: "end" },
  ],
};

export const CUSTOM_COLOR_PAGINATION: PaginationCardConfig = {
  title: "Custom Color Pagination",
  strips: [
    {
      id: "chevrons",
      shape: "boxed",
      prev: { icon: "tabler:chevron-left" },
      next: { icon: "tabler:chevron-right" },
      initialPage: 2,
      activeTone: "info",
      long: true,
    },
    {
      id: "arrows",
      shape: "boxed",
      prev: { icon: "tabler:arrow-left" },
      next: { icon: "tabler:arrow-right" },
      initialPage: 3,
      activeTone: "secondary",
      long: true,
    },
  ],
};

export const DISABLED_ACTIVE_PAGINATION: PaginationCardConfig = {
  title: "Disabled and active states",
  strips: [
    { id: "states", shape: "joined", prev: PREVIOUS, next: NEXT, prevDisabled: true, initialPage: 2 },
  ],
};

export const CUSTOM_ICON_PAGINATION: PaginationCardConfig = {
  title: "Custom Icon Pagination",
  strips: [
    {
      id: "chevrons",
      shape: "boxed",
      prev: { icon: "tabler:chevron-left" },
      next: { icon: "tabler:chevron-right" },
      initialPage: 2,
      long: true,
    },
    {
      id: "arrows",
      shape: "boxed",
      prev: { icon: "tabler:arrow-left" },
      next: { icon: "tabler:arrow-right" },
      initialPage: 3,
      long: true,
    },
  ],
};

export const SIZING_PAGINATION: PaginationCardConfig = {
  title: "Sizing",
  strips: [
    { id: "lg", shape: "joined", size: "lg", prev: GUILLEMET_PREV, next: GUILLEMET_NEXT },
    { id: "sm", shape: "joined", size: "sm", prev: GUILLEMET_PREV, next: GUILLEMET_NEXT },
  ],
};

export const BOXED_PAGINATION: PaginationCardConfig = {
  title: "Boxed Pagination",
  strips: [
    { id: "md", shape: "boxed", size: "md", prev: GUILLEMET_PREV, next: GUILLEMET_NEXT, initialPage: 3, long: true },
    { id: "lg", shape: "boxed", size: "lg", prev: GUILLEMET_PREV, next: GUILLEMET_NEXT, initialPage: 3, long: true },
    { id: "sm", shape: "boxed", size: "sm", prev: GUILLEMET_PREV, next: GUILLEMET_NEXT, initialPage: 3, long: true },
  ],
};

export const ROUNDED_PAGINATION: PaginationCardConfig = {
  title: "Rounded Pagination",
  strips: [
    { id: "rounded", shape: "rounded", prev: GUILLEMET_PREV, next: GUILLEMET_NEXT, initialPage: 3, long: true },
  ],
};

export const SOFT_PAGINATION: PaginationCardConfig = {
  title: "Soft Pagination",
  strips: [
    {
      id: "soft",
      shape: "boxed",
      prev: GUILLEMET_PREV,
      next: GUILLEMET_NEXT,
      initialPage: 3,
      activeTone: "danger",
      activeStyle: "soft",
      long: true,
    },
  ],
};

/** Colunas da página: esquerda e direita, como no Paces. */
export const PAGINATION_LEFT_COLUMN: readonly PaginationCardConfig[] = [
  DEFAULT_PAGINATION,
  ALIGNMENT_PAGINATION,
  CUSTOM_COLOR_PAGINATION,
  DISABLED_ACTIVE_PAGINATION,
  CUSTOM_ICON_PAGINATION,
];

export const PAGINATION_RIGHT_COLUMN: readonly PaginationCardConfig[] = [
  SIZING_PAGINATION,
  BOXED_PAGINATION,
  ROUNDED_PAGINATION,
  SOFT_PAGINATION,
];
