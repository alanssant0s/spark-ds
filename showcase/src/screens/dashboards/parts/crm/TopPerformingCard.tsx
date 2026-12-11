import { useMemo, useState } from "react";
import { Card, Pagination, Table, TextField, type TableColumn } from "@ds";
import { Icon } from "@/components/Icon";
import { TOP_PERFORMERS, type PerformerRow } from "@/data/dashboards/crm";
import { useClientPagination } from "@/lib/useClientPagination";

const PAGE_SIZE = 5;

const COLUMNS: TableColumn<PerformerRow>[] = [
  {
    key: "user",
    header: "User",
    render: (row) => (
      <span className="whitespace-nowrap">
        <h5 className="font-ds-secondary text-sm leading-normal font-normal text-ds-ink">{row.name}</h5>
        <span className="text-xs text-ds-ink-muted-48">{row.role}</span>
      </span>
    ),
  },
  { key: "leads", header: "Leads", sortable: true, sortValue: (row) => row.leads, render: (row) => row.leads },
  { key: "deals", header: "Deals", sortable: true, sortValue: (row) => row.deals, render: (row) => row.deals },
  { key: "tasks", header: "Tasks", sortable: true, sortValue: (row) => row.tasks, render: (row) => row.tasks },
  {
    key: "view",
    header: "•••",
    render: (row) => (
      <a href="#" aria-label={`View ${row.name}`} className="text-xl text-ds-ink-muted-48">
        <Icon name="tabler:eye" className="inline-block align-middle" />
      </a>
    ),
  },
];

/** "Top Performing": ranking de vendedores com busca e paginação. */
export function TopPerformingCard() {
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return needle ? TOP_PERFORMERS.filter((row) => row.name.toLowerCase().includes(needle)) : TOP_PERFORMERS;
  }, [query]);
  const pagination = useClientPagination(filtered, PAGE_SIZE);

  return (
    <Card
      className="h-full"
      title="Top Performing"
      flush
      actions={
        <TextField
          size="sm"
          value={query}
          placeholder="Search..."
          aria-label="Search performers"
          leading={<Icon name="tabler:search" className="size-4" />}
          className="w-40"
          onChange={(event) => {
            setQuery(event.target.value);
            pagination.setPage(1);
          }}
        />
      }
    >
      <Table
        appearance="flush"
        density="dense"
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
