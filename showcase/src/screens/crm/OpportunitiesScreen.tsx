import { useMemo, useState } from "react";
import {
  OPPORTUNITIES,
  OPPORTUNITY_PRIORITIES,
  OPPORTUNITY_STAGES,
  OPPORTUNITY_STATUSES,
  type Opportunity,
  type OpportunityPriority,
  type OpportunityStatus,
} from "@/data/crm/opportunities";
import type { Tone } from "@/data/crm/types";
import type { TableColumn } from "@ds";
import { BrandLogo } from "./parts/BrandLogo";
import { sortableColumn } from "./parts/columns";
import { CrmDataTable } from "./parts/CrmDataTable";
import { FilterSelect } from "./parts/FilterSelect";
import { formatDate, formatUsd } from "./parts/format";
import { PersonCell } from "./parts/PersonCell";
import { PlainLink } from "./parts/PlainLink";
import { ToneBadge } from "./parts/ToneBadge";

const STATUS_TONE: Record<OpportunityStatus, Tone> = { Open: "success", "In Progress": "warning", Closed: "danger" };
const PRIORITY_TONE: Record<OpportunityPriority, Tone> = { High: "danger", Medium: "warning", Low: "success" };

const COLUMNS: TableColumn<Opportunity>[] = [
  sortableColumn("id", "ID", (row) => row.id, { render: (row) => row.id }),
  sortableColumn("name", "Opportunity", (row) => row.name, {
    render: (row) => (
      <span className="flex items-center gap-2.5">
        <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-ds-md border border-dashed border-ds-hairline">
          <BrandLogo brand={row.brand} />
        </span>
        <span className="flex flex-col">
          <PlainLink className="font-medium">{row.name}</PlainLink>
          <small className="text-ds-ink-muted-48">{`By: ${row.vendor}`}</small>
        </span>
      </span>
    ),
  }),
  { key: "contact", header: "Contact Person", render: (row) => <PersonCell name={row.contact.name} photo={row.photo} subtitle={row.contact.email} nameStyle="link" /> },
  sortableColumn("stage", "Stage", (row) => row.stage, { render: (row) => row.stage }),
  sortableColumn("value", "Value (USD)", (row) => row.value, { render: (row) => formatUsd(row.value) }),
  sortableColumn("close", "Close Date", (row) => row.closeDate, { render: (row) => formatDate(row.closeDate, "day-month") }),
  { key: "source", header: "Lead Source", render: (row) => row.leadSource },
  { key: "owner", header: "Owner", render: (row) => row.owner },
  sortableColumn("status", "Status", (row) => row.status, {
    render: (row) => <ToneBadge tone={STATUS_TONE[row.status]}>{row.status}</ToneBadge>,
  }),
  sortableColumn("priority", "Priority", (row) => row.priority, {
    render: (row) => (
      <ToneBadge tone={PRIORITY_TONE[row.priority]} variant="solid">
        {row.priority}
      </ToneBadge>
    ),
  }),
];

const rowKey = (row: Opportunity) => row.id;
const searchText = (row: Opportunity) => `${row.id} ${row.name} ${row.vendor} ${row.contact.name} ${row.owner}`;

/** Opportunities: tabela com filtros de estágio, status e prioridade. */
export default function OpportunitiesScreen() {
  const [stage, setStage] = useState("");
  const [status, setStatus] = useState("");
  const [priority, setPriority] = useState("");

  const filterRow = useMemo(
    () => (row: Opportunity) =>
      (stage === "" || row.stage === stage) && (status === "" || row.status === status) && (priority === "" || row.priority === priority),
    [stage, status, priority],
  );

  return (
    <CrmDataTable
      columns={COLUMNS}
      rows={OPPORTUNITIES}
      rowKey={rowKey}
      noun="Opportunities"
      searchText={searchText}
      searchPlaceholder="Search opportunity..."
      filterRow={filterRow}
      filters={
        <>
          <FilterSelect icon="tabler:arrows-shuffle" placeholder="Stage" options={OPPORTUNITY_STAGES} value={stage} onChange={setStage} className="w-42" />
          <FilterSelect icon="tabler:progress" placeholder="Status" options={OPPORTUNITY_STATUSES} value={status} onChange={setStatus} className="w-37.5" />
          <FilterSelect icon="tabler:flag" placeholder="Priority" options={OPPORTUNITY_PRIORITIES} value={priority} onChange={setPriority} className="w-32.5" />
        </>
      }
    />
  );
}
