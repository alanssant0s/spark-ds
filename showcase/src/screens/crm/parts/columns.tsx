import type { TableColumn } from "@ds";

type SortValue = string | number | boolean | null | undefined;

/** Coluna ordenável: `sortValue` evita ordenar o JSX renderizado. */
export function sortableColumn<T>(
  key: string,
  header: string,
  sortValue: (row: T) => SortValue,
  rest: Pick<TableColumn<T>, "render"> & Partial<Omit<TableColumn<T>, "key" | "header" | "sortable" | "sortValue" | "render">>,
): TableColumn<T> {
  return { key, header, sortable: true, sortValue, ...rest };
}
