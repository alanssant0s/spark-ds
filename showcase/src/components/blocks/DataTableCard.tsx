import { useMemo, useState, type ReactNode } from "react";
import { Pagination, Table, TextField, type TableColumn, type TableProps } from "@ds";
import { Icon } from "@/components/Icon";
import { useClientPagination } from "@/lib/useClientPagination";

export type DataTableCardProps<T> = {
  columns: TableColumn<T>[];
  rows: T[];
  rowKey: (row: T) => string;
  /** Texto pesquisável da linha. Sem ele, o campo de busca não aparece. */
  searchText?: (row: T) => string;
  searchPlaceholder?: string;
  /** Botão primário à esquerda (ex.: "+ Add Record"). */
  primaryAction?: ReactNode;
  /** Filtros à direita (Selects, DateRangePicker...). */
  filters?: ReactNode;
  /** Filtro externo aplicado antes da busca. */
  filterRow?: (row: T) => boolean;
  pageSize?: number;
  density?: TableProps<T>["density"];
  onRowClick?: (row: T) => void;
};

/**
 * Cartão de dados do Paces: busca + ação primária + filtros, tabela e rodapé
 * "Showing 1 to 10 of N records" com pager. Estado de busca e página é interno.
 */
export function DataTableCard<T>({
  columns,
  rows,
  rowKey,
  searchText,
  searchPlaceholder = "Search records...",
  primaryAction,
  filters,
  filterRow,
  pageSize = 10,
  density = "compact",
  onRowClick,
}: DataTableCardProps<T>) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return rows.filter((row) => {
      if (filterRow && !filterRow(row)) return false;
      if (needle && searchText) return searchText(row).toLowerCase().includes(needle);
      return true;
    });
  }, [rows, query, filterRow, searchText]);

  const pagination = useClientPagination(filtered, pageSize);

  return (
    <Table
      density={density}
      columns={columns}
      rows={pagination.pageRows}
      rowKey={rowKey}
      onRowClick={onRowClick}
      footerLabel={false}
      toolbar={
        searchText || primaryAction || filters ? (
          <div className="flex flex-wrap items-center gap-2.5">
            {searchText ? (
              <TextField
                value={query}
                placeholder={searchPlaceholder}
                aria-label={searchPlaceholder}
                leading={<Icon name="tabler:search" className="size-4.5" />}
                className="w-full sm:w-52"
                onChange={(event) => {
                  setQuery(event.target.value);
                  pagination.setPage(1);
                }}
              />
            ) : null}
            {primaryAction}
            {filters ? <div className="ml-auto flex flex-wrap items-center gap-2.5">{filters}</div> : null}
          </div>
        ) : undefined
      }
      footer={
        <Pagination
          variant="pager"
          page={pagination.page}
          totalPages={pagination.totalPages}
          summary={pagination.summary}
          onPageChange={pagination.setPage}
        />
      }
    />
  );
}
