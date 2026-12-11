/**
 * Ajustes de medida dos campos do DS para o visual do Paces
 * (altura 37px, raio 4px, padding 12px). O sufixo `!` vence as classes base do DS.
 */
export type FieldSize = "sm" | "md" | "lg";

export const CONTROL_SIZE_CLASS: Record<FieldSize, string> = {
  sm: "h-7.5! text-ds-caption!",
  md: "h-9.25! text-ds-body!",
  lg: "h-11.75! text-base!",
};

export const CONTROL_SHAPE_CLASS = "rounded-ds-xs! tracking-normal! text-ds-ink";
export const CONTROL_PILL_CLASS = "rounded-full!";
export const CONTROL_FLAT_START_CLASS = "rounded-s-none!";
export const CONTROL_FLAT_END_CLASS = "rounded-e-none!";

/** Padding horizontal (esquerda/direita separados para conviver com ícones). */
export const CONTROL_PAD_START = "pl-3!";
export const CONTROL_PAD_START_ICON = "pl-10!";
export const CONTROL_PAD_END = "pr-3!";
export const CONTROL_PAD_END_ICON = "pr-9!";

/** Moldura de campo: usada em widgets que imitam um input (tags, picker, touchspin). */
export const FIELD_FRAME_CLASS =
  "rounded-ds-xs border border-solid border-ds-hairline bg-ds-canvas text-ds-body text-ds-ink";

export const FOCUS_RING_CLASS =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ds-primary-focus";

/** Estilo do botão de arquivo nativo, alinhado ao `file:` do tema. */
export const FILE_INPUT_CLASS =
  "p-0! cursor-pointer file:me-3 file:h-full file:cursor-pointer file:border-0 file:border-e file:border-solid file:border-ds-hairline file:bg-ds-canvas-parchment file:px-3 file:font-ds-text file:text-ds-body file:text-ds-ink";
