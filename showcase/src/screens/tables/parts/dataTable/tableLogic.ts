import type { DataTableColumn, SortState, SortableValue } from "./types";
import { ALL_ROWS } from "./types";

const COLLATOR = new Intl.Collator("en", { numeric: true, sensitivity: "base" });
const MAX_PAGE_BUTTONS = 7;
const PAGE_WINDOW_RADIUS = Math.floor(MAX_PAGE_BUTTONS / 2);

export type PageButton = number | "ellipsis";

export function compareValues(left: SortableValue, right: SortableValue): number {
  if (typeof left === "number" && typeof right === "number") return left - right;
  return COLLATOR.compare(String(left), String(right));
}

/** Busca "inteligente" do DataTables: todos os termos precisam aparecer em alguma coluna. */
export function matchesSearch(haystack: string, search: string): boolean {
  const terms = search.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const text = haystack.toLowerCase();
  return terms.every((term) => text.includes(term));
}

export function filterRows<T>(
  rows: readonly T[],
  columns: readonly DataTableColumn<T>[],
  search: string,
  columnFilters: Readonly<Record<string, string>>,
  rowFilter?: (row: T) => boolean,
  searchColumns: readonly DataTableColumn<T>[] = columns,
): T[] {
  const activeFilters = columns.filter((column) => (columnFilters[column.id] ?? "").trim() !== "");
  return rows.filter((row) => {
    if (rowFilter && !rowFilter(row)) return false;
    if (search.trim() !== "") {
      const haystack = searchColumns.map((column) => column.value(row)).join(" ");
      if (!matchesSearch(haystack, search)) return false;
    }
    return activeFilters.every((column) =>
      column.value(row).toLowerCase().includes(columnFilters[column.id].trim().toLowerCase()),
    );
  });
}

export function sortRows<T>(
  rows: readonly T[],
  columns: readonly DataTableColumn<T>[],
  sort: SortState | null,
): T[] {
  const column = sort ? columns.find((item) => item.id === sort.columnId) : undefined;
  if (!sort || !column) return [...rows];
  const keyOf = column.sortValue ?? column.value;
  const factor = sort.direction === "asc" ? 1 : -1;
  return [...rows].sort((left, right) => factor * compareValues(keyOf(left), keyOf(right)));
}

/** Botões numéricos da paginação, no mesmo algoritmo do DataTables (`full_numbers`). */
export function buildPageButtons(page: number, pageCount: number): PageButton[] {
  const range = (start: number, end: number): number[] =>
    Array.from({ length: Math.max(0, end - start) }, (_, offset) => start + offset);

  if (pageCount <= MAX_PAGE_BUTTONS) return range(0, pageCount);
  if (page <= PAGE_WINDOW_RADIUS) {
    return [...range(0, MAX_PAGE_BUTTONS - 2), "ellipsis", pageCount - 1];
  }
  if (page >= pageCount - 1 - PAGE_WINDOW_RADIUS) {
    return [0, "ellipsis", ...range(pageCount - (MAX_PAGE_BUTTONS - 2), pageCount)];
  }
  return [
    0,
    "ellipsis",
    ...range(page - PAGE_WINDOW_RADIUS + 2, page + PAGE_WINDOW_RADIUS - 1),
    "ellipsis",
    pageCount - 1,
  ];
}

export function pageCountFor(total: number, pageSize: number): number {
  if (pageSize === ALL_ROWS) return 1;
  return Math.max(1, Math.ceil(total / pageSize));
}

/** Converte valores como `$2109.53`, `48,374,838` ou `$1.88T` em número para ordenar. */
const MAGNITUDE_SUFFIXES: Readonly<Record<string, number>> = {
  K: 1e3,
  M: 1e6,
  B: 1e9,
  T: 1e12,
};

export function parseDisplayNumber(text: string): number {
  const match = text.replace(/[,$%\s★]/g, "").match(/^(-?\+?\d*\.?\d+)([KMBT])?/i);
  if (!match) return Number.NEGATIVE_INFINITY;
  const magnitude = match[2] ? (MAGNITUDE_SUFFIXES[match[2].toUpperCase()] ?? 1) : 1;
  return Number.parseFloat(match[1]) * magnitude;
}
