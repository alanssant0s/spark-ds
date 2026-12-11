import type { DataTableColumn } from "./types";

export interface MeasureRowProps<T> {
  rows: readonly T[];
  columns: readonly DataTableColumn<T>[];
  /** Quantidade de células de apoio à esquerda (linha filha, checkbox). */
  leadingCount: number;
}

/** Texto mais longo da coluna considerando todas as linhas (não só a página atual). */
function longestValue<T>(column: DataTableColumn<T>, rows: readonly T[]): string {
  return rows.reduce((longest, row) => {
    const text = column.value(row);
    return text.length > longest.length ? text : longest;
  }, "");
}

/**
 * Linha invisível e sem altura que reproduz o `autoWidth` do DataTables: as larguras das colunas
 * seguem o texto mais longo do conjunto inteiro, e não só o da página visível.
 */
export function MeasureRow<T>({ rows, columns, leadingCount }: MeasureRowProps<T>) {
  return (
    <tr aria-hidden className="invisible h-0">
      {Array.from({ length: leadingCount }, (_, index) => (
        <td key={`lead-${index}`} className="h-0 p-0" />
      ))}
      {columns.map((column) => (
        <td key={column.id} className="h-0 px-2.5 py-0 whitespace-nowrap">
          <div className="h-0 overflow-hidden">{longestValue(column, rows)}</div>
        </td>
      ))}
    </tr>
  );
}
