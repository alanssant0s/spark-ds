import type { ReactNode } from "react";
import { cn } from "@ds/lib/cn";

/** Contêiner `.input-group`: addons, campos e botões lado a lado com bordas coladas. */
export function InputGroup({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("flex w-full items-stretch [&>*+*]:-ms-px", className)}>{children}</div>;
}

/** Texto de apoio (`.input-group-text`) antes ou depois do campo. */
export function InputGroupText({
  children,
  side,
  className,
  nowrap = false,
}: {
  children: ReactNode;
  /** Posição no grupo: define em qual canto fica o raio. */
  side: "start" | "middle" | "end";
  className?: string;
  nowrap?: boolean;
}) {
  return (
    <span
      className={cn(
        "inline-flex min-h-9.25 shrink-0 items-center border border-solid border-ds-hairline bg-ds-canvas-parchment px-3 font-ds-text text-ds-body text-ds-body-muted",
        side === "start" && "rounded-s-ds-xs",
        side === "end" && "rounded-e-ds-xs",
        nowrap && "whitespace-nowrap",
        className,
      )}
    >
      {children}
    </span>
  );
}
