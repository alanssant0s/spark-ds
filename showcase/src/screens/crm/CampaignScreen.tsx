import { useMemo, useState } from "react";
import type { TableColumn } from "@ds";
import { Icon } from "@/components/Icon";
import { CAMPAIGNS, CAMPAIGN_STATUSES, type Campaign, type CampaignStatus } from "@/data/crm/campaigns";
import { CAMPAIGN_KPIS } from "@/data/crm/kpis";
import type { Tone } from "@/data/crm/types";
import { sortableColumn } from "./parts/columns";
import { CrmDataTable } from "./parts/CrmDataTable";
import { DateTimeCell } from "./parts/DateTimeCell";
import { FilterSelect } from "./parts/FilterSelect";
import { FormModal, type FormFieldSpec } from "./parts/FormModal";
import { formatUsd } from "./parts/format";
import { KpiRow } from "./parts/KpiCard";
import { PersonCell } from "./parts/PersonCell";
import { BUDGET_RANGES, matchesRange, rangeOptions } from "./parts/ranges";
import { ToneBadge } from "./parts/ToneBadge";
import { ToneButton } from "./parts/ToneButton";

const STATUS_TONE: Record<CampaignStatus, Tone> = {
  "In Progress": "warning",
  Success: "success",
  Scheduled: "info",
  Failed: "danger",
  Ongoing: "primary",
};

const COLUMNS: TableColumn<Campaign>[] = [
  sortableColumn("name", "Campaign Name", (row) => row.name, { render: (row) => row.name }),
  { key: "creator", header: "Creator", render: (row) => <PersonCell name={row.creator} photo={row.photo} size="sm" /> },
  sortableColumn("budget", "Budget", (row) => row.budget, { render: (row) => formatUsd(row.budget) }),
  { key: "goal", header: "Goals", render: (row) => formatUsd(row.goal) },
  sortableColumn("status", "Status", (row) => row.status, {
    render: (row) => <ToneBadge tone={STATUS_TONE[row.status]}>{row.status}</ToneBadge>,
  }),
  {
    key: "tags",
    header: "Tags",
    render: (row) => (
      <span className="flex gap-1">
        {row.tags.map((tag) => (
          <ToneBadge key={tag} tone="neutral">
            {tag}
          </ToneBadge>
        ))}
      </span>
    ),
  },
  sortableColumn("created", "Date Created", (row) => row.createdDate, {
    render: (row) => <DateTimeCell date={row.createdDate} time={row.createdTime} />,
  }),
];

const CREATE_FIELDS: readonly FormFieldSpec[] = [
  { id: "name", label: "Campaign Name", placeholder: "Enter campaign Name" },
  { id: "creator", label: "Creator", placeholder: "Enter campaign creator" },
  { id: "budget", label: "Budget (USD)", type: "number", placeholder: "0.00" },
  { id: "goal", label: "Goal (USD)", type: "number", placeholder: "0.00" },
  { id: "status", label: "Status", type: "select", placeholder: "Select status", options: CAMPAIGN_STATUSES },
];

const rowKey = (row: Campaign) => row.id;
const rowLabel = (row: Campaign) => row.name;
const searchText = (row: Campaign) => `${row.name} ${row.creator} ${row.tags.join(" ")}`;

/** Campaign: indicadores + tabela com filtros de status e faixa de orçamento. */
export default function CampaignScreen() {
  const [status, setStatus] = useState("");
  const [budgetRange, setBudgetRange] = useState("");
  const [creating, setCreating] = useState(false);

  const filterRow = useMemo(
    () => (row: Campaign) => (status === "" || row.status === status) && matchesRange(row.budget, BUDGET_RANGES, budgetRange),
    [status, budgetRange],
  );

  return (
    <>
      <KpiRow items={CAMPAIGN_KPIS} centered />
      <CrmDataTable
        columns={COLUMNS}
        rows={CAMPAIGNS}
        rowKey={rowKey}
        rowLabel={rowLabel}
        noun="Campaigns"
        searchText={searchText}
        searchPlaceholder="Search campaign..."
        selectable
        actions={["view", "edit", "delete"]}
        filterRow={filterRow}
        primaryAction={
          <ToneButton tone="primary" onClick={() => setCreating(true)}>
            <Icon name="tabler:plus" />
            Create Campaign
          </ToneButton>
        }
        filters={
          <>
            <FilterSelect icon="tabler:progress" placeholder="Status" options={CAMPAIGN_STATUSES} value={status} onChange={setStatus} className="w-37.5" />
            <FilterSelect
              icon="tabler:currency-dollar"
              placeholder="Budget Range"
              options={rangeOptions(BUDGET_RANGES)}
              value={budgetRange}
              onChange={setBudgetRange}
              className="w-50"
            />
          </>
        }
      />
      <FormModal open={creating} title="Create Campaign" fields={CREATE_FIELDS} submitLabel="Create Campaign" onClose={() => setCreating(false)} />
    </>
  );
}
