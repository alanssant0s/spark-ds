/** Estilos de tabela compartilhados (tokens `ds-*`; medidas do tema Paces: cabeçalho 8px, célula 12/10px). */
/** Linhas pares (índice 0, 2, ...) levam o tom listrado, como no DataTables. */
export const STRIPE_BACKGROUND = "bg-ds-surface-pearl/45";

/** Fundo opaco para células fixas: precisa esconder o conteúdo que rola por baixo. */
export const STICKY_CELL_BACKGROUND = "bg-ds-canvas";
export const STICKY_CELL_STRIPED_BACKGROUND =
  "bg-[color-mix(in_srgb,var(--color-ds-surface-pearl)_45%,var(--color-ds-canvas))]";

export const SELECTED_BACKGROUND = "bg-ds-primary-soft";

export const HEADER_CELL_CLASS =
  "px-2 py-2 text-left align-middle font-ds-text text-[11px] leading-normal font-bold uppercase text-ds-body first:pl-4.5";

export const BODY_CELL_CLASS =
  "px-2.5 py-3 text-left align-middle font-ds-text text-ds-body text-ds-body";

/** Colunas fixas nas bordas (`fixed-columns`): o cabeçalho fica acima das células do corpo. */
export const FIXED_HEADER_CLASS = {
  start: "sticky left-0 z-20 border-r border-ds-hairline bg-ds-canvas",
  end: "sticky right-0 z-20 border-l border-ds-hairline bg-ds-canvas",
} as const;

export const FIXED_CELL_CLASS = {
  start: "sticky left-0 z-[1] border-r border-ds-hairline",
  end: "sticky right-0 z-[1] border-l border-ds-hairline",
} as const;
