import { Checkbox } from "@ds";
import { cn } from "@ds/lib/cn";
import { Icon } from "@/components/Icon";
import type { CatalogProduct } from "@/data/tables/catalogProducts";
import type { DataTableColumn } from "../dataTable/types";
import type { ProductCatalog } from "./useProductCatalog";
import type { CatalogConfig } from "./types";

const HEAD_BASE =
  "p-2 align-middle font-ds-text text-[11px] leading-normal font-bold uppercase text-ds-ink first:pl-4.5";
const HEAD_CELL = `${HEAD_BASE} text-left`;
const BODY_CELL = "px-2.5 py-3 text-left align-middle font-ds-text text-ds-body text-ds-body first:pl-4.5";
const SELECT_CELL = "w-[1%] py-3 pr-2.5 pl-4.5";
const ACTIONS_CELL = "w-[1%] py-3 pr-4.5 pl-2";
const ROW_ACTION_BUTTON =
  "inline-flex size-7.5 cursor-pointer items-center justify-center rounded-ds-full border-0 bg-ds-surface-pearl text-ds-ink transition-colors hover:text-ds-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ds-primary-focus";
const DELETE_BUTTON =
  "inline-flex size-7.5 cursor-pointer items-center justify-center rounded-ds-full border-0 bg-ds-danger text-white transition-colors hover:bg-ds-danger/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ds-primary-focus";

function SortableHeader({
  column,
  onSort,
}: {
  column: DataTableColumn<CatalogProduct>;
  onSort: (columnId: string) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onSort(column.id)}
      className="inline-flex cursor-pointer items-center gap-1 border-0 bg-transparent p-0 font-[inherit] text-[length:inherit] font-semibold uppercase text-inherit focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ds-primary-focus"
    >
      {column.header}
      <Icon name="tabler:arrows-sort" className="size-3 text-ds-ink-muted-48" />
    </button>
  );
}

function RowActions({ product, deletable, onDelete }: { product: CatalogProduct; deletable: boolean; onDelete: () => void }) {
  return (
    <div className="flex justify-center gap-1.5">
      <button type="button" aria-label={`View ${product.name}`} className={ROW_ACTION_BUTTON}>
        <Icon name="tabler:eye" className="size-4" />
      </button>
      <button type="button" aria-label={`Edit ${product.name}`} className={ROW_ACTION_BUTTON}>
        <Icon name="tabler:edit" className="size-4" />
      </button>
      <button
        type="button"
        aria-label={`Delete ${product.name}`}
        className={deletable ? DELETE_BUTTON : ROW_ACTION_BUTTON}
        onClick={deletable ? onDelete : undefined}
      >
        <Icon name="tabler:trash" className="size-4" />
      </button>
    </div>
  );
}

export interface CatalogTableProps {
  catalog: ProductCatalog;
  config: CatalogConfig;
}

/** Tabela de produtos do catálogo: seleção, ordenação por cabeçalho e ações por linha. */
export function CatalogTable({ catalog, config }: CatalogTableProps) {
  const { table, pageFullySelected, toggleSelectPage, deleteProducts } = catalog;
  const { visibleColumns, pageRows, sort, toggleSort, selectedRows, toggleRowSelection } = table;

  return (
    <div className="relative w-full overflow-auto">
      <table className="w-full border-collapse">
        <thead>
          <tr className="border-b border-ds-surface-pearl bg-ds-surface-pearl/15">
            {config.selectable ? (
              <th scope="col" className={SELECT_CELL}>
                <Checkbox aria-label="Select all products" checked={pageFullySelected} onChange={toggleSelectPage} />
              </th>
            ) : null}
            {visibleColumns.map((column) => {
              const direction = sort?.columnId === column.id ? sort.direction : undefined;
              const sortable = column.sortable ?? true;
              return (
                <th
                  key={column.id}
                  scope="col"
                  aria-sort={sortable ? (direction === "asc" ? "ascending" : direction === "desc" ? "descending" : "none") : undefined}
                  className={HEAD_CELL}
                >
                  {sortable ? <SortableHeader column={column} onSort={toggleSort} /> : column.header}
                </th>
              );
            })}
            <th scope="col" className={cn(ACTIONS_CELL, HEAD_BASE, "text-center")}>
              Actions
            </th>
          </tr>
        </thead>
        <tbody>
          {pageRows.map((product, index) => {
            const selected = selectedRows.has(product.id);
            return (
              <tr
                key={product.id}
                className={cn(
                  "border-b border-ds-surface-pearl transition-colors",
                  index === pageRows.length - 1 && "border-b-0",
                  selected ? "bg-ds-warning/10" : "hover:bg-ds-surface-pearl/45",
                )}
              >
                {config.selectable ? (
                  <td className={SELECT_CELL}>
                    <Checkbox
                      aria-label={`Select ${product.name}`}
                      checked={selected}
                      onChange={() => toggleRowSelection(product.id)}
                    />
                  </td>
                ) : null}
                {visibleColumns.map((column) => (
                  <td key={column.id} className={BODY_CELL}>
                    {column.render ? column.render(product) : column.value(product)}
                  </td>
                ))}
                <td className={ACTIONS_CELL}>
                  <RowActions
                    product={product}
                    deletable={config.deletable}
                    onDelete={() => deleteProducts([product.id])}
                  />
                </td>
              </tr>
            );
          })}
          {pageRows.length === 0 ? (
            <tr>
              <td colSpan={visibleColumns.length + 2} className="p-6 text-center font-ds-text text-ds-body text-ds-ink-muted-48">
                No matching products
              </td>
            </tr>
          ) : null}
        </tbody>
      </table>
    </div>
  );
}
