import { useMemo, useState, type ReactNode } from "react";
import { Checkbox, Select, Table, TextField, type TableColumn } from "@ds";
import { Icon } from "@/components/Icon";
import { useClientPagination } from "@/lib/useClientPagination";
import { IconSelect } from "./IconSelect";
import { PagerFooter } from "./PagerFooter";
import { ToneButton } from "./ToneButton";

export type ListFilterOption = { value: string; label: string };

/** Filtro em lista suspensa: `test` decide se a linha passa para o valor escolhido. */
export type ListFilter<T> = {
  id: string;
  /** Texto exibido quando nada está escolhido (ex.: "Category"). */
  placeholder: string;
  /** Ícone Iconify dentro do campo (ex.: `tabler:tag`). */
  icon?: string;
  /** Largura do campo (classe Tailwind), medida no Paces; padrão `w-37`. */
  width?: string;
  options: ListFilterOption[];
  test: (row: T, value: string) => boolean;
};

export const DEFAULT_PAGE_SIZES = [5, 10, 15, 20] as const;

export type ListCardProps<T> = {
  columns: TableColumn<T>[];
  rows: T[];
  rowKey: (row: T) => string;
  /** Substantivo do rodapé: "Showing 1 to 8 of 10 products". */
  noun: string;
  /** Linhas por página inicial. */
  pageSize: number;
  pageSizeOptions?: readonly number[];
  searchText?: (row: T) => string;
  searchPlaceholder?: string;
  filters?: ListFilter<T>[];
  /** Mostra a coluna de checkboxes e o botão "Delete" de seleção. */
  selectable?: boolean;
  /** Conteúdo à direita da barra (alternância de visualização, botão "Add ..."). */
  toolbarEnd?: ReactNode;
  /** Conteúdo extra logo após os filtros (ex.: menu Export). */
  filtersEnd?: ReactNode;
  /** Rótulo "Filter By:" antes dos filtros. */
  filterLabel?: boolean;
  /** Bloco no topo do cartão, acima da barra de busca (resumos, títulos). */
  header?: ReactNode;
  /** Seletor de linhas por página (algumas páginas do Paces não o têm). */
  showPageSize?: boolean;
  /** Menos padding horizontal nas células, para tabelas com muitas colunas. */
  dense?: boolean;
};

const ALL_VALUE = "";
/** O cabeçalho das tabelas do Paces tem 50px de altura (o `Table` do DS usa a altura do conteúdo). */
const HEADER_HEIGHT_CLASS = "h-12.5";
const DEFAULT_FILTER_ICON = "tabler:filter";

/**
 * Cartão de listagem do Paces: busca, "Delete" ao selecionar, filtros, seletor de
 * linhas por página, tabela e rodapé "Showing x to y of n {noun}" com pager.
 * Substitui o `DataTableCard` para suportar seleção em massa e o substantivo do rodapé.
 */
export function ListCard<T>({
  columns,
  rows,
  rowKey,
  noun,
  pageSize: initialPageSize,
  pageSizeOptions = DEFAULT_PAGE_SIZES,
  searchText,
  searchPlaceholder = "Search...",
  filters = [],
  selectable = true,
  toolbarEnd,
  filtersEnd,
  filterLabel = true,
  header,
  showPageSize = true,
  dense = false,
}: ListCardProps<T>) {
  const [query, setQuery] = useState("");
  const [filterValues, setFilterValues] = useState<Record<string, string>>({});
  const [pageSize, setPageSize] = useState(initialPageSize);
  const [selected, setSelected] = useState<ReadonlySet<string>>(new Set());
  const [removed, setRemoved] = useState<ReadonlySet<string>>(new Set());

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return rows.filter((row) => {
      if (removed.has(rowKey(row))) return false;
      for (const filter of filters) {
        const value = filterValues[filter.id] ?? ALL_VALUE;
        if (value !== ALL_VALUE && !filter.test(row, value)) return false;
      }
      return needle === "" || !searchText || searchText(row).toLowerCase().includes(needle);
    });
  }, [rows, removed, filters, filterValues, query, searchText, rowKey]);

  const pageSizes = useMemo(() => [...new Set([...pageSizeOptions, initialPageSize])].sort((a, b) => a - b), [pageSizeOptions, initialPageSize]);
  const pagination = useClientPagination(filtered, pageSize);
  const from = pagination.total === 0 ? 0 : (pagination.page - 1) * pageSize + 1;
  const to = from === 0 ? 0 : from + pagination.pageRows.length - 1;

  const toggleRow = (key: string, checked: boolean) => {
    setSelected((current) => {
      const next = new Set(current);
      if (checked) next.add(key);
      else next.delete(key);
      return next;
    });
  };

  const selectColumn: TableColumn<T> = {
    key: "__select",
    header: "",
    width: "2.5rem",
    render: (row) => (
      <Checkbox
        aria-label="Select row"
        checked={selected.has(rowKey(row))}
        onChange={(event) => toggleRow(rowKey(row), event.target.checked)}
      />
    ),
  };

  const cellPadding = dense ? "px-1.5!" : "";
  const tightColumns = columns.map((column) => ({ ...column, className: `${cellPadding} ${column.className ?? ""}` }));
  const withHeaderHeight = (column: TableColumn<T>): TableColumn<T> => ({ ...column, className: `${HEADER_HEIGHT_CLASS} ${column.className ?? ""}` });
  const tableColumns = selectable ? [withHeaderHeight(selectColumn), ...tightColumns] : [withHeaderHeight(tightColumns[0]), ...tightColumns.slice(1)];

  const deleteSelected = () => {
    setRemoved((current) => new Set([...current, ...selected]));
    setSelected(new Set());
  };

  return (
    <Table
      density="compact"
      columns={tableColumns}
      rows={pagination.pageRows}
      rowKey={rowKey}
      footerLabel={false}
      toolbar={
        <>
          {header ? <div className="-mx-4 -mt-3 mb-3 border-b border-dashed border-ds-hairline md:-mx-5">{header}</div> : null}
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex gap-2.5">
            {searchText ? (
              <TextField
                size="sm"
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
            {selectable && selected.size > 0 ? (
              <ToneButton tone="danger" onClick={deleteSelected}>
                Delete
              </ToneButton>
            ) : null}
          </div>
          {filters.length > 0 || showPageSize || filtersEnd ? (
            <div className="flex flex-wrap items-center gap-2.5 md:flex-nowrap">
              {filters.map((filter, index) => {
                const select = (
                  <IconSelect
                    key={filter.id}
                    size="sm"
                    icon={filter.icon ?? DEFAULT_FILTER_ICON}
                    aria-label={filter.placeholder}
                    placeholder={filter.placeholder}
                    value={filterValues[filter.id] ?? ALL_VALUE}
                    className={filter.width ?? "w-37"}
                    options={[{ value: ALL_VALUE, label: filter.placeholder }, ...filter.options]}
                    onValueChange={(value) => {
                      setFilterValues((current) => ({ ...current, [filter.id]: value }));
                      pagination.setPage(1);
                    }}
                  />
                );
                return index === 0 && filterLabel ? (
                  <div key={filter.id} className="flex items-center">
                    <span className="me-5 font-semibold">Filter By:</span>
                    {select}
                  </div>
                ) : (
                  select
                );
              })}
              {showPageSize ? (
                <Select
                  size="sm"
                  aria-label="Rows per page"
                  value={String(pageSize)}
                  className="w-17"
                  options={pageSizes.map((size) => ({ value: String(size), label: String(size) }))}
                  onValueChange={(value) => {
                    setPageSize(Number(value));
                    pagination.setPage(1);
                  }}
                />
              ) : null}
              {filtersEnd}
            </div>
          ) : null}
          {toolbarEnd}
        </div>
        </>
      }
      footer={<PagerFooter page={pagination.page} totalPages={pagination.totalPages} summary={{ from, to, total: pagination.total, noun }} onPageChange={pagination.setPage} />}
    />
  );
}

/** Opções de filtro a partir de uma lista de textos (valor = rótulo). */
export function optionsFrom(labels: readonly string[]): ListFilterOption[] {
  return labels.map((label) => ({ value: label, label }));
}
