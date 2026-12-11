import { DataTablePager } from "../dataTable";
import type { ProductCatalog } from "./useProductCatalog";

const ENTITY_LABEL = "products";

export interface CatalogFooterProps {
  catalog: ProductCatalog;
  showInfo: boolean;
}

/** Rodapé do cartão: "Showing x to y of z products" e a paginação (« ‹ 1 2 › »). */
export function CatalogFooter({ catalog, showInfo }: CatalogFooterProps) {
  const { table } = catalog;
  const from = table.filteredCount === 0 ? 0 : table.startIndex + 1;
  const to = table.startIndex + table.pageRows.length;

  return (
    <div className="flex items-center justify-between gap-3 px-5 py-4">
      {showInfo ? (
        <p role="status" className="font-ds-text text-ds-body text-ds-ink-muted-48">
          Showing {from} to {to} of {table.filteredCount} {ENTITY_LABEL}
        </p>
      ) : (
        <span />
      )}
      <DataTablePager
        page={table.page}
        pageCount={table.pageCount}
        onPageChange={table.setPageIndex}
        showEdges={false}
      />
    </div>
  );
}
