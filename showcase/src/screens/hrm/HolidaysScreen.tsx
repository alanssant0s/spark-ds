import { Button, type TableColumn } from "@ds";
import { Icon } from "@/components/Icon";
import { DataTableCard } from "@/components/blocks/DataTableCard";
import { HOLIDAY_ROWS, type HolidayRow } from "@/data/hrm/holidays";
import { HOLIDAY_STATS } from "@/data/hrm/stats";
import { RowActions } from "./parts/RowActions";
import { StatusBadge } from "./parts/StatusBadge";
import { SummaryStatRow } from "./parts/SummaryStatRow";
import { HOLIDAY_TONES } from "./parts/statusTones";
import { selectionColumn, usePageSize } from "./parts/tableControls";

const DEFAULT_PAGE_SIZE = 10;

/** Limita a largura e libera a quebra de linha nas colunas de texto longo, como no tema. */
const WRAP_NAME = "max-w-44 whitespace-normal";
const WRAP_DESCRIPTION = "max-w-72 whitespace-normal";

const columns: TableColumn<HolidayRow>[] = [
  selectionColumn((row) => row.name),
  { key: "name", header: "Holiday Name", className: WRAP_NAME, sortable: true, sortValue: (row) => row.name, render: (row) => row.name },
  { key: "date", header: "Date", sortable: true, sortValue: (row) => Date.parse(row.date), render: (row) => row.date },
  { key: "day", header: "Day", sortable: true, sortValue: (row) => row.day, render: (row) => row.day },
  { key: "description", header: "Description", className: WRAP_DESCRIPTION, render: (row) => row.description },
  {
    key: "status",
    header: "Status",
    sortable: true,
    sortValue: (row) => row.status,
    render: (row) => <StatusBadge status={row.status} tones={HOLIDAY_TONES} />,
  },
  { key: "optional", header: "Optional", sortable: true, sortValue: (row) => row.optional, render: (row) => (row.optional ? "Yes" : "No") },
  { key: "created", header: "Created On", sortable: true, sortValue: (row) => Date.parse(row.createdOn), render: (row) => row.createdOn },
  { key: "addedBy", header: "Added By", sortable: true, sortValue: (row) => row.addedBy, render: (row) => row.addedBy },
  {
    key: "actions",
    header: "Actions",
    align: "center",
    render: (row) => <RowActions subject={row.name} actions={["edit", "delete"]} />,
  },
];

const searchText = (row: HolidayRow) => `${row.name} ${row.description} ${row.day}`;

export default function HolidaysScreen() {
  const { pageSize, control: pageSizeControl } = usePageSize(DEFAULT_PAGE_SIZE);

  return (
    <>
      <SummaryStatRow stats={HOLIDAY_STATS} />
      <DataTableCard
        columns={columns}
        rows={HOLIDAY_ROWS}
        rowKey={(row) => row.name}
        searchText={searchText}
        searchPlaceholder="Search holidays..."
        pageSize={pageSize}
        filters={
          <>
            <Button size="md">
              <Icon name="tabler:plus" /> Add Holiday
            </Button>
            {pageSizeControl}
          </>
        }
      />
    </>
  );
}
