import { useMemo, useState } from "react";
import { Card, IconButton, Pagination, Table, TextField, type TableColumn } from "@ds";
import { Icon } from "@/components/Icon";
import { CITY_PAGE_SIZE, TOP_CITIES, type CityWeather } from "@/data/dashboards/weather";
import { useClientPagination } from "@/lib/useClientPagination";

const COLUMNS: TableColumn<CityWeather>[] = [
  {
    key: "city",
    header: "City",
    sortable: true,
    sortValue: (row) => row.city,
    render: (row) => (
      <span className="block whitespace-nowrap">
        <span className="block font-medium text-ds-ink">{row.city}</span>
        <span className="block text-ds-fine-print text-ds-ink-muted-48">{row.condition}</span>
      </span>
    ),
  },
  { key: "temperature", header: "Temp", sortable: true, sortValue: (row) => Number.parseFloat(row.temperature), render: (row) => row.temperature },
  { key: "humidity", header: "Humidity", sortable: true, sortValue: (row) => Number.parseFloat(row.humidity), render: (row) => row.humidity },
  { key: "wind", header: "Wind", sortable: true, sortValue: (row) => Number.parseFloat(row.wind), render: (row) => <span className="whitespace-nowrap">{row.wind}</span> },
  {
    key: "view",
    header: "",
    render: (row) => (
      <IconButton label={`View ${row.city}`} size="sm" className="border-0">
        <Icon name="tabler:eye" />
      </IconButton>
    ),
  },
];

/** "Top Cities Weather": tabela com busca por cidade e paginação. */
export function TopCitiesCard() {
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return TOP_CITIES.filter((city) => !needle || `${city.city} ${city.condition}`.toLowerCase().includes(needle));
  }, [query]);
  const pagination = useClientPagination(filtered, CITY_PAGE_SIZE);

  return (
    <Card title="Top Cities Weather" flush className="h-full">
      <div className="px-5 pb-4">
        <TextField
          size="sm"
          value={query}
          placeholder="Search..."
          aria-label="Search cities"
          leading={<Icon name="tabler:search" className="size-4" />}
          onChange={(event) => {
            setQuery(event.target.value);
            pagination.setPage(1);
          }}
        />
      </div>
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
            summary={pagination.summary.replace("records", "cities")}
            onPageChange={pagination.setPage}
          />
        }
      />
    </Card>
  );
}
