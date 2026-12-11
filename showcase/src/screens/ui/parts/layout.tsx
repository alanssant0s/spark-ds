import type { ReactNode } from "react";
import { cn } from "@ds/lib/cn";

/** Grade de cartões do Spark: 1 coluna, 2 em `xl`. Cartões não esticam (`height: fit-content`). */
export function CatalogGrid({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn("grid grid-cols-1 items-start gap-5 xl:grid-cols-2", className)}>{children}</div>;
}

/** Linha de exemplos lado a lado, com quebra. */
export function ExampleRow({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return <div className={cn("flex flex-wrap gap-2.5", className)}>{children}</div>;
}

/** Título de seção entre grades (`h4` do Spark). */
export function GroupHeading({ children }: { children: ReactNode }) {
  return <h4 className="mt-4 mb-5 font-ds-secondary text-base font-medium text-ds-ink">{children}</h4>;
}
