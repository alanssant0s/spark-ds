import type { DataTableColumn } from "../dataTable/types";
import type { CatalogProduct } from "@/data/tables/catalogProducts";
import { formatPrice, formatPublishedDate } from "./catalogFormat";
import { ProductCell, PublishedCell, RatingCell, StatusCell, StockCell } from "./ProductCells";
import type { CatalogColumnId } from "./types";

/** Coluna do catálogo; `id` é sempre um `CatalogColumnId`. */
type CatalogColumn = DataTableColumn<CatalogProduct> & { id: CatalogColumnId };

/** Colunas na ordem do original. `sortable` é ajustado por cartão em `buildCatalogColumns`. */
const BASE_COLUMNS: readonly CatalogColumn[] = [
  {
    id: "product",
    header: "Product",
    value: (product) => product.name,
    render: (product) => <ProductCell product={product} />,
  },
  { id: "sku", header: "SKU", value: (product) => product.sku },
  { id: "category", header: "Category", value: (product) => product.category },
  {
    id: "stock",
    header: "Stock",
    value: (product) => String(product.stock),
    sortValue: (product) => product.stock,
    render: (product) => <StockCell stock={product.stock} />,
  },
  {
    id: "price",
    header: "Price",
    value: (product) => formatPrice(product.price),
    sortValue: (product) => product.price,
  },
  {
    id: "orders",
    header: "Orders",
    value: (product) => String(product.orders),
    sortValue: (product) => product.orders,
  },
  {
    id: "rating",
    header: "Rating",
    value: (product) => `${product.stars} (${product.reviews})`,
    sortValue: (product) => product.stars,
    render: (product) => <RatingCell stars={product.stars} reviews={product.reviews} />,
  },
  {
    id: "status",
    header: "Status",
    value: (product) => product.status,
    render: (product) => <StatusCell status={product.status} />,
  },
  {
    id: "published",
    header: "Published",
    value: (product) => formatPublishedDate(product.publishedAt),
    sortValue: (product) => new Date(product.publishedAt).getTime(),
    render: (product) => <PublishedCell publishedAt={product.publishedAt} />,
  },
];

/** Colunas do catálogo com a ordenação habilitada apenas nas colunas indicadas. */
export function buildCatalogColumns(sortable: readonly CatalogColumnId[]): CatalogColumn[] {
  return BASE_COLUMNS.map((column) => ({ ...column, sortable: sortable.includes(column.id) }));
}
