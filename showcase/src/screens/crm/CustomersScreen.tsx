import { useMemo, useState } from "react";
import type { TableColumn } from "@ds";
import { Icon } from "@/components/Icon";
import { CUSTOMERS, CUSTOMER_STATUSES, CUSTOMER_TYPES, type Customer, type CustomerStatus } from "@/data/crm/customers";
import type { Tone } from "@/data/crm/types";
import { sortableColumn } from "./parts/columns";
import { CountryBadge } from "./parts/CountryBadge";
import { CrmDataTable } from "./parts/CrmDataTable";
import { FilterSelect } from "./parts/FilterSelect";
import { FormModal, type FormFieldSpec } from "./parts/FormModal";
import { formatDate } from "./parts/format";
import { PersonCell } from "./parts/PersonCell";
import { ToneBadge } from "./parts/ToneBadge";
import { ToneButton } from "./parts/ToneButton";

const STATUS_TONE: Record<CustomerStatus, Tone> = {
  "Verification Pending": "warning",
  Active: "success",
  Inactive: "secondary",
  Blocked: "danger",
};

const COLUMNS: TableColumn<Customer>[] = [
  sortableColumn("name", "Customer Name", (row) => row.name, { render: (row) => <PersonCell name={row.name} photo={row.photo} subtitle={row.email} /> }),
  sortableColumn("phone", "Phone", (row) => row.phone, { render: (row) => row.phone }),
  sortableColumn("country", "Country", (row) => row.country.label, { render: (row) => <CountryBadge country={row.country} /> }),
  sortableColumn("joined", "Joined", (row) => row.joined, { render: (row) => formatDate(row.joined, "month-day") }),
  sortableColumn("type", "Type", (row) => row.type, { render: (row) => row.type }),
  sortableColumn("company", "Company", (row) => row.company, { render: (row) => row.company }),
  sortableColumn("status", "Status", (row) => row.status, {
    render: (row) => <ToneBadge tone={STATUS_TONE[row.status]}>{row.status}</ToneBadge>,
  }),
];

const COUNTRY_FILTER = [...new Set(CUSTOMERS.map((customer) => customer.country.label))];

const CREATE_FIELDS: readonly FormFieldSpec[] = [
  { id: "name", label: "Full Name", placeholder: "Enter full name" },
  { id: "email", label: "Email", type: "email", placeholder: "Enter email" },
  { id: "phone", label: "Phone", type: "tel", placeholder: "Enter phone" },
  { id: "company", label: "Company", placeholder: "Enter company" },
  { id: "type", label: "Type", type: "select", placeholder: "Select type", options: CUSTOMER_TYPES },
  { id: "status", label: "Status", type: "select", placeholder: "Select status", options: CUSTOMER_STATUSES },
];

const rowKey = (row: Customer) => row.id;
const rowLabel = (row: Customer) => row.name;
const searchText = (row: Customer) => `${row.name} ${row.email} ${row.company} ${row.phone}`;

/** Customers: tabela com filtros de país e status da conta. */
export default function CustomersScreen() {
  const [country, setCountry] = useState("");
  const [status, setStatus] = useState("");
  const [creating, setCreating] = useState(false);

  const filterRow = useMemo(
    () => (row: Customer) => (country === "" || row.country.label === country) && (status === "" || row.status === status),
    [country, status],
  );

  return (
    <>
      <CrmDataTable
        columns={COLUMNS}
        rows={CUSTOMERS}
        rowKey={rowKey}
        rowLabel={rowLabel}
        noun="Customers"
        searchText={searchText}
        searchPlaceholder="Search clients..."
        selectable
        actions={["view", "edit", "delete"]}
        filterRow={filterRow}
        primaryAction={
          <ToneButton tone="primary" onClick={() => setCreating(true)}>
            <Icon name="tabler:plus" />
            New Customer
          </ToneButton>
        }
        filters={
          <>
            <FilterSelect icon="tabler:world" placeholder="Country" options={COUNTRY_FILTER} value={country} onChange={setCountry} className="w-45.25" />
            <FilterSelect icon="tabler:user-check" placeholder="Account Status" options={CUSTOMER_STATUSES} value={status} onChange={setStatus} className="w-51.25" />
          </>
        }
      />
      <FormModal open={creating} title="New Customer" fields={CREATE_FIELDS} submitLabel="Add Customer" onClose={() => setCreating(false)} />
    </>
  );
}
