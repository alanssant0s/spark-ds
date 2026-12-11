import type { ReactNode } from "react";
import { cn } from "@ds/lib/cn";
import type { CardSurface } from "../../../data/ui/cards";

const surfaceClass: Record<CardSurface, string> = {
  default: "bg-ds-canvas",
  primary: "bg-ds-primary text-ds-on-primary",
  success: "bg-ds-success text-ds-on-primary",
  info: "bg-ds-info text-ds-on-primary",
};

/** Texto pequeno e apagado (`text-2xs text-default-400`). */
export const SMALL_MUTED_CLASS = "text-[11px] text-ds-ink-muted-48";

export type PacesCardProps = {
  surface?: CardSurface;
  /** Utilitários de borda e raio (strings completas). */
  className?: string;
  children: ReactNode;
};

/**
 * Cartão cru do Paces (`.card`): sombra leve, sem borda por padrão, fundo por tom.
 * O `Card` do DS sempre desenha borda e fundo próprios, o que conflita com os cartões coloridos.
 */
export function PacesCard({ surface = "default", className, children }: PacesCardProps) {
  return (
    <div className={cn("flex min-w-0 flex-col rounded-ds-xs shadow-[var(--shadow-ds-product)]", surfaceClass[surface], className)}>{children}</div>
  );
}

export function PacesCardBody({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn("flex-1 p-5", className)}>{children}</div>;
}

export type PacesCardHeaderProps = {
  /** Cabeçalho em bloco (título + subtítulo) em vez de linha com ferramentas. */
  block?: boolean;
  dashed?: boolean;
  className?: string;
  children: ReactNode;
};

export function PacesCardHeader({ block = false, dashed = true, className, children }: PacesCardHeaderProps) {
  return (
    <header
      className={cn(
        "border-b px-5 py-3.75",
        dashed ? "border-dashed" : "border-solid",
        "border-ds-hairline",
        !block && "flex items-center justify-between gap-3",
        className,
      )}
    >
      {children}
    </header>
  );
}

export function PacesCardFooter({ children }: { children: ReactNode }) {
  return <footer className="border-t border-ds-hairline px-5 py-3.75">{children}</footer>;
}

export type CardTitleProps = {
  as?: "h4" | "h5";
  className?: string;
  children: ReactNode;
};

/** Título de cartão (`.card-title`: 15px Google Sans, peso 500). */
export function CardTitle({ as: Tag = "h5", className, children }: CardTitleProps) {
  return <Tag className={cn("font-ds-secondary text-ds-card-title font-medium", className)}>{children}</Tag>;
}
