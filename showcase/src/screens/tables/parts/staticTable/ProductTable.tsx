import { Fragment, type ReactNode } from "react";
import { cn } from "@ds/lib/cn";
import type { StaticProduct } from "@/data/tables/staticProducts";
import { SoftBadge } from "../SoftBadge";
import { ActionButtons, ActionsMenu } from "./RowActions";

export type ProductColumnId = "name" | "category" | "price" | "stock" | "rating" | "status" | "actions";

const COLUMN_HEADERS: Readonly<Record<ProductColumnId, string>> = {
  name: "Product Name",
  category: "Category",
  price: "Price",
  stock: "Stock",
  rating: "Rating",
  status: "Status",
  actions: "Actions",
};

export const ALL_PRODUCT_COLUMNS: readonly ProductColumnId[] = [
  "name",
  "category",
  "price",
  "stock",
  "rating",
  "status",
  "actions",
];

export const WITHOUT_ACTIONS_COLUMNS: readonly ProductColumnId[] = ALL_PRODUCT_COLUMNS.slice(0, -1);

export interface ProductTableProps {
  products: readonly StaticProduct[];
  columns?: readonly ProductColumnId[];
  /** Conteúdo da coluna "Actions". */
  actions?: "menu" | "buttons";
  /** Células `px-2` (`p-2`) em vez do padrão `px-2.5 py-3`. */
  compact?: boolean;
  hover?: boolean;
  caption?: string;
  /** Classes do `thead`. */
  headClassName?: string;
  /** Classes da linha de cabeçalho. */
  headRowClassName?: string;
  headerCellClassName?: (column: ProductColumnId) => string | undefined;
  rowClassName?: (rowIndex: number) => string | undefined;
  cellClassName?: (rowIndex: number, column: ProductColumnId) => string | undefined;
  /** Linha extra inserida depois da linha `rowIndex` (tabela aninhada). */
  renderAfterRow?: (rowIndex: number) => ReactNode;
  /** Usa o cabeçalho e as células sem borda de linha (`border-0`). */
  borderless?: boolean;
}

const HEAD_CELL_BASE =
  "px-2.5 py-3 text-left align-middle font-ds-text text-ds-caption font-bold text-ds-body first:pl-4.5 last:pr-4.5";
const BODY_CELL_BASE = "text-left align-middle font-ds-text text-ds-body text-ds-body first:pl-4.5 last:pr-4.5";
const DEFAULT_CELL_PADDING = "px-2.5 py-3";
const COMPACT_CELL_PADDING = "p-2";

function renderCell(product: StaticProduct, column: ProductColumnId, actions: "menu" | "buttons"): ReactNode {
  switch (column) {
    case "name":
      return product.name;
    case "category":
      return product.category;
    case "price":
      return product.price;
    case "stock":
      return product.stock;
    case "rating":
      return `${product.rating.toFixed(1)} ★`;
    case "status":
      return <SoftBadge tone={product.statusTone}>{product.status}</SoftBadge>;
    case "actions":
      return actions === "menu" ? <ActionsMenu /> : <ActionButtons />;
  }
}

/**
 * Tabela de produtos dos exemplos "Static Tables". Cada cartão compõe esta tabela com
 * colunas, listras, realces e cabeçalhos diferentes via props.
 */
export function ProductTable({
  products,
  columns = ALL_PRODUCT_COLUMNS,
  actions = "menu",
  compact = false,
  hover = false,
  caption,
  headClassName,
  headRowClassName,
  headerCellClassName,
  rowClassName,
  cellClassName,
  renderAfterRow,
  borderless = false,
}: ProductTableProps) {
  const lastRowIndex = products.length - 1;
  const alignEnd = (column: ProductColumnId) => (column === "actions" && actions === "menu" ? "text-right" : "");

  return (
    <div className="relative w-full overflow-auto">
      <table className="w-full border-collapse align-bottom">
        {caption ? (
          <caption className="mt-0 pt-3 text-left font-ds-text text-ds-caption text-ds-ink-muted-48" style={{ captionSide: "bottom" }}>
            {caption}
          </caption>
        ) : null}
        <thead className={headClassName}>
          <tr className={cn("border-b border-ds-surface-pearl", headRowClassName)}>
            {columns.map((column) => (
              <th
                key={column}
                scope="col"
                className={cn(HEAD_CELL_BASE, alignEnd(column), headerCellClassName?.(column))}
              >
                {COLUMN_HEADERS[column]}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {products.map((product, rowIndex) => (
            <Fragment key={product.name}>
              <tr
                className={cn(
                  rowIndex !== lastRowIndex && !borderless && "border-b border-ds-surface-pearl",
                  hover && "hover:bg-ds-surface-pearl/45",
                  rowClassName?.(rowIndex),
                )}
              >
                {columns.map((column) => (
                  <td
                    key={column}
                    className={cn(
                      BODY_CELL_BASE,
                      compact ? COMPACT_CELL_PADDING : DEFAULT_CELL_PADDING,
                      column === "name" && "font-medium",
                      alignEnd(column),
                      cellClassName?.(rowIndex, column),
                    )}
                  >
                    {renderCell(product, column, actions)}
                  </td>
                ))}
              </tr>
              {renderAfterRow?.(rowIndex)}
            </Fragment>
          ))}
        </tbody>
      </table>
    </div>
  );
}
