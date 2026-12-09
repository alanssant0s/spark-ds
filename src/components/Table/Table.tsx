import type { ReactNode } from "react";
import { cn } from "../../lib/cn";
import { Text } from "../Text";

export type TableColumnAlign = "left" | "center" | "right";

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
  /** `card` (default) is a standalone panel; `flush` nests inside another surface. */
  appearance?: "card" | "flush";
};

const alignClass: Record<TableColumnAlign, string> = {
  left: "text-left",
  center: "text-center",
  right: "text-right",
};

const densityCell: Record<TableDensity, string> = {
  comfortable: "px-5 py-4",
  compact: "px-4 py-2.5",
  dense: "px-4 py-2",
};

const densityHead: Record<TableDensity, string> = {
  comfortable: "px-5 py-3.5",
  compact: "px-4 py-2.5",
  dense: "px-4 py-2",
};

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
  appearance = "card",
}: TableProps<T>) {
  if (rows.length === 0 && empty) {
    return <>{empty}</>;
  }

  const resolvedFooter =
    footerLabel === false
      ? null
      : footerLabel ??
        (rows.length === 1 ? "1 item" : `${rows.length} itens`);

  return (
    <div
      className={cn(
        "overflow-hidden bg-ds-canvas",
        appearance === "card" &&
          "rounded-ds-lg border border-ds-hairline shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_rgba(0,0,0,0.04)]",
        appearance === "flush" && "rounded-ds-lg border border-ds-hairline",
        className,
      )}
    >
      {toolbar ? (
        <div
          className={cn(
            "border-b border-ds-hairline bg-ds-surface-pearl/60",
            density === "dense" ? "px-3 py-2 md:px-4" : "px-4 py-3 md:px-5",
          )}
        >
          {toolbar}
        </div>
      ) : null}

      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] border-collapse text-left">
          <thead>
            <tr className="border-b border-ds-hairline bg-ds-canvas-parchment/90">
              {columns.map((column) => (
                <th
                  key={column.key}
                  scope="col"
                  style={column.width ? { width: column.width } : undefined}
                  className={cn(
                    densityHead[density],
                    alignClass[column.align ?? "left"],
                    column.className,
                    stickyClass(column.sticky),
                    column.sticky && "bg-ds-canvas-parchment/95",
                  )}
                >
                  <span className="font-ds-text text-[11px] font-semibold tracking-[0.08em] text-ds-ink-muted-48 uppercase">
                    {column.header}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, index) => {
              const key = rowKey(row);
              const selected = selectedKey !== undefined && selectedKey === key;
              const clickable = Boolean(onRowClick);
              const rowBg =
                selected
                  ? "bg-ds-primary/[0.06]"
                  : index % 2 === 1
                    ? "bg-ds-surface-pearl/35"
                    : "bg-ds-canvas";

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

      {resolvedFooter ? (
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
