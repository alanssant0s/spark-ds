import { useMemo, useState } from "react";
import type { TableColumn } from "@ds";
import { Icon } from "@/components/Icon";
import { CLIENTS, CLIENT_STATUSES, CLIENT_TYPES, type Client, type ClientStatus } from "@/data/crm/clients";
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

const STATUS_TONE: Record<ClientStatus, Tone> = { Active: "success", Pending: "warning", Inactive: "danger" };

const COLUMNS: TableColumn<Client>[] = [
  sortableColumn("name", "Clients Name", (row) => row.name, { render: (row) => <PersonCell name={row.name} photo={row.photo} subtitle={row.email} /> }),
  sortableColumn("phone", "Phone", (row) => row.phone, { render: (row) => row.phone }),
  sortableColumn("country", "Country", (row) => row.country.label, { render: (row) => <CountryBadge country={row.country} /> }),
  sortableColumn("enrolled", "Enrolled", (row) => row.enrolled, { render: (row) => formatDate(row.enrolled, "month-day") }),
  sortableColumn("type", "Type", (row) => row.type, { render: (row) => row.type }),
  sortableColumn("job", "Job Title", (row) => row.jobTitle, { render: (row) => row.jobTitle }),
  sortableColumn("status", "Status", (row) => row.status, {
    render: (row) => <ToneBadge tone={STATUS_TONE[row.status]}>{row.status}</ToneBadge>,
  }),
];

const COUNTRY_FILTER = [...new Set(CLIENTS.map((client) => client.country.label))];

const CREATE_FIELDS: readonly FormFieldSpec[] = [
  { id: "name", label: "Full Name", placeholder: "Enter full name" },
  { id: "email", label: "Email", type: "email", placeholder: "client@example.com" },
  { id: "phone", label: "Phone", type: "tel", placeholder: "Enter phone" },
  { id: "job", label: "Job Title", placeholder: "Enter job title" },
  { id: "type", label: "Project Type", type: "select", placeholder: "Select type...", options: CLIENT_TYPES },
  { id: "status", label: "Status", type: "select", placeholder: "Select status", options: CLIENT_STATUSES },
];

const rowKey = (row: Client) => row.id;
const rowLabel = (row: Client) => row.name;
const searchText = (row: Client) => `${row.name} ${row.email} ${row.jobTitle} ${row.phone}`;

/** Clients: tabela com filtros de país e tipo de projeto. */
export default function ClientsScreen() {
  const [country, setCountry] = useState("");
  const [type, setType] = useState("");
  const [creating, setCreating] = useState(false);

  const filterRow = useMemo(
    () => (row: Client) => (country === "" || row.country.label === country) && (type === "" || row.type === type),
    [country, type],
  );

  return (
    <>
      <CrmDataTable
        columns={COLUMNS}
        rows={CLIENTS}
        rowKey={rowKey}
        rowLabel={rowLabel}
        noun="Clients"
        searchText={searchText}
        searchPlaceholder="Search clients..."
        selectable
        actions={["view", "edit", "delete"]}
        filterRow={filterRow}
        primaryAction={
          <ToneButton tone="primary" onClick={() => setCreating(true)}>
            <Icon name="tabler:plus" />
            New Client
          </ToneButton>
        }
        filters={
          <>
            <FilterSelect icon="tabler:world" placeholder="Country" options={COUNTRY_FILTER} value={country} onChange={setCountry} className="w-34.25" />
            <FilterSelect icon="tabler:briefcase" placeholder="Project Type" options={CLIENT_TYPES} value={type} onChange={setType} className="w-39.25" />
          </>
        }
      />
      <FormModal open={creating} title="New Client" fields={CREATE_FIELDS} submitLabel="Add Client" onClose={() => setCreating(false)} />
    </>
  );
}
