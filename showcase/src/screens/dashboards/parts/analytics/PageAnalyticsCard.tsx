import { useMemo, useState } from "react";
import { Button, Card, Checkbox, IconButton, Pagination, Select, Table, TextField, type TableColumn } from "@ds";
import { Icon } from "@/components/Icon";
import {
  DEFAULT_PAGE_SIZE,
  PAGE_ANALYTICS,
  PAGE_SIZE_OPTIONS,
  type PageAnalyticsRow,
} from "@/data/dashboards/analytics";
import { useClientPagination } from "@/lib/useClientPagination";

/** "Page Analytics Overview": busca, linhas por página, seleção em lote e exclusão. */
export function PageAnalyticsCard() {
  const [rows, setRows] = useState<PageAnalyticsRow[]>(PAGE_ANALYTICS);
  const [query, setQuery] = useState("");
  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE);
  const [selected, setSelected] = useState<ReadonlySet<string>>(new Set());

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return needle ? rows.filter((row) => `${row.path} ${row.referral}`.toLowerCase().includes(needle)) : rows;
  }, [rows, query]);
  const pagination = useClientPagination(filtered, pageSize);

  const toggle = (id: string) =>
    setSelected((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const removeIds = (ids: ReadonlySet<string>) => {
    setRows((current) => current.filter((row) => !ids.has(row.id)));
    setSelected(new Set());
  };

  const columns: TableColumn<PageAnalyticsRow>[] = [
    {
      key: "select",
      width: "2.5rem",
      header: "",
      render: (row) => (
        <Checkbox
          aria-label={`Select ${row.path}`}
          checked={selected.has(row.id)}
          onChange={() => toggle(row.id)}
        />
      ),
    },
    { key: "path", header: "Page Path", sortable: true, sortValue: (row) => row.path, render: (row) => row.path },
    { key: "referral", header: "Top Referral Source", sortable: true, sortValue: (row) => row.referral, render: (row) => row.referral },
    {
      key: "views",
      header: "Page Views",
      sortable: true,
      sortValue: (row) => Number(row.views.replace(/,/g, "")),
      render: (row) => (
        <span className="inline-flex items-center gap-1.5">
          <Icon name="tabler:eye" /> {row.views}
        </span>
      ),
    },
    {
      key: "time",
      header: "Avg Time on Page",
      sortable: true,
      sortValue: (row) => row.avgTime,
      render: (row) => (
        <span className="inline-flex items-center gap-1.5">
          <Icon name="tabler:clock" /> {row.avgTime}
        </span>
      ),
    },
    { key: "bounce", header: "Bounce Rate", sortable: true, sortValue: (row) => parseFloat(row.bounceRate), render: (row) => row.bounceRate },
    { key: "conversion", header: "Conversion Rate", sortable: true, sortValue: (row) => parseFloat(row.conversionRate), render: (row) => row.conversionRate },
    {
      key: "actions",
      header: "Actions",
      align: "center",
      render: (row) => (
        <IconButton label={`Delete ${row.path}`} bordered onClick={() => removeIds(new Set([row.id]))}>
          <Icon name="tabler:trash" />
        </IconButton>
      ),
    },
  ];

  return (
    <Card
      title="Page Analytics Overview"
      flush
      actions={
        <>
          {selected.size > 0 ? (
            <Button size="sm" className="bg-ds-danger hover:bg-ds-danger" onClick={() => removeIds(selected)}>
              Delete Selected
            </Button>
          ) : null}
          <TextField
            size="sm"
            value={query}
            placeholder="Search pages..."
            aria-label="Search pages"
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
            className="w-28"
          />
        </>
      }
    >
      <Table
        appearance="flush"
        density="compact"
        className="rounded-none! border-0! shadow-none!"
        columns={columns}
        rows={pagination.pageRows}
        rowKey={(row) => row.id}
        footerLabel={false}
        footer={
          <Pagination
            variant="pager"
            page={pagination.page}
            totalPages={pagination.totalPages}
            summary={pagination.summary.replace("records", "entries")}
            onPageChange={pagination.setPage}
          />
        }
      />
    </Card>
  );
}
