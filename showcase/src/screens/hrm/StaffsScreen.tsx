import { useCallback, useState } from "react";
import { Button, type TableColumn } from "@ds";
import { Icon } from "@/components/Icon";
import { DataTableCard } from "@/components/blocks/DataTableCard";
import { STAFF_DEPARTMENTS, STAFF_ROWS, STAFF_STATUSES, type StaffRow } from "@/data/hrm/staff";
import { CountryChip } from "./parts/CountryChip";
import { PersonCell } from "./parts/PersonCell";
import { RowActions } from "./parts/RowActions";
import { StatusBadge } from "./parts/StatusBadge";
import { STAFF_TONES } from "./parts/statusTones";
import { FilterLabel, FilterSelect, matchesFilter, selectionColumn, usePageSize } from "./parts/tableControls";

const DEFAULT_PAGE_SIZE = 10;
const PROFILE_HREF = "#apps-hrm-staff-profile";

const columns: TableColumn<StaffRow>[] = [
  selectionColumn((row) => row.name),
  {
    key: "id",
    header: "Staff ID",
    sortable: true,
    sortValue: (row) => row.id,
    render: (row) => (
      <a href={PROFILE_HREF} className="font-semibold text-ds-ink hover:text-ds-primary">
        {row.id}
      </a>
    ),
  },
  {
    key: "name",
    header: "Staff Name",
    sortable: true,
    sortValue: (row) => row.name,
    render: (row) => <PersonCell name={row.name} email={row.email} />,
  },
  { key: "phone", header: "Phone", sortable: true, sortValue: (row) => row.phone, render: (row) => row.phone },
  {
    key: "country",
    header: "Country",
    sortable: true,
    sortValue: (row) => row.country,
    render: (row) => <CountryChip label={row.country} isoCode={row.flag} />,
  },
  { key: "joined", header: "Joined", sortable: true, sortValue: (row) => Date.parse(row.joined), render: (row) => row.joined },
  { key: "role", header: "Role", sortable: true, sortValue: (row) => row.role, render: (row) => row.role },
  { key: "department", header: "Department", sortable: true, sortValue: (row) => row.department, render: (row) => row.department },
  {
    key: "status",
    header: "Status",
    sortable: true,
    sortValue: (row) => row.status,
    render: (row) => <StatusBadge status={row.status} tones={STAFF_TONES} />,
  },
  {
    key: "actions",
    header: "Actions",
    align: "center",
    render: (row) => <RowActions subject={row.name} actions={["view", "edit", "delete"]} />,
  },
];

const searchText = (row: StaffRow) => `${row.id} ${row.name} ${row.email} ${row.role} ${row.department}`;

export default function StaffsScreen() {
  const [department, setDepartment] = useState("");
  const [status, setStatus] = useState("");
  const { pageSize, control: pageSizeControl } = usePageSize(DEFAULT_PAGE_SIZE);

  const filterRow = useCallback(
    (row: StaffRow) => matchesFilter(department, row.department) && matchesFilter(status, row.status),
    [department, status],
  );

  return (
    <DataTableCard
      columns={columns}
      rows={STAFF_ROWS}
      rowKey={(row) => row.id}
      searchText={searchText}
      searchPlaceholder="Search staff..."
      pageSize={pageSize}
      filterRow={filterRow}
      primaryAction={
        <Button size="md" href="#apps-hrm-staff-add">
          <Icon name="tabler:plus" /> New Staff
        </Button>
      }
      filters={
        <>
          <FilterLabel />
          <FilterSelect icon="tabler:layout" label="Department" options={STAFF_DEPARTMENTS} value={department} onChange={setDepartment} />
          <FilterSelect icon="tabler:arrows-shuffle" label="Employment Status" widthClass="w-51" options={STAFF_STATUSES} value={status} onChange={setStatus} />
          {pageSizeControl}
        </>
      }
    />
  );
}
