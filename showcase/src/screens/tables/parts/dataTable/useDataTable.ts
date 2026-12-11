import { useCallback, useMemo, useState } from "react";
import { filterRows, pageCountFor, sortRows } from "./tableLogic";
import {
  ALL_ROWS,
  type DataTableApi,
  type DataTableColumn,
  type ExportData,
  type SelectionMode,
  type SortState,
} from "./types";

const DEFAULT_PAGE_SIZE = 10;
const CELL_KEY_SEPARATOR = "::";

export interface UseDataTableOptions<T> {
  rows: readonly T[];
  columns: readonly DataTableColumn<T>[];
  getRowKey: (row: T) => string;
  pageSize?: number;
  paging?: boolean;
  /** `undefined` ordena pela primeira coluna (como o DataTables); `null` mantém a ordem original. */
  defaultSort?: SortState | null;
  rowFilter?: (row: T) => boolean;
  selection?: SelectionMode;
  /** Restringe a busca global a estas colunas (padrão: todas). */
  searchColumnIds?: readonly string[];
}

export function cellKey(rowKey: string, columnId: string): string {
  return `${rowKey}${CELL_KEY_SEPARATOR}${columnId}`;
}

function toggleInSet(source: ReadonlySet<string>, key: string): Set<string> {
  const next = new Set(source);
  if (next.has(key)) next.delete(key);
  else next.add(key);
  return next;
}

/** Estado e derivações de uma tabela cliente: busca, ordenação, paginação, seleção e colunas. */
export function useDataTable<T>({
  rows,
  columns,
  getRowKey,
  pageSize: initialPageSize = DEFAULT_PAGE_SIZE,
  paging = true,
  defaultSort,
  rowFilter,
  selection,
  searchColumnIds,
}: UseDataTableOptions<T>) {
  const [search, setSearchState] = useState("");
  const [columnFilters, setColumnFilters] = useState<Record<string, string>>({});
  const [sort, setSort] = useState<SortState | null>(() => {
    if (defaultSort !== undefined) return defaultSort;
    return columns.length > 0 ? { columnId: columns[0].id, direction: "asc" } : null;
  });
  const [pageSize, setPageSizeState] = useState(initialPageSize);
  const [pageIndex, setPageIndex] = useState(0);
  const [hiddenColumnIds, setHiddenColumnIds] = useState<ReadonlySet<string>>(new Set());
  const [selectedRows, setSelectedRows] = useState<ReadonlySet<string>>(new Set());
  const [selectedCells, setSelectedCells] = useState<ReadonlySet<string>>(new Set());
  const [expandedRows, setExpandedRows] = useState<ReadonlySet<string>>(new Set());

  const visibleColumns = useMemo(
    () => columns.filter((column) => !hiddenColumnIds.has(column.id)),
    [columns, hiddenColumnIds],
  );

  const filteredRows = useMemo(() => {
    const searchColumns = searchColumnIds
      ? columns.filter((column) => searchColumnIds.includes(column.id))
      : columns;
    const matching = filterRows(rows, columns, search, columnFilters, rowFilter, searchColumns);
    return sortRows(matching, columns, sort);
  }, [rows, columns, search, columnFilters, rowFilter, sort, searchColumnIds]);

  const effectivePageSize = paging ? pageSize : ALL_ROWS;
  const pageCount = pageCountFor(filteredRows.length, effectivePageSize);
  const page = Math.min(pageIndex, pageCount - 1);
  const startIndex = effectivePageSize === ALL_ROWS ? 0 : page * effectivePageSize;
  const pageRows = useMemo(
    () =>
      effectivePageSize === ALL_ROWS
        ? filteredRows
        : filteredRows.slice(startIndex, startIndex + effectivePageSize),
    [filteredRows, effectivePageSize, startIndex],
  );

  const setSearch = useCallback((value: string) => {
    setSearchState(value);
    setPageIndex(0);
  }, []);

  const setColumnFilter = useCallback((columnId: string, value: string) => {
    setColumnFilters((current) => ({ ...current, [columnId]: value }));
    setPageIndex(0);
  }, []);

  const setPageSize = useCallback((value: number) => {
    setPageSizeState(value);
    setPageIndex(0);
  }, []);

  /** Clique no cabeçalho: nova coluna começa crescente; a mesma alterna a direção. */
  const toggleSort = useCallback((columnId: string) => {
    setSort((current) =>
      current?.columnId === columnId
        ? { columnId, direction: current.direction === "asc" ? "desc" : "asc" }
        : { columnId, direction: "asc" },
    );
  }, []);

  const setColumnVisible = useCallback((columnId: string, visible: boolean) => {
    setHiddenColumnIds((current) => {
      const next = new Set(current);
      if (visible) next.delete(columnId);
      else next.add(columnId);
      return next;
    });
  }, []);

  const toggleExpanded = useCallback((rowKey: string) => {
    setExpandedRows((current) => toggleInSet(current, rowKey));
  }, []);

  /** Seleciona/deseleciona uma linha respeitando o modo configurado. */
  const toggleRowSelection = useCallback(
    (rowKey: string) => {
      setSelectedRows((current) => {
        if (selection === "row-single") {
          return current.has(rowKey) ? new Set() : new Set([rowKey]);
        }
        return toggleInSet(current, rowKey);
      });
    },
    [selection],
  );

  /** Marca ou desmarca várias linhas de uma vez (ex.: "selecionar tudo" da página atual). */
  const setRowsSelected = useCallback((rowKeys: readonly string[], selected: boolean) => {
    setSelectedRows((current) => {
      const next = new Set(current);
      rowKeys.forEach((key) => (selected ? next.add(key) : next.delete(key)));
      return next;
    });
  }, []);

  const clearSelection = useCallback(() => setSelectedRows(new Set()), []);

  const selectCell = useCallback((key: string, additive: boolean) => {
    setSelectedCells((current) => {
      if (additive) return toggleInSet(current, key);
      return current.size === 1 && current.has(key) ? new Set() : new Set([key]);
    });
  }, []);

  const allFilteredSelected =
    filteredRows.length > 0 && filteredRows.every((row) => selectedRows.has(getRowKey(row)));

  const toggleAllSelected = useCallback(() => {
    setSelectedRows(allFilteredSelected ? new Set() : new Set(filteredRows.map(getRowKey)));
  }, [allFilteredSelected, filteredRows, getRowKey]);

  const getExportData = useCallback((): ExportData => {
    return {
      headers: visibleColumns.map((column) => column.header),
      rows: filteredRows.map((row) => visibleColumns.map((column) => column.value(row))),
    };
  }, [visibleColumns, filteredRows]);

  const api: DataTableApi<T> = useMemo(
    () => ({ allColumns: columns, hiddenColumnIds, setColumnVisible, getExportData }),
    [columns, hiddenColumnIds, setColumnVisible, getExportData],
  );

  return {
    api,
    search,
    setSearch,
    columnFilters,
    setColumnFilter,
    sort,
    toggleSort,
    pageSize,
    setPageSize,
    page,
    pageCount,
    setPageIndex,
    startIndex,
    visibleColumns,
    pageRows,
    filteredCount: filteredRows.length,
    totalCount: rows.length,
    selectedRows,
    selectedCells,
    allFilteredSelected,
    toggleAllSelected,
    toggleRowSelection,
    clearSelection,
    setRowsSelected,
    selectCell,
    expandedRows,
    toggleExpanded,
  };
}
