import { cn } from "@ds/lib/cn";
import { Icon } from "@/components/Icon";
import { Checkbox } from "@ds";
import { compactControlClass } from "./controls";
import type { ReactNode } from "react";
import { FIXED_HEADER_CLASS, HEADER_CELL_CLASS } from "./tableStyles";
import type { useDataTable } from "./useDataTable";
import type { DataTableColumn, HeaderGroup, SelectionMode, SortDirection } from "./types";

export type DataTableState<T> = ReturnType<typeof useDataTable<T>>;

export interface TableHeadProps<T> {
  table: DataTableState<T>;
  selection?: SelectionMode;
  hasChildRows: boolean;
  columnSearch: boolean;
  headerGroups?: readonly HeaderGroup[];
  stickyTop?: string;
  bordered: boolean;
}

/** Opacidade dos chevrons de ordenação do DataTables: seta ativa 0.6, a outra 0.25. */
const SORT_ACTIVE_OPACITY = "opacity-60";
const SORT_INACTIVE_OPACITY = "opacity-25";

/** Indicador de ordenação do DataTables: coluna de 12×20px com chevrons ▲▼ de 14px sobrepostos ao centro. */
function SortGlyph({ direction }: { direction: SortDirection | null }) {
  const descending = direction === "desc";
  const upOpacity = descending ? SORT_INACTIVE_OPACITY : SORT_ACTIVE_OPACITY;
  const downOpacity = descending ? SORT_ACTIVE_OPACITY : SORT_INACTIVE_OPACITY;
  return (
    <span
      aria-hidden
      className={cn("relative h-5 w-3 shrink-0 text-ds-ink", direction === null && "opacity-0 group-hover/th:opacity-100")}
    >
      <Icon name="tabler:chevron-up" className={cn("absolute bottom-1/2 left-1/2 size-3.5 -translate-x-1/2", upOpacity)} />
      <Icon name="tabler:chevron-down" className={cn("absolute top-1/2 left-1/2 size-3.5 -translate-x-1/2", downOpacity)} />
    </span>
  );
}

function ariaSort(direction: SortDirection | null): "ascending" | "descending" | "none" {
  if (direction === null) return "none";
  return direction === "asc" ? "ascending" : "descending";
}

/** Células vazias de apoio (controle de linha filha / checkbox) à esquerda do cabeçalho. */
function LeadingHeaderCell({ stickyClass, children }: { stickyClass: string; children?: ReactNode }) {
  return <th scope="col" className={cn(HEADER_CELL_CLASS, "w-[1%]", stickyClass)}>{children}</th>;
}

export function TableHead<T>({
  table,
  selection,
  hasChildRows,
  columnSearch,
  headerGroups,
  stickyTop,
  bordered,
}: TableHeadProps<T>) {
  const { visibleColumns, sort, toggleSort } = table;
  const stickyStyle = stickyTop === undefined ? undefined : { top: stickyTop };
  const stickyClass = stickyTop === undefined ? "" : "sticky z-10 bg-ds-canvas";
  const hasCheckbox = selection === "checkbox";
  const leadingCount = Number(hasCheckbox) + Number(hasChildRows);
  const borderClass = bordered ? "border-r border-ds-hairline last:border-r-0" : "";

  const renderHeaderCell = (column: DataTableColumn<T>) => {
    const direction = sort?.columnId === column.id ? sort.direction : null;
    const sortable = column.sortable ?? true;
    const fixedClass = column.fixed ? FIXED_HEADER_CLASS[column.fixed] : "";
    return (
      <th
        key={column.id}
        scope="col"
        aria-sort={sortable ? ariaSort(direction) : undefined}
        style={stickyStyle}
        className={cn(HEADER_CELL_CLASS, "group/th", borderClass, stickyClass, fixedClass, column.headerClassName)}
      >
        {sortable ? (
          <button
            type="button"
            onClick={() => toggleSort(column.id)}
            className="flex min-h-5 w-full cursor-pointer items-center justify-between gap-1 border-0 bg-transparent p-0 text-left font-[inherit] text-[length:inherit] font-bold uppercase text-inherit focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ds-primary-focus"
          >
            <span>{column.header}</span>
            <SortGlyph direction={direction} />
          </button>
        ) : (
          column.header
        )}
      </th>
    );
  };

  return (
    <thead className="border-b border-ds-hairline">
      {headerGroups ? (
        <tr className="border-b border-ds-hairline">
          {headerGroups.map((group) => (
            <th
              key={group.label}
              scope="colgroup"
              colSpan={group.span}
              className={cn(HEADER_CELL_CLASS, borderClass)}
            >
              {group.label}
            </th>
          ))}
        </tr>
      ) : null}
      <tr>
        {hasChildRows ? <LeadingHeaderCell stickyClass={stickyClass} /> : null}
        {hasCheckbox ? (
          <LeadingHeaderCell stickyClass={stickyClass}>
            <Checkbox
              aria-label="Select all rows"
              checked={table.allFilteredSelected}
              onChange={table.toggleAllSelected}
            />
          </LeadingHeaderCell>
        ) : null}
        {visibleColumns.map(renderHeaderCell)}
      </tr>
      {columnSearch ? (
        <tr className="border-t border-ds-hairline">
          {leadingCount > 0 ? <th aria-hidden /> : null}
          {visibleColumns.map((column) => (
            <th key={column.id} className="px-2 py-2.5 font-normal first:pl-4.5">
              <input
                type="text"
                aria-label={`Filter ${column.header}`}
                placeholder={column.header}
                value={table.columnFilters[column.id] ?? ""}
                onChange={(event) => table.setColumnFilter(column.id, event.target.value)}
                className={cn(compactControlClass, "w-full min-w-0 bg-ds-canvas-parchment font-normal normal-case")}
              />
            </th>
          ))}
        </tr>
      ) : null}
    </thead>
  );
}
