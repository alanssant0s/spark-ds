import { useCallback, useState } from "react";
import { Button, type TableColumn } from "@ds";
import { Icon } from "@/components/Icon";
import { DataTableCard } from "@/components/blocks/DataTableCard";
import { DEPARTMENT_ROWS, DEPARTMENT_STATUSES, type DepartmentRow } from "@/data/hrm/departments";
import { PersonCell } from "./parts/PersonCell";
import { RowActions } from "./parts/RowActions";
import { StatusBadge } from "./parts/StatusBadge";
import { DEPARTMENT_TONES } from "./parts/statusTones";
import { FilterLabel, FilterSelect, matchesFilter, selectionColumn, usePageSize } from "./parts/tableControls";

const DEFAULT_PAGE_SIZE = 8;

const columns: TableColumn<DepartmentRow>[] = [
  selectionColumn((row) => row.name),
  { key: "name", header: "Department Name", sortable: true, sortValue: (row) => row.name, render: (row) => row.name },
  { key: "code", header: "Department Code", sortable: true, sortValue: (row) => row.code, render: (row) => row.code },
  { key: "head", header: "Head of Department (HOD)", render: (row) => <PersonCell name={row.head} size="xs" /> },
  { key: "staff", header: "Total Staff", sortable: true, sortValue: (row) => row.totalStaff, render: (row) => row.totalStaff },
  { key: "established", header: "Established", sortable: true, sortValue: (row) => Date.parse(row.established), render: (row) => row.established },
  {
    key: "status",
    header: "Status",
    sortable: true,
    sortValue: (row) => row.status,
    render: (row) => <StatusBadge status={row.status} tones={DEPARTMENT_TONES} />,
  },
  {
    key: "actions",
    header: "Actions",
    align: "center",
    render: (row) => <RowActions subject={row.name} actions={["edit", "delete"]} />,
  },
];

const searchText = (row: DepartmentRow) => `${row.name} ${row.code} ${row.head}`;

export default function DepartmentsScreen() {
  const [status, setStatus] = useState("");
  const { pageSize, control: pageSizeControl } = usePageSize(DEFAULT_PAGE_SIZE);

  const filterRow = useCallback((row: DepartmentRow) => matchesFilter(status, row.status), [status]);

  return (
    <DataTableCard
      columns={columns}
      rows={DEPARTMENT_ROWS}
      rowKey={(row) => row.code}
      searchText={searchText}
      searchPlaceholder="Search department..."
      pageSize={pageSize}
      filterRow={filterRow}
      primaryAction={
        <Button size="md">
          <Icon name="tabler:plus" /> New Department
        </Button>
      }
      filters={
        <>
          <FilterLabel />
          <FilterSelect icon="tabler:arrows-shuffle" label="Department Status" widthClass="w-49.75" options={DEPARTMENT_STATUSES} value={status} onChange={setStatus} />
          {pageSizeControl}
        </>
      }
    />
  );
}
