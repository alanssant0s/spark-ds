import { useMemo, useState } from "react";
import { Icon } from "@/components/Icon";
import { DEALS, DEAL_STAGES, type Deal } from "@/data/crm/deals";
import { DEAL_KPIS } from "@/data/crm/kpis";
import { BrandCell } from "./parts/BrandLogo";
import { CrmDataTable } from "./parts/CrmDataTable";
import { FilterSelect } from "./parts/FilterSelect";
import { FormModal, type FormFieldSpec } from "./parts/FormModal";
import { formatDate, formatUsd } from "./parts/format";
import { KpiRow } from "./parts/KpiCard";
import { PlainLink } from "./parts/PlainLink";
import { ProbabilityBars } from "./parts/ProbabilityBars";
import { AMOUNT_RANGES, matchesRange, rangeOptions } from "./parts/ranges";
import { sortableColumn } from "./parts/columns";
import type { TableColumn } from "@ds";
import { ToneButton } from "./parts/ToneButton";

const COLUMNS: TableColumn<Deal>[] = [
  sortableColumn("name", "Deal Name", (deal) => deal.name, { render: (deal) => <PlainLink>{deal.name}</PlainLink> }),
  { key: "company", header: "Company", render: (deal) => <BrandCell brand={deal.brand} name={deal.company} /> },
  sortableColumn("amount", "Amount (USD)", (deal) => deal.amount, { render: (deal) => formatUsd(deal.amount) }),
  sortableColumn("stage", "Status", (deal) => deal.stage, { render: (deal) => deal.stage }),
  sortableColumn("probability", "Probability", (deal) => deal.probability, {
    render: (deal) => <ProbabilityBars probability={deal.probability} />,
  }),
  sortableColumn("closing", "Closing Date", (deal) => deal.closingDate, {
    render: (deal) => formatDate(deal.closingDate, "day-month"),
  }),
];

const CREATE_FIELDS: readonly FormFieldSpec[] = [
  { id: "name", label: "Deal Name", placeholder: "Enter deal name" },
  { id: "company", label: "Company", placeholder: "Enter company" },
  { id: "amount", label: "Amount (USD)", type: "number", placeholder: "0.00" },
  { id: "stage", label: "Status", type: "select", placeholder: "Select status", options: DEAL_STAGES },
  { id: "closing", label: "Closing Date", type: "date" },
];

const rowKey = (deal: Deal) => deal.id;
const rowLabel = (deal: Deal) => deal.name;
const searchText = (deal: Deal) => `${deal.name} ${deal.company}`;

/** Deals: indicadores + tabela com filtros de estágio e faixa de valor. */
export default function DealsScreen() {
  const [stage, setStage] = useState("");
  const [amountRange, setAmountRange] = useState("");
  const [creating, setCreating] = useState(false);

  const filterRow = useMemo(
    () => (deal: Deal) => (stage === "" || deal.stage === stage) && matchesRange(deal.amount, AMOUNT_RANGES, amountRange),
    [stage, amountRange],
  );

  return (
    <>
      <KpiRow items={DEAL_KPIS} centered />
      <CrmDataTable
        columns={COLUMNS}
        rows={DEALS}
        rowKey={rowKey}
        rowLabel={rowLabel}
        noun="Deals"
        searchText={searchText}
        searchPlaceholder="Search deals..."
        selectable
        actions={["view", "edit", "delete"]}
        filterRow={filterRow}
        primaryAction={
          <ToneButton tone="primary" onClick={() => setCreating(true)}>
            <Icon name="tabler:plus" />
            Create Deal
          </ToneButton>
        }
        filters={
          <>
            <FilterSelect icon="tabler:arrows-shuffle" placeholder="Stage" options={DEAL_STAGES} value={stage} onChange={setStage} className="w-42" />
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
      <FormModal open={creating} title="Create Deal" fields={CREATE_FIELDS} submitLabel="Create Deal" onClose={() => setCreating(false)} />
    </>
  );
}
