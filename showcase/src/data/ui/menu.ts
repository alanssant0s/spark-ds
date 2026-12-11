/** Posição do menu em relação ao botão (`[--placement:*]` do Preline). */
export type MenuPlacement =
  | "bottom-start"
  | "bottom-end"
  | "bottom"
  | "top-start"
  | "top"
  | "left-start"
  | "right-end";

/**
 * Quando o menu fecha sozinho:
 * `default` clique dentro ou fora · `inside` só clique dentro · `outside` só clique fora · `manual` só pelo botão.
 */
export type MenuAutoClose = "default" | "inside" | "outside" | "manual";

export type MenuEntry =
  | { kind: "item"; label: string; active?: boolean; disabled?: boolean }
  | { kind: "divider" }
  | { kind: "header"; label: string };
