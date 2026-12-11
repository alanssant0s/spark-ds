import { useMemo, useState, type ReactNode } from "react";
import { cn, Checkbox, Select, Table, Text, TextField, type SelectOption, type TableColumn } from "@ds";
import { Icon } from "@/components/Icon";
import { useClientPagination } from "@/lib/useClientPagination";
import { ListFooter } from "./ListFooter";
import { RowActions } from "./RowActions";
import { ToneButton, type ToneButtonProps, type ToneButtonShape } from "./ToneButton";

const DEFAULT_PAGE_SIZE_OPTIONS: readonly number[] = [5, 10, 15, 20];
const ALL = "";
/** Coluna que encolhe ao conteúdo (`w-[1%]` do Paces). */
const SHRINK_COLUMN_WIDTH = "1%";
/** O `th` herda 14px/21px e o strut deixa o cabeçalho 3px mais alto que o original (34.5px); ver Pedidos ao DS. */
const HEAD_STRUT_FIX = "[&_th]:text-[11px] [&_th]:leading-normal";
/** 18px de borda + checkbox de 18px + 10px de respiro (Paces: `td` de 46px). */
const CHECKBOX_COLUMN_WIDTH = "2.875rem";
/** Células sem quebra e texto de 14px; o padding (12/10, bordas 18) vem do `density="compact"` do Table. */
const CELL_CLASS = "font-ds-text text-ds-caption";

export type ListFilter<T> = {
  id: string;
  /** Texto do item "todos" (ex.: `Status`, `Category`). */
  label: string;
  options: readonly SelectOption[];
  /** Linha passa no filtro quando o valor escolhido não é "todos". */
  matches: (row: T, value: string) => boolean;
  /** Classe de largura do Select. */
  width?: string;
};

export type ListAddAction = {
  label?: string;
  /** Ícone Iconify; padrão `tabler:plus`. */
  icon?: string;
  tone: ToneButtonProps["tone"];
  /** Botão só com ícone (lista de invoices e API keys). */
  shape?: ToneButtonShape;
  /** `end` põe o botão como terceiro item da barra, colado à direita (Promo); padrão `start`. */
  placement?: "start" | "end";
  onClick: () => void;
};

export type FinanceListCardProps<T> = {
  rows: T[];
  rowKey: (row: T) => string;
  /** Rótulo curto do registro para `aria-label` (ex.: `#EXP-1023`). */
  rowLabel: (row: T) => string;
  columns: TableColumn<T>[];
  searchPlaceholder: string;
  searchText: (row: T) => string;
  /** Substantivo do rodapé: `Showing 1 to 8 of 10 {noun}`. */
  noun: string;
  filters?: ListFilter<T>[];
  addAction?: ListAddAction;
  defaultPageSize?: number;
  pageSizeOptions?: readonly number[];
  /** Sem "ver" nas ações (categorias). */
  hideViewAction?: boolean;
  /** Alinhamento da coluna Actions (`text-center` na maioria, `text-end` em categorias). */
  actionsAlign?: "center" | "right";
  /** Coluna Actions encolhe ao conteúdo (`w-[1%]`); invoices e API keys deixam livre. */
  shrinkActions?: boolean;
  onViewRow?: (row: T) => void;
  onEditRow?: (row: T) => void;
  /** Remove as linhas excluídas (individual ou em lote). */
  onDeleteRows: (keys: string[]) => void;
  /** Conteúdo extra à esquerda da barra (raro). */
  toolbarExtra?: ReactNode;
};

function pageSizeSelectOptions(options: readonly number[], current: number): SelectOption[] {
  const sizes = Array.from(new Set([...options, current])).sort((a, b) => a - b);
  return sizes.map((size) => ({ value: String(size), label: String(size) }));
}

/**
 * Cartão de lista do Paces: busca + ação de adicionar + "Delete" em lote, filtros e tamanho de página,
 * tabela com seleção e ações de linha, e rodapé com contagem do substantivo da página.
 * Mesma estrutura do `DataTableCard`, mas com rodapé e tamanho de página configuráveis.
 */
export function FinanceListCard<T>({
  rows,
  rowKey,
  rowLabel,
  columns,
  searchPlaceholder,
  searchText,
  noun,
  filters = [],
  addAction,
  defaultPageSize = 8,
  pageSizeOptions = DEFAULT_PAGE_SIZE_OPTIONS,
  hideViewAction = false,
  actionsAlign = "center",
  shrinkActions = true,
  onViewRow,
  onEditRow,
  onDeleteRows,
  toolbarExtra,
}: FinanceListCardProps<T>) {
  const [query, setQuery] = useState("");
  const [filterValues, setFilterValues] = useState<Record<string, string>>({});
  const [pageSize, setPageSize] = useState(defaultPageSize);
  const [selected, setSelected] = useState<ReadonlySet<string>>(new Set());

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return rows.filter((row) => {
      const passesFilters = filters.every((filter) => {
        const value = filterValues[filter.id] ?? ALL;
        return value === ALL || filter.matches(row, value);
      });
      return passesFilters && (!needle || searchText(row).toLowerCase().includes(needle));
    });
  }, [rows, query, filters, filterValues, searchText]);

  const pagination = useClientPagination(filtered, pageSize);

  const toggleSelected = (key: string, checked: boolean) =>
    setSelected((current) => {
      const next = new Set(current);
      if (checked) next.add(key);
      else next.delete(key);
      return next;
    });

  const deleteKeys = (keys: string[]) => {
    onDeleteRows(keys);
    setSelected((current) => new Set([...current].filter((key) => !keys.includes(key))));
  };

  const allColumns: TableColumn<T>[] = [
    {
      key: "__select",
      header: "",
      width: CHECKBOX_COLUMN_WIDTH,
      className: CELL_CLASS,
      render: (row) => (
        <Checkbox
          aria-label={`Select ${rowLabel(row)}`}
          checked={selected.has(rowKey(row))}
          onChange={(event) => toggleSelected(rowKey(row), event.target.checked)}
        />
      ),
    },
    ...columns.map((column) => ({ ...column, className: cn(CELL_CLASS, column.className) })),
    {
      key: "__actions",
      header: "Actions",
      align: actionsAlign,
      width: shrinkActions ? SHRINK_COLUMN_WIDTH : undefined,
      className: CELL_CLASS,
      render: (row) => (
        <RowActions
          subject={rowLabel(row)}
          hideView={hideViewAction}
          onView={onViewRow ? () => onViewRow(row) : undefined}
          onEdit={onEditRow ? () => onEditRow(row) : undefined}
          onDelete={() => deleteKeys([rowKey(row)])}
        />
      ),
    },
  ];

  const from = pagination.total === 0 ? 0 : (pagination.page - 1) * pageSize + 1;
  const to = from === 0 ? 0 : from + pagination.pageRows.length - 1;

  const addButton = addAction ? (
            <ToneButton
              tone={addAction.tone}
              shape={addAction.shape}
              icon={addAction.icon ?? "tabler:plus"}
              aria-label={addAction.shape && addAction.shape !== "text" ? (addAction.label ?? "Add") : undefined}
              onClick={addAction.onClick}
            >
              {addAction.shape && addAction.shape !== "text" ? null : addAction.label}
            </ToneButton>
  ) : null;

  return (
    <Table
      density="compact"
      className={HEAD_STRUT_FIX}
      columns={allColumns}
      rows={pagination.pageRows}
      rowKey={rowKey}
      footerLabel={false}
      empty={
        <Text variant="body" tone="muted-48" className="block rounded-ds-lg border border-ds-hairline bg-ds-canvas p-8 text-center">
          No {noun} match your filters.
        </Text>
      }
      toolbar={
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
          <TextField
            size="sm"
            value={query}
            placeholder={searchPlaceholder}
            aria-label={searchPlaceholder}
            leading={<Icon name="tabler:search" className="size-4" />}
            className="w-full sm:w-52"
            onChange={(event) => {
              setQuery(event.target.value);
              pagination.setPage(1);
            }}
          />
          {addAction?.placement === "end" ? null : addButton}
          {selected.size > 0 ? (
            <ToneButton tone="danger" onClick={() => deleteKeys([...selected])}>
              Delete
            </ToneButton>
          ) : null}
          {toolbarExtra}
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            {filters.length > 0 ? <span className="mr-2.5 font-ds-text text-ds-caption font-semibold">Filter By:</span> : null}
            {filters.map((filter) => (
              <Select
                key={filter.id}
                size="sm"
                aria-label={filter.label}
                value={filterValues[filter.id] ?? ALL}
                className={filter.width ?? "w-33.25"}
                options={[{ value: ALL, label: filter.label }, ...filter.options]}
                onValueChange={(value) => {
                  setFilterValues((current) => ({ ...current, [filter.id]: value }));
                  pagination.setPage(1);
                }}
              />
            ))}
            <Select
              size="sm"
              aria-label="Rows per page"
              value={String(pageSize)}
              className="w-17"
              options={pageSizeSelectOptions(pageSizeOptions, defaultPageSize)}
              onValueChange={(value) => {
                setPageSize(Number(value));
                pagination.setPage(1);
              }}
            />
          </div>
          {addAction?.placement === "end" ? addButton : null}
        </div>
      }
      footer={<ListFooter from={from} to={to} total={pagination.total} noun={noun} page={pagination.page} totalPages={pagination.totalPages} onPageChange={pagination.setPage} />}
    />
  );
}
