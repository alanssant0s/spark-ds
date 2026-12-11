import type { TableColumn } from "@ds";
import { Icon } from "@/components/Icon";
import { WAREHOUSES, WAREHOUSE_LOCATION_FILTERS, WAREHOUSE_STATUS_FILTERS, WAREHOUSE_STATUS_TONE, type WarehouseRow } from "@/data/ecommerce/warehouses";
import { PersonCell, RowActions } from "./parts/cells";
import { ListCard, optionsFrom, type ListFilter } from "./parts/ListCard";
import { ToneBadge } from "./parts/ToneBadge";
import { ToneButton } from "./parts/ToneButton";

const filters: ListFilter<WarehouseRow>[] = [
  {
    id: "status",
    placeholder: "Warehouse Status", width: "w-50.5",
    icon: "tabler:building",
    options: WAREHOUSE_STATUS_FILTERS.map((item) => ({ value: item.status, label: item.label })),
    test: (row, value) => row.status === value,
  },
  { id: "location", placeholder: "Location", width: "w-39.25", icon: "tabler:map-pin", options: optionsFrom(WAREHOUSE_LOCATION_FILTERS), test: (row, value) => row.location.startsWith(value) },
];

const columns: TableColumn<WarehouseRow>[] = [
  { key: "code", header: "ID", sortable: true, sortValue: (row) => row.code, render: (row) => <h5 className="font-ds-secondary text-sm leading-normal font-medium">{row.code}</h5> },
  { key: "name", header: "Name", sortable: true, sortValue: (row) => row.name, render: (row) => row.name },
  {
    key: "location",
    header: "Location",
   
    render: (row) => (
      <div className="flex items-center gap-2.5">
        <Icon name="tabler:map-pin" className="text-ds-ink-muted-80" />
        <span>{row.location}</span>
      </div>
    ),
  },
  { key: "manager", header: "Manager", render: (row) => <PersonCell small person={row.manager} /> },
  { key: "contact", header: "Contact", render: (row) => row.contact },
  { key: "capacity", header: "Capacity", render: (row) => row.capacity },
  { key: "stock", header: "Avai. Stock", render: (row) => row.availableStock },
  { key: "shipping", header: "Stock Shipping", render: (row) => row.stockShipping },
  { key: "revenue", header: "Revenue", render: (row) => row.revenue },
  { key: "status", header: "Status", sortable: true, sortValue: (row) => row.status, render: (row) => <ToneBadge tone={WAREHOUSE_STATUS_TONE[row.status]} size="sm">{row.status}</ToneBadge> },
  { key: "actions", header: "Actions", align: "center", render: (row) => <RowActions subject={row.name} /> },
];

export default function WarehouseScreen() {
  return (
    <ListCard
      columns={columns}
      rows={WAREHOUSES}
      rowKey={(row) => row.id}
      noun="orders"
      pageSize={10}
      searchPlaceholder="Search..."
      searchText={(row) => `${row.code} ${row.name} ${row.location} ${row.manager.name}`}
      filters={filters}
      toolbarEnd={
        <ToneButton tone="danger" icon="tabler:plus">
          Add New
        </ToneButton>
      }
    />
  );
}
