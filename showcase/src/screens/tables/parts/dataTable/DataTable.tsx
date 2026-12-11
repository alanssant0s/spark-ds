import type { ReactNode } from "react";
import { cn } from "@ds/lib/cn";
import { DataTablePager } from "./DataTablePager";
import { LengthSelect, SearchBox, TableInfo } from "./controls";
import { TableBody } from "./TableBody";
import { TableHead } from "./TableHead";
import { useDataTable } from "./useDataTable";
import {
  type DataTableApi,
  type DataTableColumn,
  type HeaderGroup,
  type SelectionMode,
  type SortState,
  type ToolbarSlot,
} from "./types";

const DEFAULT_LENGTH_MENU: readonly number[] = [10, 25, 50, 100];
const DEFAULT_ENTITY_LABEL = "entries";

export interface DataTableProps<T> {
  rows: readonly T[];
  columns: readonly DataTableColumn<T>[];
  getRowKey: (row: T) => string;
  /** Substantivo usado em "entries per page" e "of N entries". */
  entityLabel?: string;
  appearance?: "striped" | "bordered" | "plain";
  pageSize?: number;
  lengthMenu?: readonly number[];
  /** `false` mostra todas as linhas, sem seletor de tamanho nem paginação. */
  paging?: boolean;
  /** Mostra o seletor "N entries per page" (exige `paging`). */
  showLength?: boolean;
  lengthPlacement?: "top" | "bottom";
  showSearch?: boolean;
  showInfo?: boolean;
  defaultSort?: SortState | null;
  rowFilter?: (row: T) => boolean;
  selection?: SelectionMode;
  renderChildRow?: (row: T) => ReactNode;
  columnSearch?: boolean;
  headerGroups?: readonly HeaderGroup[];
  /** Altura máxima (px) da área rolável: o cabeçalho fica fixo no topo dela. */
  scrollHeight?: number;
  /** Rolagem horizontal com largura natural das colunas. */
  scrollX?: boolean;
  /** Cabeçalho fixo à janela, abaixo da barra superior (`fixedHeader`). */
  stickyHeaderTop?: string;
  loading?: boolean;
  /** Slot à esquerda da linha de busca (botões, filtros, menu de colunas). */
  toolbarStart?: ToolbarSlot<T>;
  className?: string;
}

function resolveSlot<T>(slot: ToolbarSlot<T> | undefined, api: DataTableApi<T>): ReactNode {
  return typeof slot === "function" ? slot(api) : slot;
}

function selectionSummary(rows: number, cells: number): string | undefined {
  if (rows > 0) return `${rows} ${rows === 1 ? "row" : "rows"} selected`;
  if (cells > 0) return `${cells} ${cells === 1 ? "cell" : "cells"} selected`;
  return undefined;
}

/**
 * Tabela cliente no estilo DataTables do Spark: busca, tamanho de página, ordenação,
 * paginação, seleção, colunas visíveis, linhas filhas e filtros por coluna.
 */
export function DataTable<T>({
  rows,
  columns,
  getRowKey,
  entityLabel = DEFAULT_ENTITY_LABEL,
  appearance = "striped",
  pageSize,
  lengthMenu = DEFAULT_LENGTH_MENU,
  paging = true,
  showLength = true,
  lengthPlacement = "top",
  showSearch = true,
  showInfo = true,
  defaultSort,
  rowFilter,
  selection,
  renderChildRow,
  columnSearch = false,
  headerGroups,
  scrollHeight,
  scrollX = false,
  stickyHeaderTop,
  loading = false,
  toolbarStart,
  className,
}: DataTableProps<T>) {
  const table = useDataTable({ rows, columns, getRowKey, pageSize, paging, defaultSort, rowFilter, selection });
  const striped = appearance === "striped";
  const bordered = appearance === "bordered";
  const hasChildRows = renderChildRow !== undefined;
  const leadingColumns = Number(hasChildRows) + Number(selection === "checkbox");
  const columnSpan = table.visibleColumns.length + leadingColumns;
  const scrollsInside = scrollHeight !== undefined || scrollX;

  const pageEnd = Math.min(table.startIndex + table.pageRows.length, table.filteredCount);
  const lengthControl =
    paging && showLength ? (
      <LengthSelect value={table.pageSize} options={lengthMenu} entityLabel={entityLabel} onChange={table.setPageSize} />
    ) : null;
  const showLengthAtTop = lengthPlacement === "top";
  const hasTopRow = (showLengthAtTop && lengthControl !== null) || toolbarStart !== undefined || showSearch;
  const emphasizeInfo = entityLabel !== DEFAULT_ENTITY_LABEL;

  return (
    <div className={cn("flex min-w-0 flex-col", className)}>
      {hasTopRow ? (
        <div className="mb-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-3">
            {showLengthAtTop ? lengthControl : null}
            {resolveSlot(toolbarStart, table.api)}
          </div>
          {showSearch ? <SearchBox value={table.search} onChange={table.setSearch} /> : null}
        </div>
      ) : null}

      <div
        className={cn("relative w-full", scrollsInside ? "overflow-auto" : stickyHeaderTop ? "overflow-x-clip" : "overflow-x-auto")}
        style={scrollHeight === undefined ? undefined : { maxHeight: scrollHeight }}
        aria-busy={loading}
      >
        <table className={cn("w-full border-collapse", scrollX && "min-w-max whitespace-nowrap")}>
          <TableHead
            table={table}
            selection={selection}
            hasChildRows={hasChildRows}
            columnSearch={columnSearch}
            headerGroups={headerGroups}
            stickyTop={scrollHeight !== undefined ? "0" : stickyHeaderTop}
            bordered={bordered}
          />
          <TableBody
            table={table}
            getRowKey={getRowKey}
            selection={selection}
            renderChildRow={renderChildRow}
            striped={striped}
            bordered={bordered}
            loading={loading}
            columnSpan={columnSpan}
            allRows={rows}
          />
        </table>
      </div>

      {showInfo || paging ? (
        <div className="mt-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          {showInfo ? (
            <TableInfo
              start={table.startIndex}
              end={pageEnd}
              total={table.totalCount}
              filteredTotal={table.filteredCount}
              entityLabel={entityLabel}
              emphasize={emphasizeInfo}
              selectionSummary={selectionSummary(table.selectedRows.size, table.selectedCells.size)}
            />
          ) : (
            (!showLengthAtTop && lengthControl) || <span />
          )}
          {paging ? (
            <DataTablePager page={table.page} pageCount={table.pageCount} onPageChange={table.setPageIndex} />
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
