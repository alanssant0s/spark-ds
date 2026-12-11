import { useCallback, useState } from "react";
import { Button, type TableColumn } from "@ds";
import { Icon } from "@/components/Icon";
import { DataTableCard } from "@/components/blocks/DataTableCard";
import {
  LEAVE_DEPARTMENTS,
  LEAVE_ROWS,
  LEAVE_STATUSES,
  LEAVE_TYPES,
  type LeaveRow,
} from "@/data/hrm/leaves";
import { LEAVE_STATS } from "@/data/hrm/stats";
import { MetricStatRow } from "./parts/MetricStatCard";
import { PersonCell } from "./parts/PersonCell";
import { RowActions, type RowActionKind } from "./parts/RowActions";
import { StatusBadge } from "./parts/StatusBadge";
import { LEAVE_TONES } from "./parts/statusTones";
import { FilterLabel, FilterSelect, matchesFilter, selectionColumn, usePageSize } from "./parts/tableControls";

const DEFAULT_PAGE_SIZE = 10;

/** Pendentes ganham aprovar/rejeitar; os demais, apenas visualizar. */
function actionsFor(row: LeaveRow): RowActionKind[] {
  return row.status === "Pending" ? ["approve", "reject", "edit", "delete"] : ["view", "edit", "delete"];
}

const columns: TableColumn<LeaveRow>[] = [
  selectionColumn((row) => row.employee),
  { key: "id", header: "Employee ID", sortable: true, sortValue: (row) => row.employeeId, render: (row) => row.employeeId },
  { key: "employee", header: "Employee", sortable: true, sortValue: (row) => row.employee, render: (row) => <PersonCell name={row.employee} /> },
  { key: "department", header: "Department", sortable: true, sortValue: (row) => row.department, render: (row) => row.department },
  { key: "from", header: "Date From", sortable: true, sortValue: (row) => Date.parse(row.from), render: (row) => row.from },
  { key: "to", header: "Date To", sortable: true, sortValue: (row) => Date.parse(row.to), render: (row) => row.to },
  { key: "type", header: "Leave Type", sortable: true, sortValue: (row) => row.leaveType, render: (row) => row.leaveType },
  { key: "reason", header: "Reason", className: "max-w-40 whitespace-normal", render: (row) => row.reason },
  {
    key: "status",
    header: "Status",
    sortable: true,
    sortValue: (row) => row.status,
    render: (row) => <StatusBadge status={row.status} tones={LEAVE_TONES} />,
  },
  { key: "applied", header: "Applied On", sortable: true, sortValue: (row) => Date.parse(row.appliedOn), render: (row) => row.appliedOn },
  { key: "approvedBy", header: "Approved By", sortable: true, sortValue: (row) => row.approvedBy, render: (row) => row.approvedBy },
  {
    key: "actions",
    header: "Actions",
    align: "center",
    render: (row) => <RowActions subject={row.employee} actions={actionsFor(row)} />,
  },
];

const searchText = (row: LeaveRow) => `${row.employeeId} ${row.employee} ${row.department} ${row.leaveType} ${row.reason}`;

export default function LeavesScreen() {
  const [leaveType, setLeaveType] = useState("");
  const [status, setStatus] = useState("");
  const [department, setDepartment] = useState("");
  const { pageSize, control: pageSizeControl } = usePageSize(DEFAULT_PAGE_SIZE);

  const filterRow = useCallback(
    (row: LeaveRow) =>
      matchesFilter(leaveType, row.leaveType) && matchesFilter(status, row.status) && matchesFilter(department, row.department),
    [leaveType, status, department],
  );

  return (
    <>
      <MetricStatRow stats={LEAVE_STATS} />
      <DataTableCard
        columns={columns}
        rows={LEAVE_ROWS}
        rowKey={(row) => row.employeeId}
        searchText={searchText}
        searchPlaceholder="Search leave records..."
        pageSize={pageSize}
        filterRow={filterRow}
        primaryAction={
          <Button size="md" href="#apps-hrm-leave-add">
            <Icon name="tabler:plus" /> Add Leave
          </Button>
        }
        filters={
          <>
            <FilterLabel />
            <FilterSelect icon="tabler:file-text" label="Leave Type" widthClass="w-45" options={LEAVE_TYPES} value={leaveType} onChange={setLeaveType} />
            <FilterSelect icon="tabler:box" label="Status" widthClass="w-35.25" options={LEAVE_STATUSES} value={status} onChange={setStatus} />
            <FilterSelect icon="tabler:users" label="Department" widthClass="w-38.75" options={LEAVE_DEPARTMENTS} value={department} onChange={setDepartment} />
            {pageSizeControl}
          </>
        }
      />
    </>
  );
}
