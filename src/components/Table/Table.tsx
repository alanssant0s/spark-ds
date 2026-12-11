import { useMemo, useState, type ReactNode } from "react";
import { cn } from "../../lib/cn";
import { Text } from "../Text";

export type TableColumnAlign = "left" | "center" | "right";
export type TableSortDirection = "asc" | "desc";

export type TableSortState = {
  key: string;
  direction: TableSortDirection;
};

export type TableColumn<T> = {
  key: string;
  header: string;
  render: (row: T) => ReactNode;
  className?: string;
  align?: TableColumnAlign;
  /** Emphasizes the primary identity cell (slightly stronger type). */
  primary?: boolean;
  /** CSS width hint, e.g. "12rem" or "20%". */
  width?: string;
  /** Sticky action / identity column for dense operational tables. */
  sticky?: "left" | "right";
  /** Enables header click sorting for this column. */
  sortable?: boolean;
  /** Value used when sorting; required for reliable non-string cells. */
  sortValue?: (row: T) => string | number | boolean | null | undefined;
};

export type TableDensity = "comfortable" | "compact" | "dense";

export type TableProps<T> = {
  columns: TableColumn<T>[];
  rows: T[];
  rowKey: (row: T) => string;
  onRowClick?: (row: T) => void;
  className?: string;
  empty?: ReactNode;
  density?: TableDensity;
  selectedKey?: string;
  /** Optional strip above the grid (search, filters, actions). */
  toolbar?: ReactNode;
  /** Footer label; defaults to "{n} itens" when rows exist. */
  footerLabel?: string | false;
  /** Substitui a faixa padrão do rodapé. */
  footer?: ReactNode;
  /** `card` (default) is a standalone panel; `flush` nests inside another surface. */
  appearance?: "card" | "flush";
  /** `false` mantém cada célula em uma linha e rola na horizontal (tabelas largas dentro de cartões). */
  wrap?: boolean;
  /** Controlled sort state. */
  sort?: TableSortState | null;
  /** Uncontrolled initial sort. */
  defaultSort?: TableSortState | null;
  onSortChange?: (sort: TableSortState | null) => void;
};

const alignClass: Record<TableColumnAlign, string> = {
  left: "text-left",
  center: "text-center",
  right: "text-right",
};

/**
 * Spark: células `12px 10px`; cabeçalho `8px`. A primeira coluna tem 18px à
 * esquerda e a última 18px à direita, para a tabela respirar nas bordas do card.
 */
const densityCell: Record<TableDensity, string> = {
  comfortable: "px-2.5 py-3.5 first:pl-4.5 last:pr-4.5",
  compact: "px-2.5 py-3 first:pl-4.5 last:pr-4.5",
  dense: "px-2.5 py-2 first:pl-4.5 last:pr-4.5",
};

const densityHead: Record<TableDensity, string> = {
  comfortable: "p-2 first:pl-4.5 last:pr-4.5",
  compact: "p-2 first:pl-4.5 last:pr-4.5",
  dense: "p-1.5 first:pl-4.5 last:pr-4.5",
};

const headTextClass = "font-ds-text text-[11px] leading-normal font-bold text-ds-ink uppercase";

function stickyClass(sticky: "left" | "right" | undefined) {
  if (!sticky) return undefined;
  return cn(
    "sticky z-[1] bg-inherit",
    sticky === "right" &&
      "right-0 shadow-[-6px_0_12px_rgba(0,0,0,0.06)]",
    sticky === "left" &&
      "left-0 shadow-[6px_0_12px_rgba(0,0,0,0.06)]",
  );
}

function compareSortValues(
  a: string | number | boolean | null | undefined,
  b: string | number | boolean | null | undefined,
): number {
  if (a == null && b == null) return 0;
  if (a == null) return 1;
  if (b == null) return -1;

  if (typeof a === "number" && typeof b === "number") return a - b;
  if (typeof a === "boolean" && typeof b === "boolean") {
    return Number(a) - Number(b);
  }

  return String(a).localeCompare(String(b), "pt-BR", {
    numeric: true,
    sensitivity: "base",
  });
}

/** Ícone `arrows-sort` do Tabler (13px), como no cabeçalho ordenável do Spark. */
function SortGlyph({
  direction,
  active,
}: {
  direction: TableSortDirection | null;
  active: boolean;
}) {
  const dim = "opacity-40";
  return (
    <svg
      viewBox="0 0 24 24"
      width="13"
      height="13"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={cn("ml-1 inline-block align-text-bottom", active ? "text-ds-primary" : "text-ds-ink-muted-80")}
    >
      <path d="m3 9 4-4 4 4M7 5v14" className={active && direction === "desc" ? dim : undefined} />
      <path d="m21 15-4 4-4-4m4 4V5" className={active && direction === "asc" ? dim : undefined} />
    </svg>
  );
}

export function Table<T>({
  columns,
  rows,
  rowKey,
  onRowClick,
  className,
  empty,
  density = "comfortable",
  selectedKey,
  toolbar,
  footerLabel,
  footer,
  appearance = "card",
  wrap = true,
  sort: sortControlled,
  defaultSort = null,
  onSortChange,
}: TableProps<T>) {
  const [sortUncontrolled, setSortUncontrolled] = useState<TableSortState | null>(
    defaultSort,
  );
  const sort = sortControlled !== undefined ? sortControlled : sortUncontrolled;

  const setSort = (next: TableSortState | null) => {
    if (sortControlled === undefined) setSortUncontrolled(next);
    onSortChange?.(next);
  };

  const sortedRows = useMemo(() => {
    if (!sort) return rows;
    const column = columns.find((item) => item.key === sort.key);
    if (!column?.sortable) return rows;

    const copy = [...rows];
    copy.sort((left, right) => {
      const leftValue = column.sortValue
        ? column.sortValue(left)
        : undefined;
      const rightValue = column.sortValue
        ? column.sortValue(right)
        : undefined;
      const result = compareSortValues(leftValue, rightValue);
      return sort.direction === "asc" ? result : -result;
    });
    return copy;
  }, [columns, rows, sort]);

  if (rows.length === 0 && empty) {
    return <>{empty}</>;
  }

  const resolvedFooter =
    footerLabel === false
      ? null
      : footerLabel ??
        (sortedRows.length === 1 ? "1 item" : `${sortedRows.length} itens`);

  const toggleSort = (column: TableColumn<T>) => {
    if (!column.sortable) return;
    if (!sort || sort.key !== column.key) {
      setSort({ key: column.key, direction: "asc" });
      return;
    }
    if (sort.direction === "asc") {
      setSort({ key: column.key, direction: "desc" });
      return;
    }
    setSort(null);
  };

  return (
    <div
      className={cn(
        "min-w-0 max-w-full overflow-hidden bg-ds-canvas",
        appearance === "card" &&
          "rounded-ds-xs shadow-[var(--shadow-ds-product)]",
        appearance === "flush" && "rounded-ds-lg border border-ds-hairline",
        className,
      )}
    >
      {toolbar ? (
        <div
          className={cn(
            "bg-ds-canvas px-5",
            density === "dense" ? "py-2" : "pt-3.75 pb-4",
          )}
        >
          {toolbar}
        </div>
      ) : null}

      <div className="w-full min-w-0 overflow-x-auto">
        <table className={cn("w-full border-collapse text-left", !wrap && "whitespace-nowrap")}>
          <thead>
            <tr className="border-b border-dashed border-ds-hairline bg-ds-surface-pearl/30">
              {columns.map((column) => {
                const active = sort?.key === column.key;
                const direction = active ? sort.direction : null;
                const ariaSort = !column.sortable
                  ? undefined
                  : active
                    ? direction === "asc"
                      ? "ascending"
                      : "descending"
                    : "none";

                return (
                  <th
                    key={column.key}
                    scope="col"
                    aria-sort={ariaSort}
                    style={column.width ? { width: column.width } : undefined}
                    className={cn(
                      densityHead[density],
                      alignClass[column.align ?? "left"],
                      column.className,
                      stickyClass(column.sticky),
                      column.sticky && "bg-ds-canvas-parchment/95",
                    )}
                  >
                    {column.sortable ? (
                      <button
                        type="button"
                        onClick={() => toggleSort(column)}
                        className={cn(
                          "max-w-full cursor-pointer appearance-none border-0 bg-transparent p-0 text-left transition-colors",
                          headTextClass,
                          "hover:text-ds-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ds-primary",
                          (column.align ?? "left") === "right" && "ml-auto text-right",
                          (column.align ?? "left") === "center" && "mx-auto text-center",
                        )}
                      >
                        {column.header}
                        <SortGlyph direction={direction} active={Boolean(active)} />
                      </button>
                    ) : (
                      <span className={headTextClass}>
                        {column.header}
                      </span>
                    )}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {sortedRows.map((row) => {
              const key = rowKey(row);
              const selected = selectedKey !== undefined && selectedKey === key;
              const clickable = Boolean(onRowClick);
              const rowBg = selected ? "bg-ds-primary/[0.06]" : "bg-ds-canvas";

              return (
                <tr
                  key={key}
                  tabIndex={clickable ? 0 : undefined}
                  onClick={clickable ? () => onRowClick?.(row) : undefined}
                  onKeyDown={
                    clickable
                      ? (event) => {
                          if (event.key === "Enter" || event.key === " ") {
                            event.preventDefault();
                            onRowClick?.(row);
                          }
                        }
                      : undefined
                  }
                  className={cn(
                    "border-b border-ds-hairline/80 transition-colors duration-150 last:border-b-0",
                    rowBg,
                    clickable &&
                      "cursor-pointer hover:bg-ds-surface-pearl focus-visible:bg-ds-surface-pearl focus-visible:outline-none",
                    selected && "hover:bg-ds-primary/[0.09]",
                  )}
                >
                  {columns.map((column) => (
                    <td
                      key={column.key}
                      className={cn(
                        densityCell[density],
                        alignClass[column.align ?? "left"],
                        column.primary && "font-medium",
                        column.className,
                        stickyClass(column.sticky),
                        column.sticky && rowBg,
                      )}
                    >
                      {column.render(row)}
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {footer ? (
        <div className={cn("border-t border-ds-hairline bg-ds-canvas", density === "dense" ? "px-4 py-3" : "px-5 py-3")}>
          {footer}
        </div>
      ) : resolvedFooter ? (
        <div
          className={cn(
            "flex items-center justify-between gap-3 border-t border-ds-hairline bg-ds-canvas-parchment/50",
            density === "dense" ? "px-4 py-2" : "px-5 py-2.5",
          )}
        >
          <Text variant="fine-print" tone="muted-48">
            {resolvedFooter}
          </Text>
        </div>
      ) : null}
    </div>
  );
}
