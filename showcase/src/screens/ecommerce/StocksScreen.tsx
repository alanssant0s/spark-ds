import type { TableColumn } from "@ds";
import { STOCKS, STOCK_CATEGORIES, STOCK_PRICE_RANGES, STOCK_STATUS_TONE, type StockRow, type StockStatus } from "@/data/ecommerce/stocks";
import { formatUsd } from "./lib/format";
import { DateTimeCell, ProductCell, RowActions } from "./parts/cells";
import { ListCard, optionsFrom, type ListFilter } from "./parts/ListCard";
import { ToneBadge } from "./parts/ToneBadge";
import { ToneButton } from "./parts/ToneButton";
import { productImageSrc } from "@/data/ecommerce/images";

const STATUS_FILTERS: StockStatus[] = ["In Stock", "Low Stock", "Out of Stock"];

const filters: ListFilter<StockRow>[] = [
  { id: "category", placeholder: "Category", width: "w-38.25", icon: "tabler:tag", options: optionsFrom(STOCK_CATEGORIES), test: (row, value) => row.category === value },
  { id: "status", placeholder: "Stock Status", width: "w-39.5", icon: "tabler:activity", options: optionsFrom(STATUS_FILTERS), test: (row, value) => row.status === value },
  {
    id: "price",
    placeholder: "Price Range", width: "w-42.75",
    icon: "tabler:currency-dollar",
    options: STOCK_PRICE_RANGES.map(({ value, label }) => ({ value, label })),
    test: (row, value) => {
      const range = STOCK_PRICE_RANGES.find((item) => item.value === value);
      return range ? row.unitPrice >= range.min && row.unitPrice <= range.max : true;
    },
  },
];

const columns: TableColumn<StockRow>[] = [
  { key: "product", header: "Product", sortable: true, sortValue: (row) => row.name, render: (row) => <ProductCell name={row.name} image={productImageSrc("product-stocks", row.name)} caption={`Supplier: ${row.supplier}`} captionClassName="text-xs leading-normal" /> },
  { key: "sku", header: "SKU", sortable: true, sortValue: (row) => row.sku, render: (row) => row.sku },
  { key: "category", header: "Category", sortable: true, sortValue: (row) => row.category, render: (row) => row.category },
  { key: "available", header: "Available Stock", sortable: true, sortValue: (row) => row.available, render: (row) => <span className="font-semibold text-ds-success">{row.available}</span> },
  { key: "low", header: "Low Stock", sortable: true, sortValue: (row) => row.lowStockAt, render: (row) => <span className="font-semibold text-ds-danger">{row.lowStockAt}</span> },
  { key: "price", header: "Unit Price", sortable: true, sortValue: (row) => row.unitPrice, render: (row) => formatUsd(row.unitPrice) },
  { key: "status", header: "Stock Status", sortable: true, sortValue: (row) => row.status, render: (row) => <ToneBadge tone={STOCK_STATUS_TONE[row.status]} size="sm">{row.status}</ToneBadge> },
  { key: "updated", header: "Last Updated", sortable: true, sortValue: (row) => row.updated.date, render: (row) => <DateTimeCell value={row.updated} timeClassName="text-[11px]" /> },
  { key: "actions", header: "Actions", align: "center", render: (row) => <RowActions subject={row.name} /> },
];

export default function StocksScreen() {
  return (
    <ListCard
      columns={columns}
      rows={STOCKS}
      rowKey={(row) => row.id}
      noun="products"
      pageSize={10}
      searchPlaceholder="Search stock..."
      searchText={(row) => `${row.name} ${row.sku} ${row.supplier}`}
      filters={filters}
      toolbarEnd={
        <ToneButton tone="danger" icon="tabler:plus">
          Add Stock
        </ToneButton>
      }
    />
  );
}
