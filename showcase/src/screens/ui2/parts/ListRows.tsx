import type { ReactNode } from "react";
import { cn } from "@ds/lib/cn";

export type ListRowState = "default" | "active" | "disabled";

/** Caixa com borda e divisores; as linhas ficam dentro (`ListRow`). */
export function ListBox({
  children,
  bordered = true,
  className,
}: {
  children: ReactNode;
  bordered?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "divide-y divide-ds-hairline overflow-hidden font-ds-text text-ds-body text-ds-ink",
        bordered && "rounded-ds-xs border border-ds-hairline",
        className,
      )}
    >
      {children}
    </div>
  );
}

const stateClass: Record<ListRowState, string> = {
  default: "",
  active: "bg-ds-canvas-parchment",
  disabled: "bg-ds-canvas-parchment text-ds-ink-muted-48",
};

const interactiveClass =
  "cursor-pointer hover:bg-ds-canvas-parchment focus:bg-ds-canvas-parchment focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ds-primary-focus";

export type ListRowClassOptions = {
  state?: ListRowState;
  /** Mostra hover/foco (links e botões). */
  interactive?: boolean;
  className?: string;
};

/** Classes de uma linha (`px-4 py-2.5`) com os estados ativo/desabilitado do Spark. */
export function listRowClass({ state = "default", interactive = false, className }: ListRowClassOptions = {}): string {
  return cn(
    "flex items-center gap-1.25 px-4 py-2.5 text-left",
    stateClass[state],
    interactive && state === "default" && interactiveClass,
    className,
  );
}

/** Linha estática. Para links/botões use `listRowClass` no elemento. */
export function ListRow({ children, ...options }: ListRowClassOptions & { children: ReactNode }) {
  return <div className={listRowClass(options)}>{children}</div>;
}
