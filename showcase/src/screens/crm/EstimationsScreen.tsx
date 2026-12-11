import { useMemo, useState } from "react";
import type { TableColumn } from "@ds";
import { Icon } from "@/components/Icon";
import { ESTIMATIONS, ESTIMATION_STATUSES, type Estimation, type EstimationStatus } from "@/data/crm/estimations";
import { ESTIMATION_KPIS } from "@/data/crm/kpis";
import type { Tone } from "@/data/crm/types";
import { BrandCell } from "./parts/BrandLogo";
import { sortableColumn } from "./parts/columns";
import { CrmDataTable } from "./parts/CrmDataTable";
import { DateTimeCell } from "./parts/DateTimeCell";
import { FilterSelect } from "./parts/FilterSelect";
import { FormModal, type FormFieldSpec } from "./parts/FormModal";
import { formatUsd } from "./parts/format";
import { KpiRow } from "./parts/KpiCard";
import { PersonCell } from "./parts/PersonCell";
import { matchesRange, rangeOptions, VALUE_RANGES } from "./parts/ranges";
import { ToneBadge } from "./parts/ToneBadge";
import { ToneButton } from "./parts/ToneButton";

const STATUS_TONE: Record<EstimationStatus, Tone> = {
  "In Review": "info",
  Approved: "success",
  Pending: "warning",
  Declined: "danger",
  Sent: "secondary",
};

const COLUMNS: TableColumn<Estimation>[] = [
  sortableColumn("id", "Estimate ID", (row) => row.id, { render: (row) => <strong className="font-semibold">{row.id}</strong> }),
  { key: "project", header: "Project", render: (row) => row.project },
  { key: "client", header: "Client", render: (row) => <BrandCell brand={row.brand} name={row.client} /> },
  sortableColumn("value", "Estimated Value", (row) => row.value, { render: (row) => formatUsd(row.value) }),
  { key: "by", header: "Estimated By", render: (row) => <PersonCell name={row.estimatedBy} photo={row.photo} size="sm" /> },
  sortableColumn("created", "Created", (row) => row.createdDate, {
    render: (row) => <DateTimeCell date={row.createdDate} time={row.createdTime} />,
  }),
  sortableColumn("close", "Expected Close", (row) => row.expectedClose, {
    render: (row) => <DateTimeCell date={row.expectedClose} time={row.expectedCloseTime} />,
  }),
  sortableColumn("status", "Status", (row) => row.status, {
    render: (row) => <ToneBadge tone={STATUS_TONE[row.status]}>{row.status}</ToneBadge>,
  }),
];

const CREATE_FIELDS: readonly FormFieldSpec[] = [
  { id: "project", label: "Project", placeholder: "Enter project name" },
  { id: "client", label: "Client", placeholder: "Enter client name" },
  { id: "value", label: "Estimated Value (USD)", type: "number", placeholder: "0.00" },
  { id: "by", label: "Estimated By", placeholder: "Enter estimator" },
  { id: "close", label: "Expected Close", type: "date" },
  { id: "status", label: "Status", type: "select", placeholder: "Select status", options: ESTIMATION_STATUSES },
];

const rowKey = (row: Estimation) => row.id;
const rowLabel = (row: Estimation) => row.id;
const searchText = (row: Estimation) => `${row.id} ${row.project} ${row.client} ${row.estimatedBy}`;

/** Estimations: indicadores + tabela com filtros de status e faixa de valor. */
export default function EstimationsScreen() {
  const [status, setStatus] = useState("");
  const [valueRange, setValueRange] = useState("");
  const [creating, setCreating] = useState(false);

  const filterRow = useMemo(
    () => (row: Estimation) => (status === "" || row.status === status) && matchesRange(row.value, VALUE_RANGES, valueRange),
    [status, valueRange],
  );

  return (
    <>
      <KpiRow items={ESTIMATION_KPIS} />
      <CrmDataTable
        columns={COLUMNS}
        rows={ESTIMATIONS}
        rowKey={rowKey}
        rowLabel={rowLabel}
        noun="Estimations"
        searchText={searchText}
        searchPlaceholder="Search deals..."
        selectable
        actions={["view", "edit", "delete"]}
        filterRow={filterRow}
        primaryAction={
          <ToneButton tone="primary" onClick={() => setCreating(true)}>
            <Icon name="tabler:plus" />
            New Estimation
          </ToneButton>
        }
        filters={
          <>
            <FilterSelect icon="tabler:progress" placeholder="Status" options={ESTIMATION_STATUSES} value={status} onChange={setStatus} className="w-35.25" />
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
      <FormModal open={creating} title="New Estimation" fields={CREATE_FIELDS} submitLabel="Add Estimation" onClose={() => setCreating(false)} />
    </>
  );
}
