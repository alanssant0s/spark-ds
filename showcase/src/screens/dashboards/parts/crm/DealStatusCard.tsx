import { useMemo, useState } from "react";
import { Avatar, Badge, Card, IconButton, Pagination, Select, Table, TextField, type BadgeTone, type TableColumn } from "@ds";
import { Icon } from "@/components/Icon";
import {
  DEALS,
  DEAL_PAGE_SIZES,
  DEAL_STATUS_OPTIONS,
  type DealRow,
  type DealStatus,
} from "@/data/dashboards/crm";
import type { Tone } from "@/data/dashboards/types";
import { useClientPagination } from "@/lib/useClientPagination";
import { InitialBadge } from "../InitialBadge";
import { PipelineBar } from "./PipelineBar";

const NOWRAP = "whitespace-nowrap";
const ALL_STATUSES = "all";
const DEFAULT_PAGE_SIZE = 5;

/** O DS não tem selo "info"; Paused usa o tom primário. */
const STATUS_TONE: Record<DealStatus, BadgeTone> = {
  Paused: "primary",
  New: "neutral",
  "Cold Lead": "warning",
  Canceled: "danger",
  "Deal Won": "success",
};

const AVATAR_TONES: Tone[] = ["primary", "success", "warning", "danger", "info", "secondary"];

const STATUS_FILTER_OPTIONS = [
  { value: ALL_STATUSES, label: "Deal Status" },
  ...DEAL_STATUS_OPTIONS.map((status) => ({ value: status, label: status })),
];
const PAGE_SIZE_OPTIONS = DEAL_PAGE_SIZES.map((size) => ({ value: String(size), label: String(size) }));

const COLUMNS: TableColumn<DealRow>[] = [
  { key: "id", header: "Deal ID", sortable: true, sortValue: (row) => row.id, render: (row) => row.id, className: NOWRAP },
  {
    key: "name",
    header: "Deal Name",
    sortable: true,
    sortValue: (row) => row.name,
    render: (row) => (
      <span className="inline-flex items-center gap-2.5 font-semibold whitespace-nowrap text-ds-ink">
        <InitialBadge text={row.name} tone={AVATAR_TONES[DEALS.indexOf(row) % AVATAR_TONES.length]} />
        {row.name}
      </span>
    ),
  },
  { key: "company", header: "Company", sortable: true, sortValue: (row) => row.company, render: (row) => row.company, className: NOWRAP },
  { key: "pipeline", header: "Pipeline", render: (row) => <PipelineBar stagesDone={row.stagesDone} stageTone={row.stageTone} /> },
  { key: "closing", header: "Closing Date", render: (row) => row.closingDate, className: NOWRAP },
  {
    key: "owner",
    header: "User Responsible",
    sortable: true,
    sortValue: (row) => row.owner,
    render: (row) => (
      <span className="inline-flex items-center gap-2.5 whitespace-nowrap">
        <Avatar name={row.owner} size="sm" className="shrink-0" />
        {row.owner}
      </span>
    ),
  },
  { key: "value", header: "Deal Value", render: (row) => row.value, className: NOWRAP },
  { key: "status", header: "Deal Status", className: NOWRAP, render: (row) => <Badge tone={STATUS_TONE[row.status]} className="whitespace-nowrap">{row.status}</Badge> },
  {
    key: "edit",
    header: "",
    render: (row) => (
      <IconButton label={`Edit ${row.name}`} size="sm" bordered>
        <Icon name="tabler:edit" />
      </IconButton>
    ),
  },
];

/** "Deal Status": tabela filtrável por status e busca, com pipeline por etapa e paginação. */
export function DealStatusCard() {
  const [status, setStatus] = useState(ALL_STATUSES);
  const [query, setQuery] = useState("");
  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE);

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return DEALS.filter(
      (deal) =>
        (status === ALL_STATUSES || deal.status === status) &&
        (!needle || `${deal.id} ${deal.name} ${deal.company} ${deal.owner}`.toLowerCase().includes(needle)),
    );
  }, [status, query]);
  const pagination = useClientPagination(filtered, pageSize);

  return (
    <Card
      title="Deal Status"
      flush
      actions={
        <>
          <span className="font-semibold text-ds-ink">Filter By:</span>
          <Select
            size="sm"
            aria-label="Filter by deal status"
            options={STATUS_FILTER_OPTIONS}
            value={status}
            onValueChange={(value) => {
              setStatus(value);
              pagination.setPage(1);
            }}
            className="w-36"
          />
          <TextField
            size="sm"
            value={query}
            placeholder="Search deals..."
            aria-label="Search deals"
            leading={<Icon name="tabler:search" className="size-4" />}
            className="w-44"
            onChange={(event) => {
              setQuery(event.target.value);
              pagination.setPage(1);
            }}
          />
          <Select
            size="sm"
            aria-label="Rows per page"
            options={PAGE_SIZE_OPTIONS}
            value={String(pageSize)}
            onValueChange={(value) => {
              setPageSize(Number(value));
              pagination.setPage(1);
            }}
            className="w-20"
          />
        </>
      }
    >
      <Table
        appearance="flush"
        density="compact"
        className="rounded-none! border-0! shadow-none!"
        columns={COLUMNS}
        rows={pagination.pageRows}
        rowKey={(row) => row.id}
        footerLabel={false}
        footer={
          <Pagination
            variant="pager"
            page={pagination.page}
            totalPages={pagination.totalPages}
            summary={pagination.summary.replace("records", "deals")}
            onPageChange={pagination.setPage}
          />
        }
      />
    </Card>
  );
}
