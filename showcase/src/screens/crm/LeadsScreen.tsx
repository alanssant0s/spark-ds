import { useMemo, useState } from "react";
import type { TableColumn } from "@ds";
import { Icon } from "@/components/Icon";
import { LEADS, LEAD_STATUSES, type Lead, type LeadStatus } from "@/data/crm/leads";
import { PEOPLE } from "@/data/crm/people";
import type { Tone } from "@/data/crm/types";
import { BrandCell } from "./parts/BrandLogo";
import { sortableColumn } from "./parts/columns";
import { CrmDataTable } from "./parts/CrmDataTable";
import { FilterSelect } from "./parts/FilterSelect";
import { FormModal, type FormFieldSpec } from "./parts/FormModal";
import { formatDate, formatUsd } from "./parts/format";
import { LeadCounters } from "./parts/LeadCounters";
import { PersonCell } from "./parts/PersonCell";
import { AMOUNT_RANGES, matchesRange, rangeOptions } from "./parts/ranges";
import { ToneBadge } from "./parts/ToneBadge";
import { ToneButton } from "./parts/ToneButton";

const STATUS_TONE: Record<LeadStatus, Tone> = {
  "In Progress": "success",
  "Proposal Sent": "primary",
  "Follow Up": "info",
  Pending: "warning",
  Rejected: "danger",
  Negotiation: "secondary",
};

const COLUMNS: TableColumn<Lead>[] = [
  sortableColumn("id", "Lead ID", (lead) => lead.id, { render: (lead) => <strong className="font-semibold">{lead.id}</strong> }),
  { key: "customer", header: "Customer", render: (lead) => lead.customer },
  { key: "company", header: "Company", render: (lead) => <BrandCell brand={lead.brand} name={lead.company} /> },
  { key: "email", header: "Email", render: (lead) => <span className="whitespace-nowrap">{lead.email}</span> },
  { key: "phone", header: "Phone", render: (lead) => lead.phone },
  sortableColumn("amount", "Amount (USD)", (lead) => lead.amount, { render: (lead) => formatUsd(lead.amount) }),
  { key: "tag", header: "Tags", render: (lead) => <ToneBadge tone={lead.tag.tone}>{lead.tag.label}</ToneBadge> },
  { key: "assigned", header: "Assigned", render: (lead) => <PersonCell name={PEOPLE[lead.assignee]} photo={lead.assignee} size="sm" avatarOnly /> },
  sortableColumn("status", "Status", (lead) => lead.status, {
    render: (lead) => <ToneBadge tone={STATUS_TONE[lead.status]} padding="plain">{lead.status}</ToneBadge>,
  }),
  sortableColumn("created", "Created", (lead) => lead.created, { render: (lead) => formatDate(lead.created, "day-month") }),
];

const CREATE_FIELDS: readonly FormFieldSpec[] = [
  { id: "name", label: "Lead Name", placeholder: "Enter Lead name" },
  { id: "company", label: "Company", placeholder: "Enter company name" },
  { id: "email", label: "Email", type: "email", placeholder: "Enter email" },
  { id: "phone", label: "Phone", type: "tel", placeholder: "Enter phone" },
  { id: "amount", label: "Amount (USD)", type: "number", placeholder: "0.00" },
  { id: "status", label: "Status", type: "select", placeholder: "Select status", options: LEAD_STATUSES },
];

const rowKey = (lead: Lead) => lead.id;
const rowLabel = (lead: Lead) => lead.customer;
const searchText = (lead: Lead) => `${lead.id} ${lead.customer} ${lead.company} ${lead.email}`;

/** Leads: contadores por etapa + tabela com filtros de status e faixa de valor. */
export default function LeadsScreen() {
  const [status, setStatus] = useState("");
  const [amountRange, setAmountRange] = useState("");
  const [creating, setCreating] = useState(false);

  const filterRow = useMemo(
    () => (lead: Lead) => (status === "" || lead.status === status) && matchesRange(lead.amount, AMOUNT_RANGES, amountRange),
    [status, amountRange],
  );

  return (
    <>
      <LeadCounters />
      <CrmDataTable
        columns={COLUMNS}
        rows={LEADS}
        rowKey={rowKey}
        rowLabel={rowLabel}
        noun="Leads"
        searchText={searchText}
        searchPlaceholder="Search leads..."
        selectable
        actions={["view", "edit", "delete"]}
        filterRow={filterRow}
        primaryAction={
          <ToneButton tone="primary" onClick={() => setCreating(true)}>
            <Icon name="tabler:plus" />
            New Leads
          </ToneButton>
        }
        filters={
          <>
            <FilterSelect icon="tabler:arrows-shuffle" placeholder="Stage" options={LEAD_STATUSES} value={status} onChange={setStatus} className="w-42" />
            <FilterSelect
              icon="tabler:currency-dollar"
              placeholder="Amount Range"
              options={rangeOptions(AMOUNT_RANGES)}
              value={amountRange}
              onChange={setAmountRange}
              className="w-50"
            />
          </>
        }
      />
      <FormModal open={creating} title="New Lead" fields={CREATE_FIELDS} submitLabel="Add Lead" onClose={() => setCreating(false)} />
    </>
  );
}
