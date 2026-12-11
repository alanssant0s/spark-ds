import type { ReactNode } from "react";
import { cn } from "@ds/lib/cn";

/** Padding das células do `table-sm` do Paces (8px). */
export const COMPACT_CELL_CLASS = "p-2";

export type CompactTableProps = {
  headers: readonly string[];
  /** Linhas `<tr>` do corpo (use `COMPACT_CELL_CLASS` nas células). */
  children: ReactNode;
  /** Evita quebra de linha nas células (`whitespace-nowrap` do Paces). */
  nowrap?: boolean;
  className?: string;
};

/**
 * Tabela densa dos cartões do Paces: cabeçalho com fundo suave, 11px/700 em maiúsculas,
 * células de 8px. O `Table` do DS não serve aqui porque estas tabelas não têm borda nem rodapé.
 */
export function CompactTable({ headers, children, nowrap = true, className }: CompactTableProps) {
  return (
    <table className={cn("w-full text-start font-ds-text", nowrap && "whitespace-nowrap", className)}>
      <thead className="bg-ds-canvas-parchment/70 uppercase">
        <tr>
          {headers.map((header) => (
            <th key={header} className={cn(COMPACT_CELL_CLASS, "text-start text-[11px] leading-normal font-bold")}>
              {header}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>{children}</tbody>
    </table>
  );
}
