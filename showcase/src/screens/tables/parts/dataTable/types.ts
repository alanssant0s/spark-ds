import type { ReactNode } from "react";

export type SortDirection = "asc" | "desc";

export interface SortState {
  columnId: string;
  direction: SortDirection;
}

export type SortableValue = string | number;

/** Modo de seleção, equivalente ao `select.style` do DataTables. */
export type SelectionMode = "row-single" | "row-multi" | "cell" | "checkbox";

/** `-1` no menu de tamanhos significa "todos os registros". */
export const ALL_ROWS = -1;

export interface DataTableColumn<T> {
  id: string;
  header: string;
  /** Texto puro: usado em busca, filtros por coluna e exportação. */
  value: (row: T) => string;
  /** Conteúdo exibido na célula. Padrão: o próprio `value`. */
  render?: (row: T) => ReactNode;
  /** Chave de ordenação. Padrão: o `value` com ordenação natural. */
  sortValue?: (row: T) => SortableValue;
  /** Padrão `true`. */
  sortable?: boolean;
  /** Coluna fixa nas bordas durante a rolagem horizontal. */
  fixed?: "start" | "end";
  /** Classes extras da célula `td`. */
  cellClassName?: string;
  /** Classes extras do cabeçalho `th`. */
  headerClassName?: string;
}

/** Agrupamento de cabeçalho (cabeçalho complexo): `span` colunas sob um rótulo. */
export interface HeaderGroup {
  label: string;
  span: number;
}

/** Conjunto pronto para exportar (copiar, CSV, Excel, imprimir). */
export interface ExportData {
  headers: string[];
  rows: string[][];
}

/** API exposta aos slots de barra de ferramentas (menu de colunas, exportação...). */
export interface DataTableApi<T> {
  allColumns: readonly DataTableColumn<T>[];
  hiddenColumnIds: ReadonlySet<string>;
  setColumnVisible: (columnId: string, visible: boolean) => void;
  /** Linhas filtradas e ordenadas, nas colunas visíveis. */
  getExportData: () => ExportData;
}

export type ToolbarSlot<T> = ReactNode | ((api: DataTableApi<T>) => ReactNode);
