import { useCallback, useMemo, useState, type ReactNode } from "react";
import { Checkbox, Select, Table, TextField, type TableColumn } from "@ds";
import { Icon } from "@/components/Icon";
import { useClientPagination } from "@/lib/useClientPagination";
import { PaginationSummary } from "./PaginationSummary";
import { NumberedPager } from "./NumberedPager";
import { RowActions, type RowAction } from "./RowActions";
import { ToneButton } from "./ToneButton";

const DEFAULT_PAGE_SIZE = 8;
const DEFAULT_PAGE_SIZE_OPTIONS: readonly number[] = [5, 8, 10, 15, 20];

export type CrmDataTableProps<T> = {
  columns: TableColumn<T>[];
  rows: T[];
  rowKey: (row: T) => string;
  /** Plural usado em "Showing 1 to 8 of 11 {noun}". */
  noun: string;
  searchText: (row: T) => string;
  searchPlaceholder: string;
  primaryAction?: ReactNode;
  /** `FilterSelect`s exibidos depois de "Filter By:". */
  filters?: ReactNode;
  /** Ação depois do seletor de linhas por página (ex.: "Add User" em Roles). */
  trailingAction?: ReactNode;
  filterRow?: (row: T) => boolean;
  /** Coluna de checkbox e botão "Delete" que remove as linhas marcadas. */
  selectable?: boolean;
  /** Botões da última coluna. A lixeira remove a linha. */
  actions?: readonly RowAction[];
  /** Nome acessível da linha para os botões de ação. */
  rowLabel?: (row: T) => string;
  defaultPageSize?: number;
  /** Opções do seletor de linhas por página. */
  pageSizeOptions?: readonly number[];
};

/**
 * Cartão de tabela do Spark (`data-table`): busca, ação primária, filtros, seleção,
 * ações por linha, seletor de linhas por página e rodapé numerado.
 * Estende `DataTableCard`, que não permite trocar o substantivo do rodapé nem a página.
 */
export function CrmDataTable<T>({
  columns,
  rows,
  rowKey,
  noun,
  searchText,
  searchPlaceholder,
  primaryAction,
  filters,
  trailingAction,
  filterRow,
  selectable = false,
  actions,
  rowLabel,
  defaultPageSize = DEFAULT_PAGE_SIZE,
  pageSizeOptions = DEFAULT_PAGE_SIZE_OPTIONS,
}: CrmDataTableProps<T>) {
  const [items, setItems] = useState(rows);
  const [query, setQuery] = useState("");
  const [pageSize, setPageSize] = useState(defaultPageSize);
  const [selected, setSelected] = useState<ReadonlySet<string>>(new Set());

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return items.filter((row) => {
      if (filterRow && !filterRow(row)) return false;
      return needle === "" || searchText(row).toLowerCase().includes(needle);
    });
  }, [items, query, filterRow, searchText]);

  const pagination = useClientPagination(filtered, pageSize);
  const { setPage } = pagination;

  const removeKeys = useCallback((keys: ReadonlySet<string>) => {
    setItems((current) => current.filter((row) => !keys.has(rowKey(row))));
    setSelected((current) => new Set([...current].filter((key) => !keys.has(key))));
  }, [rowKey]);

  const toggleSelected = useCallback((key: string, checked: boolean) => {
    setSelected((current) => {
      const next = new Set(current);
      if (checked) next.add(key);
      else next.delete(key);
      return next;
    });
  }, []);

  const allColumns = useMemo(() => {
    const result: TableColumn<T>[] = [];
    if (selectable) {
      result.push({
        key: "select",
        header: "",
        width: "1%",
        render: (row) => (
          <Checkbox
            aria-label={`Select ${rowLabel?.(row) ?? rowKey(row)}`}
            checked={selected.has(rowKey(row))}
            onChange={(event) => toggleSelected(rowKey(row), event.target.checked)}
          />
        ),
      });
    }
    result.push(...columns);
    if (actions) {
      result.push({
        key: "actions",
        header: "Actions",
        align: "center",
        width: "1%",
        render: (row) => (
          <RowActions
            actions={actions}
            subject={rowLabel?.(row) ?? rowKey(row)}
            onDelete={() => removeKeys(new Set([rowKey(row)]))}
          />
        ),
      });
    }
    return result;
  }, [columns, selectable, actions, selected, rowKey, rowLabel, toggleSelected, removeKeys]);

  return (
    <Table
      density="compact"
      columns={allColumns}
      rows={pagination.pageRows}
      rowKey={rowKey}
      footerLabel={false}
      toolbar={
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex flex-wrap gap-2.5">
            <TextField
              type="search"
              value={query}
              placeholder={searchPlaceholder}
              aria-label={searchPlaceholder}
              leading={<Icon name="tabler:search" className="size-4" />}
              className="w-52"
              onChange={(event) => {
                setQuery(event.target.value);
                setPage(1);
              }}
            />
            {primaryAction}
            {selectable && selected.size > 0 ? (
              <ToneButton tone="danger" onClick={() => removeKeys(selected)}>
                Delete
              </ToneButton>
            ) : null}
          </div>
          <div className="flex flex-wrap items-center gap-2.5 md:flex-nowrap">
            {filters ? (
              <>
                <span className="me-2.5 font-semibold text-nowrap">Filter By:</span>
                {filters}
              </>
            ) : null}
            <Select
              aria-label="Rows per page"
              className="w-17"
              options={pageSizeOptions.map((size) => ({ value: String(size), label: String(size) }))}
              value={String(pageSize)}
              onValueChange={(value) => {
                setPageSize(Number(value));
                setPage(1);
              }}
            />
            {trailingAction}
          </div>
        </div>
      }
      footer={
        <div className="flex flex-wrap items-center justify-between gap-3">
          <PaginationSummary page={pagination.page} pageSize={pageSize} total={pagination.total} noun={noun} />
          <NumberedPager page={pagination.page} totalPages={pagination.totalPages} onPageChange={setPage} />
        </div>
      }
    />
  );
}
