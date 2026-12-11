import type { ReactNode } from "react";
import { Card } from "@ds";
import {
  BASIC_PRODUCTS,
  INVENTORY_PRODUCTS,
  SHORT_PRODUCTS,
  SPEAKER_VARIANTS,
} from "@/data/tables/staticProducts";
import { PanelStack } from "./parts/TablePanel";
import { ProductTable, WITHOUT_ACTIONS_COLUMNS, type ProductColumnId } from "./parts/staticTable/ProductTable";
import { VariantTable } from "./parts/staticTable/VariantTable";

const BODY_PADDING = "p-4";
const PRODUCT_COLUMN_COUNT = 7;

/** Cartão com o padding de `card-body` do tema (16px) para uma tabela. */
function ExampleCard({ title, flush = false, children }: { title: string; flush?: boolean; children: ReactNode }) {
  return (
    <Card title={title} flush bodyClassName={flush ? undefined : BODY_PADDING}>
      {children}
    </Card>
  );
}

const HEAD_BORDER = "border-b border-ds-hairline bg-ds-canvas-parchment";
const HIGHLIGHT_BY_CELL: Readonly<Record<string, string>> = {
  "1:rating": "bg-ds-warning/15",
  "2:price": "bg-ds-info/15",
  "2:actions": "bg-ds-surface-pearl/15",
  "3:stock": "bg-ds-danger/15",
  "4:name": "bg-ds-surface-tile-3 text-white",
};
const STRIPED_COLUMNS: readonly ProductColumnId[] = ["category", "stock", "status"];

function isStripedColumn(column: ProductColumnId): boolean {
  return STRIPED_COLUMNS.includes(column);
}

/** Variantes de tabela: realce de linha, de células e de coluna. */
function VariantsExample() {
  return (
    <ProductTable
      products={INVENTORY_PRODUCTS}
      headClassName={HEAD_BORDER}
      rowClassName={(row) => (row === 0 ? "border-b border-ds-hairline bg-ds-primary/15" : undefined)}
      cellClassName={(row, column) => HIGHLIGHT_BY_CELL[`${row}:${column}`]}
    />
  );
}

function NestedExample() {
  const products = INVENTORY_PRODUCTS.slice(0, SHORT_PRODUCTS.length);
  return (
    <ProductTable
      products={products}
      renderAfterRow={(row) =>
        row === 0 ? (
          <tr>
            <td colSpan={PRODUCT_COLUMN_COUNT} className="w-full border-b border-ds-hairline p-5">
              <VariantTable variants={SPEAKER_VARIANTS} />
            </td>
          </tr>
        ) : null
      }
    />
  );
}

export default function StaticScreen() {
  return (
    <PanelStack>
      <ExampleCard title="Basic Table">
        <ProductTable products={BASIC_PRODUCTS} actions="buttons" />
      </ExampleCard>

      <ExampleCard title="Custom Table" flush>
        <ProductTable products={INVENTORY_PRODUCTS} headClassName={HEAD_BORDER} />
      </ExampleCard>

      <ExampleCard title="Variants of Table">
        <VariantsExample />
      </ExampleCard>

      <ExampleCard title="Striped Rows">
        <ProductTable
          products={SHORT_PRODUCTS}
          rowClassName={(row) => (row % 2 === 0 ? "border-b border-ds-hairline bg-ds-canvas-parchment" : "border-b border-ds-hairline")}
        />
      </ExampleCard>

      <ExampleCard title="Striped Columns">
        <ProductTable
          products={SHORT_PRODUCTS}
          headerCellClassName={(column) => (isStripedColumn(column) ? "bg-ds-canvas-parchment" : undefined)}
          cellClassName={(_row, column) => (isStripedColumn(column) ? "bg-ds-canvas-parchment" : undefined)}
        />
      </ExampleCard>

      <ExampleCard title="Hoverable Rows">
        <ProductTable products={SHORT_PRODUCTS} hover />
      </ExampleCard>

      <ExampleCard title="Active Tables">
        <ProductTable
          products={SHORT_PRODUCTS}
          rowClassName={(row) => (row === 0 ? "border-b border-ds-hairline bg-ds-canvas-parchment" : undefined)}
          cellClassName={(row, column) => (row === 2 && column === "price" ? "bg-ds-canvas-parchment" : undefined)}
        />
      </ExampleCard>

      <ExampleCard title="Bordered Tables">
        <ProductTable
          products={SHORT_PRODUCTS}
          headClassName="border border-ds-hairline"
          headRowClassName="divide-x divide-ds-hairline"
          rowClassName={() => "divide-x divide-ds-hairline border border-ds-hairline"}
        />
      </ExampleCard>

      <ExampleCard title="Tables without Borders">
        <ProductTable products={SHORT_PRODUCTS} borderless headRowClassName="border-0" />
      </ExampleCard>

      <ExampleCard title="Small Tables">
        <ProductTable products={SHORT_PRODUCTS} columns={WITHOUT_ACTIONS_COLUMNS.slice(0, 5)} compact />
      </ExampleCard>

      <ExampleCard title="Table Group Dividers">
        <ProductTable products={SHORT_PRODUCTS} headClassName="border-b-2 border-ds-ink-muted-80" />
      </ExampleCard>

      <ExampleCard title="Nesting">
        <NestedExample />
      </ExampleCard>

      <ExampleCard title="Table Head">
        <ProductTable
          products={SHORT_PRODUCTS}
          headClassName="bg-ds-surface-tile-3"
          headRowClassName="[&>th]:text-white!"
        />
      </ExampleCard>

      <ExampleCard title="Captions">
        <ProductTable products={SHORT_PRODUCTS} hover caption="List of Ecommerce Products" />
      </ExampleCard>
    </PanelStack>
  );
}
