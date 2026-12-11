import { Fragment, type MouseEvent, type ReactNode } from "react";
import { Checkbox } from "@ds";
import { cn } from "@ds/lib/cn";
import { Icon } from "@/components/Icon";
import type { DataTableState } from "./TableHead";
import {
  BODY_CELL_CLASS,
  FIXED_CELL_CLASS,
  SELECTED_BACKGROUND,
  STICKY_CELL_BACKGROUND,
  STICKY_CELL_STRIPED_BACKGROUND,
  STRIPE_BACKGROUND,
} from "./tableStyles";
import { MeasureRow } from "./MeasureRow";
import { cellKey } from "./useDataTable";
import type { DataTableColumn, SelectionMode } from "./types";

export interface TableBodyProps<T> {
  table: DataTableState<T>;
  getRowKey: (row: T) => string;
  selection?: SelectionMode;
  renderChildRow?: (row: T) => ReactNode;
  striped: boolean;
  bordered: boolean;
  loading: boolean;
  /** Linha de estado vazio e de carregamento ocupam todas as colunas. */
  columnSpan: number;
  /** Todas as linhas do conjunto: servem para dimensionar as colunas como o DataTables. */
  allRows: readonly T[];
}

function cellContent<T>(column: DataTableColumn<T>, row: T): ReactNode {
  return column.render ? column.render(row) : column.value(row);
}

export function TableBody<T>({
  table,
  getRowKey,
  selection,
  renderChildRow,
  striped,
  bordered,
  loading,
  columnSpan,
  allRows,
}: TableBodyProps<T>) {
  const { visibleColumns, pageRows, selectedRows, selectedCells, expandedRows } = table;
  const isRowSelection = selection === "row-single" || selection === "row-multi";

  if (loading || pageRows.length === 0) {
    return (
      <tbody>
        <tr>
          <td colSpan={columnSpan} className={cn(BODY_CELL_CLASS, "text-center text-ds-ink-muted-80")}>
            {loading ? "Processing..." : table.totalCount === 0 ? "No data available in table" : "No matching records found"}
          </td>
        </tr>
      </tbody>
    );
  }

  const handleCellClick = (event: MouseEvent, key: string) => {
    if (selection === "cell") table.selectCell(key, event.ctrlKey || event.metaKey || event.shiftKey);
  };

  const leadingCount = Number(selection === "checkbox") + Number(renderChildRow !== undefined);

  return (
    <tbody>
      <MeasureRow rows={allRows} columns={visibleColumns} leadingCount={leadingCount} />
      {pageRows.map((row, rowIndex) => {
        const stripe = striped && rowIndex % 2 === 0;
        const rowKey = getRowKey(row);
        const selected = selectedRows.has(rowKey);
        const expanded = expandedRows.has(rowKey);
        return (
          <Fragment key={rowKey}>
            <tr
              aria-selected={selection ? selected : undefined}
              onClick={isRowSelection ? () => table.toggleRowSelection(rowKey) : undefined}
              className={cn(
                "group/row border-b border-ds-hairline",
                stripe && STRIPE_BACKGROUND,
                isRowSelection && "cursor-pointer",
                selected && SELECTED_BACKGROUND,
              )}
            >
              {renderChildRow ? (
                <td className={cn(BODY_CELL_CLASS, "w-[1%]")}>
                  <button
                    type="button"
                    aria-expanded={expanded}
                    aria-label={expanded ? "Hide details" : "Show details"}
                    onClick={() => table.toggleExpanded(rowKey)}
                    className="inline-flex cursor-pointer items-center border-0 bg-transparent p-0 text-ds-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ds-primary-focus"
                  >
                    <Icon name={expanded ? "tabler:circle-minus-filled" : "tabler:circle-plus-filled"} className="size-5" />
                  </button>
                </td>
              ) : null}
              {selection === "checkbox" ? (
                <td className={cn(BODY_CELL_CLASS, "w-[1%]")}>
                  <Checkbox
                    aria-label={`Select row ${rowKey}`}
                    checked={selected}
                    onChange={() => table.toggleRowSelection(rowKey)}
                  />
                </td>
              ) : null}
              {visibleColumns.map((column) => {
                const key = cellKey(rowKey, column.id);
                const cellSelected = selection === "cell" && selectedCells.has(key);
                return (
                  <td
                    key={column.id}
                    onClick={selection === "cell" ? (event) => handleCellClick(event, key) : undefined}
                    className={cn(
                      BODY_CELL_CLASS,
                      bordered && "border-r border-ds-hairline last:border-r-0",
                      column.fixed &&
                        cn(
                          FIXED_CELL_CLASS[column.fixed],
                          stripe ? STICKY_CELL_STRIPED_BACKGROUND : STICKY_CELL_BACKGROUND,
                        ),
                      selection === "cell" && "cursor-pointer",
                      cellSelected && SELECTED_BACKGROUND,
                      column.cellClassName,
                    )}
                  >
                    {cellContent(column, row)}
                  </td>
                );
              })}
            </tr>
            {renderChildRow && expanded ? (
              <tr className="border-b border-ds-hairline">
                <td colSpan={columnSpan} className={cn(BODY_CELL_CLASS, "bg-ds-canvas")}>
                  {renderChildRow(row)}
                </td>
              </tr>
            ) : null}
          </Fragment>
        );
      })}
    </tbody>
  );
}
