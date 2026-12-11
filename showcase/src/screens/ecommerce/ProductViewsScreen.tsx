import type { TableColumn } from "@ds";
import { PRODUCT_VIEWS, PRODUCT_VIEW_SALES_FILTERS, type ProductViewRow } from "@/data/ecommerce/reports";
import { formatUsd } from "./lib/format";
import { ProductCell } from "./parts/cells";
import { ListCard, optionsFrom, type ListFilter } from "./parts/ListCard";
import { RatingStars } from "./parts/RatingStars";
import { ReportSparkline } from "./parts/ReportSparkline";
import { productImageSrc } from "@/data/ecommerce/images";

const TOP_SELLING_ORDERS = 1000;

const filters: ListFilter<ProductViewRow>[] = [
  {
    id: "sales",
    placeholder: "Sales Performance", width: "w-49.25",
    icon: "tabler:trending-up",
    options: optionsFrom(PRODUCT_VIEW_SALES_FILTERS),
    test: (row, value) => (value === "Top Selling" ? row.orders >= TOP_SELLING_ORDERS : value === "Low Selling" ? row.orders > 0 && row.orders < TOP_SELLING_ORDERS : row.orders === 0),
  },
];

const columns: TableColumn<ProductViewRow>[] = [
  { key: "product", header: "Product", sortable: true, sortValue: (row) => row.name, render: (row) => <ProductCell name={row.name} image={productImageSrc("product-views", row.name)} size="size-9" /> },
  { key: "sku", header: "SKU", sortable: true, sortValue: (row) => row.sku, render: (row) => row.sku },
  { key: "price", header: "Price", sortable: true, sortValue: (row) => row.price, render: (row) => formatUsd(row.price) },
  {
    key: "rating",
    header: "Rating",
    sortable: true,
    sortValue: (row) => row.rating,
    className: "whitespace-nowrap",
    render: (row) =>
      row.rating > 0 ? (
        <RatingStars layout="row" value={row.rating} count={`(${row.reviews})`} />
      ) : (
        <span className="font-semibold text-ds-primary">({row.reviews})</span>
      ),
  },
  { key: "views", header: "Views", sortable: true, sortValue: (row) => row.views, render: (row) => row.views },
  { key: "orders", header: "Orders", sortable: true, sortValue: (row) => row.orders, render: (row) => row.orders },
  { key: "conversion", header: "Conversation", sortable: true, sortValue: (row) => row.conversion, render: (row) => row.conversion },
  { key: "report", header: "Report", render: (row) => <ReportSparkline seed={row.id} kind={row.reportKind} /> },
];

export default function ProductViewsScreen() {
  return (
    <ListCard
      columns={columns}
      rows={PRODUCT_VIEWS}
      rowKey={(row) => row.id}
      noun="products"
      pageSize={10}
      searchPlaceholder="Search product..."
      searchText={(row) => `${row.name} ${row.sku}`}
      filters={filters}
    />
  );
}
