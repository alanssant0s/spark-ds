import type { TableColumn } from "@ds";
import { CUSTOMERS, type CustomerRow } from "@/data/ecommerce/customers";
import { formatUsd } from "./lib/format";
import { DateTimeCell, FlagLabel, PersonCell, RowActions } from "./parts/cells";
import { ExportMenu } from "./parts/ActionMenu";
import { ListCard } from "./parts/ListCard";
import { ToneButton } from "./parts/ToneButton";

const columns: TableColumn<CustomerRow>[] = [
  { key: "name", header: "Clients Name", sortable: true, sortValue: (row) => row.name, render: (row) => <PersonCell person={{ name: row.name }} /> },
  { key: "email", header: "Email", sortable: true, sortValue: (row) => row.email, render: (row) => row.email },
  { key: "phone", header: "Phone", render: (row) => row.phone },
  { key: "country", header: "Country", sortable: true, sortValue: (row) => row.country, render: (row) => <FlagLabel countryCode={row.countryCode} label={row.country} /> },
  { key: "joined", header: "Joined", sortable: true, sortValue: (row) => row.joined.date, render: (row) => <DateTimeCell value={row.joined} timeGap="ms-1" timeClassName="text-[85%]" /> },
  { key: "orders", header: "Orders", sortable: true, sortValue: (row) => row.orders, render: (row) => row.orders },
  { key: "spends", header: "Total Spends", sortable: true, sortValue: (row) => row.totalSpends, render: (row) => formatUsd(row.totalSpends) },
  { key: "actions", header: "Actions", align: "center", render: (row) => <RowActions subject={row.name} /> },
];

export default function CustomersScreen() {
  return (
    <ListCard
      columns={columns}
      rows={CUSTOMERS}
      rowKey={(row) => row.id}
      noun="customers"
      pageSize={8}
      pageSizeOptions={[5, 8, 10, 15, 20]}
      searchPlaceholder="Search customer..."
      searchText={(row) => `${row.name} ${row.email} ${row.country}`}
      filtersEnd={<ExportMenu />}
      toolbarEnd={
        <ToneButton icon="tabler:plus" tone="primary">
          Add Customer
        </ToneButton>
      }
    />
  );
}
