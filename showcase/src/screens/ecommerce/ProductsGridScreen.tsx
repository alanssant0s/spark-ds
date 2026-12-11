import { useState } from "react";
import { Card } from "@ds";
import { Icon } from "@/components/Icon";
import { GRID_LAST_MODIFICATION, GRID_PAGE_COUNT, GRID_PRODUCTS, GRID_TOTAL_PRODUCTS } from "@/data/ecommerce/products";
import { PagerFooter } from "./parts/PagerFooter";
import { GridFilters } from "./parts/GridFilters";
import { ProductCard } from "./parts/ProductCard";
import { ProductViewToggle } from "./parts/ViewToggle";

export default function ProductsGridScreen() {
  const [page, setPage] = useState(1);

  return (
    <div className="flex flex-col gap-2.5">
      <Card flush bodyClassName="flex items-center justify-between gap-3 px-5 py-4">
        <span className="font-ds-secondary text-lg font-medium text-ds-ink">{GRID_TOTAL_PRODUCTS} Products</span>
        <ProductViewToggle active="grid" />
      </Card>

      <div className="grid grid-cols-1 gap-2.5 lg:grid-cols-4">
        <GridFilters />
        <div className="lg:col-span-3">
          <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2 lg:grid-cols-4">
            {GRID_PRODUCTS.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-1.5 font-ds-text text-ds-caption italic text-ds-ink-muted-48">
              Last modification: <Icon name="tabler:clock" className="size-3.5" /> {GRID_LAST_MODIFICATION}
            </span>
            <PagerFooter page={page} totalPages={GRID_PAGE_COUNT} onPageChange={setPage} />
          </div>
        </div>
      </div>
    </div>
  );
}
