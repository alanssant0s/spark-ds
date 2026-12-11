import type { ReactNode } from "react";
import { cn } from "@ds/lib/cn";

export type CardFooterBarProps = {
  children: ReactNode;
  className?: string;
};

/** Rodapé do cartão do Spark (`.card-footer`): padding 15/20, divisor tracejado e fundo `light/15`. */
export function CardFooterBar({ children, className }: CardFooterBarProps) {
  return (
    <div className={cn("border-t border-dashed border-ds-hairline bg-ds-surface-pearl/15 px-5 py-3.75", className)}>
      {children}
    </div>
  );
}
