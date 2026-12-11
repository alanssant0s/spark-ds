import type { TableColumn } from "@ds";
import { CATALOG_PRODUCTS, PRODUCT_CATEGORY_OPTIONS, PRODUCT_LIST_STATS, PRODUCT_PRICE_RANGES, PRODUCT_STATUS_TONE, type CatalogProduct } from "@/data/ecommerce/products";
import { formatUsd } from "./lib/format";
import { ECOMMERCE_ROUTES, goTo } from "./lib/navigate";
import { DateTimeCell, ProductCell, RowActions } from "./parts/cells";
import { ListCard, optionsFrom, type ListFilter } from "./parts/ListCard";
import { RatingStars } from "./parts/RatingStars";
import { MetricStatCard, StatGrid } from "./parts/StatCards";
import { ToneBadge } from "./parts/ToneBadge";
import { ProductViewToggle } from "./parts/ViewToggle";
import { productImageSrc } from "@/data/ecommerce/images";

const STATUS_OPTIONS = Object.keys(PRODUCT_STATUS_TONE);

const filters: ListFilter<CatalogProduct>[] = [
  { id: "category", placeholder: "Category", width: "w-37", icon: "tabler:tag", options: optionsFrom(PRODUCT_CATEGORY_OPTIONS), test: (row, value) => row.category.startsWith(value) },
  { id: "status", placeholder: "Status", width: "w-39.25", icon: "tabler:activity", options: optionsFrom(STATUS_OPTIONS), test: (row, value) => row.status === value },
  {
    id: "price",
    placeholder: "Price Range", width: "w-40",
    icon: "tabler:currency-dollar",
    options: PRODUCT_PRICE_RANGES.map(({ value, label }) => ({ value, label })),
    test: (row, value) => {
      const range = PRODUCT_PRICE_RANGES.find((item) => item.value === value);
      return range ? row.price >= range.min && row.price <= range.max : true;
    },
  },
];

const columns: TableColumn<CatalogProduct>[] = [
  { key: "product", header: "Product", sortable: true, sortValue: (row) => row.name, render: (row) => <ProductCell name={row.name} image={productImageSrc("products", row.name)} caption={`by: ${row.seller}`} /> },
  { key: "sku", header: "SKU", render: (row) => row.sku },
  { key: "category", header: "Category", sortable: true, sortValue: (row) => row.category, render: (row) => row.category },
  { key: "stock", header: "Stock", sortable: true, sortValue: (row) => row.stock, render: (row) => <h5 className="font-ds-secondary font-medium">{row.stock}</h5> },
  { key: "price", header: "Price", sortable: true, sortValue: (row) => row.price, render: (row) => formatUsd(row.price) },
  { key: "orders", header: "Orders", sortable: true, sortValue: (row) => row.orders, render: (row) => row.orders },
  { key: "rating", header: "Rating", sortable: true, sortValue: (row) => row.rating, render: (row) => <RatingStars value={row.rating} count={`(${row.reviews})`} /> },
  { key: "status", header: "Status", sortable: true, sortValue: (row) => row.status, render: (row) => <ToneBadge tone={PRODUCT_STATUS_TONE[row.status]} size="sm" className="py-0">{row.status}</ToneBadge> },
  { key: "published", header: "Published", sortable: true, sortValue: (row) => row.published.date, render: (row) => <DateTimeCell value={row.published} /> },
  {
    key: "actions",
    header: "Actions",
    align: "center",
    render: (row) => <RowActions subject={row.name} onView={() => goTo(ECOMMERCE_ROUTES.productDetails)} onEdit={() => goTo(ECOMMERCE_ROUTES.productAdd)} />,
  },
];

export default function ProductsScreen() {
  return (
    <>
      <StatGrid>
        {PRODUCT_LIST_STATS.map((stat) => (
          <MetricStatCard key={stat.id} title={stat.title} value={stat.value} icon={stat.icon} tone={stat.tone} delta={stat.delta} deltaTone={stat.deltaTone} footLabel={stat.footLabel} footValue={stat.footValue} linked />
        ))}
      </StatGrid>
      <ListCard
        columns={columns}
        rows={CATALOG_PRODUCTS}
        rowKey={(row) => row.id}
        noun="products"
        pageSize={8}
        searchPlaceholder="Search product name..."
        searchText={(row) => `${row.name} ${row.sku} ${row.seller}`}
        filters={filters}
        toolbarEnd={<ProductViewToggle active="list" />}
      />
    </>
  );
}
