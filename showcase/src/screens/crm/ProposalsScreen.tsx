import { useMemo, useState } from "react";
import type { TableColumn } from "@ds";
import { Icon } from "@/components/Icon";
import { PROPOSAL_KPIS } from "@/data/crm/kpis";
import { PROPOSALS, PROPOSAL_STATUSES, type Proposal, type ProposalStatus } from "@/data/crm/proposals";
import type { Tone } from "@/data/crm/types";
import { BrandCell } from "./parts/BrandLogo";
import { sortableColumn } from "./parts/columns";
import { CrmDataTable } from "./parts/CrmDataTable";
import { DateTimeCell } from "./parts/DateTimeCell";
import { FilterSelect } from "./parts/FilterSelect";
import { FormModal, type FormFieldSpec } from "./parts/FormModal";
import { formatUsd } from "./parts/format";
import { KpiRow } from "./parts/KpiCard";
import { matchesRange, rangeOptions, VALUE_RANGES } from "./parts/ranges";
import { ToneBadge } from "./parts/ToneBadge";
import { ToneButton } from "./parts/ToneButton";

const STATUS_TONE: Record<ProposalStatus, Tone> = {
  Pending: "warning",
  Approved: "success",
  Declined: "danger",
  "In Review": "primary",
  Sent: "info",
};

const COLUMNS: TableColumn<Proposal>[] = [
  sortableColumn("id", "Proposal ID", (row) => row.id, { render: (row) => <strong className="font-semibold">{row.id}</strong> }),
  { key: "subject", header: "Subject", render: (row) => row.subject },
  { key: "client", header: "Send To", render: (row) => <BrandCell brand={row.brand} name={row.client} /> },
  sortableColumn("value", "Value", (row) => row.value, { render: (row) => formatUsd(row.value) }),
  sortableColumn("created", "Created", (row) => row.createdDate, {
    render: (row) => <DateTimeCell date={row.createdDate} time={row.createdTime} />,
  }),
  sortableColumn("open", "Open Till", (row) => row.openTill, {
    render: (row) => <DateTimeCell date={row.openTill} time={row.openTillTime} />,
  }),
  sortableColumn("status", "Status", (row) => row.status, {
    render: (row) => <ToneBadge tone={STATUS_TONE[row.status]} size="md">{row.status}</ToneBadge>,
  }),
];

const CREATE_FIELDS: readonly FormFieldSpec[] = [
  { id: "id", label: "Proposal ID", placeholder: "Enter proposal ID (e.g. #PS008120)" },
  { id: "subject", label: "Subject", placeholder: "Enter proposal subject" },
  { id: "client", label: "Send To", placeholder: "Enter client name" },
  { id: "value", label: "Value (USD)", type: "number", placeholder: "0.00" },
  { id: "openTill", label: "Open Till", type: "date" },
  { id: "status", label: "Status", type: "select", placeholder: "Select status", options: PROPOSAL_STATUSES },
];

const rowKey = (row: Proposal) => row.id;
const rowLabel = (row: Proposal) => row.id;
const searchText = (row: Proposal) => `${row.id} ${row.subject} ${row.client}`;

/** Proposals: indicadores + tabela com filtros de status e faixa de valor. */
export default function ProposalsScreen() {
  const [status, setStatus] = useState("");
  const [valueRange, setValueRange] = useState("");
  const [creating, setCreating] = useState(false);

  const filterRow = useMemo(
    () => (row: Proposal) => (status === "" || row.status === status) && matchesRange(row.value, VALUE_RANGES, valueRange),
    [status, valueRange],
  );

  return (
    <>
      <KpiRow items={PROPOSAL_KPIS} />
      <CrmDataTable
        columns={COLUMNS}
        rows={PROPOSALS}
        rowKey={rowKey}
        rowLabel={rowLabel}
        noun="Proposals"
        searchText={searchText}
        searchPlaceholder="Search proposal..."
        selectable
        actions={["view", "edit", "delete"]}
        filterRow={filterRow}
        primaryAction={
          <ToneButton tone="primary" onClick={() => setCreating(true)}>
            <Icon name="tabler:plus" />
            New Proposal
          </ToneButton>
        }
        filters={
          <>
            <FilterSelect icon="tabler:arrows-shuffle" placeholder="Status" options={PROPOSAL_STATUSES} value={status} onChange={setStatus} className="w-35.25" />
            <FilterSelect
              icon="tabler:currency-dollar"
              placeholder="Value Range"
              options={rangeOptions(VALUE_RANGES)}
              value={valueRange}
              onChange={setValueRange}
              className="w-50"
            />
          </>
        }
      />
      <FormModal open={creating} title="New Proposal" fields={CREATE_FIELDS} submitLabel="Add Proposal" onClose={() => setCreating(false)} />
    </>
  );
}
