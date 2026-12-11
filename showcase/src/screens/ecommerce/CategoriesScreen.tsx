import type { TableColumn } from "@ds";
import { CATEGORIES, type CategoryRow, type CategoryStatus } from "@/data/ecommerce/categories";
import type { Tone } from "@/data/ecommerce/types";
import { DateTimeCell, ProductCell, RowActions } from "./parts/cells";
import { ListCard, optionsFrom, type ListFilter } from "./parts/ListCard";
import { ToneBadge } from "./parts/ToneBadge";
import { ToneButton } from "./parts/ToneButton";
import { productImageSrc } from "@/data/ecommerce/images";

const STATUS_TONE: Record<CategoryStatus, Tone> = { Active: "success", Inactive: "danger" };

const filters: ListFilter<CategoryRow>[] = [
  { id: "status", placeholder: "All", width: "w-33.5", icon: "tabler:circle", options: optionsFrom(["Active", "Inactive"]), test: (row, value) => row.status === value },
];

const columns: TableColumn<CategoryRow>[] = [
  { key: "name", header: "Category Name", sortable: true, sortValue: (row) => row.name, render: (row) => <ProductCell name={row.name} image={productImageSrc("categories", row.name)} /> },
  { key: "slug", header: "Slug", sortable: true, sortValue: (row) => row.slug, render: (row) => row.slug },
  { key: "products", header: "Products", sortable: true, sortValue: (row) => row.products, render: (row) => row.products },
  { key: "orders", header: "Orders", sortable: true, sortValue: (row) => row.orders, render: (row) => row.orders },
  { key: "earnings", header: "Earnings", sortable: true, sortValue: (row) => row.earnings, render: (row) => row.earnings },
  { key: "modified", header: "Last Modify", sortable: true, sortValue: (row) => row.modified.date, render: (row) => <DateTimeCell value={row.modified} timeGap="ms-1" spaced /> },
  { key: "status", header: "Status", sortable: true, sortValue: (row) => row.status, render: (row) => <ToneBadge tone={STATUS_TONE[row.status]} size="sm">{row.status}</ToneBadge> },
  { key: "actions", header: "Actions", align: "center", render: (row) => <RowActions subject={row.name} /> },
];

export default function CategoriesScreen() {
  return (
    <ListCard
      columns={columns}
      rows={CATEGORIES}
      rowKey={(row) => row.id}
      noun="categories"
      pageSize={8}
      pageSizeOptions={[5, 8, 10, 15, 20]}
      searchPlaceholder="Search category..."
      searchText={(row) => `${row.name} ${row.slug}`}
      filters={filters}
      filterLabel={false}
      toolbarEnd={
        <ToneButton icon="tabler:plus" tone="primary">
          Add Category
        </ToneButton>
      }
    />
  );
}
