import { useCallback, useState } from "react";
import { Button, ProgressBar, type TableColumn } from "@ds";
import { Icon } from "@/components/Icon";
import { DataTableCard } from "@/components/blocks/DataTableCard";
import {
  ATTENDANCE_ROWS,
  ATTENDANCE_STATUSES,
  SHIFT_TYPES,
  type AttendanceRow,
} from "@/data/hrm/attendance";
import { ATTENDANCE_STATS } from "@/data/hrm/stats";
import { MetricStatRow } from "./parts/MetricStatCard";
import { StatusBadge } from "./parts/StatusBadge";
import { APPROVAL_TONES, ATTENDANCE_TONES } from "./parts/statusTones";
import { FilterLabel, FilterSelect, matchesFilter, usePageSize } from "./parts/tableControls";

const DEFAULT_PAGE_SIZE = 10;

const columns: TableColumn<AttendanceRow>[] = [
  { key: "date", header: "Date", sortable: true, sortValue: (row) => row.date, render: (row) => row.date },
  {
    key: "status",
    header: "Status",
    sortable: true,
    sortValue: (row) => row.status,
    render: (row) => <StatusBadge status={row.status} tones={ATTENDANCE_TONES} />,
  },
  { key: "shift", header: "Shift Type", sortable: true, sortValue: (row) => row.shift, render: (row) => row.shift },
  { key: "in", header: "Clock In", sortable: true, sortValue: (row) => row.clockIn, render: (row) => row.clockIn },
  { key: "out", header: "Clock Out", sortable: true, sortValue: (row) => row.clockOut, render: (row) => row.clockOut },
  { key: "production", header: "Production", sortable: true, sortValue: (row) => row.production, render: (row) => row.production },
  { key: "break", header: "Break", sortable: true, sortValue: (row) => row.breakTime, render: (row) => row.breakTime },
  { key: "overtime", header: "Overtime", sortable: true, sortValue: (row) => row.overtime, render: (row) => row.overtime },
  {
    key: "progress",
    header: "Progress",
    // A barra é `w-full`; a largura fixa vem do wrapper para não competir com ela.
    render: (row) => (
      <div className="w-19">
        <ProgressBar
          value={row.progress?.value ?? 0}
          tone={row.progress?.tone ?? "primary"}
          label={`${row.date} progress`}
        />
      </div>
    ),
  },
  { key: "hours", header: "Total Hours", sortable: true, sortValue: (row) => row.totalHours, render: (row) => row.totalHours },
  { key: "leave", header: "Leave Type", sortable: true, sortValue: (row) => row.leaveType, render: (row) => row.leaveType },
  {
    key: "approval",
    header: "Approval",
    sortable: true,
    sortValue: (row) => row.approval,
    render: (row) => <StatusBadge status={row.approval} tones={APPROVAL_TONES} />,
  },
  { key: "by", header: "Approval By", sortable: true, sortValue: (row) => row.approvalBy, render: (row) => row.approvalBy },
];

const searchText = (row: AttendanceRow) => `${row.date} ${row.status} ${row.shift} ${row.leaveType}`;

export default function AttendanceScreen() {
  const [status, setStatus] = useState("");
  const [shift, setShift] = useState("");
  const { pageSize, control: pageSizeControl } = usePageSize(DEFAULT_PAGE_SIZE);

  const filterRow = useCallback(
    (row: AttendanceRow) => matchesFilter(status, row.status) && matchesFilter(shift, row.shift),
    [status, shift],
  );

  return (
    <>
      <MetricStatRow stats={ATTENDANCE_STATS} />
      <DataTableCard
        columns={columns}
        rows={ATTENDANCE_ROWS}
        rowKey={(row) => row.id}
        searchText={searchText}
        pageSize={pageSize}
        filterRow={filterRow}
        primaryAction={
          <Button className="gap-2.5">
            <Icon name="tabler:plus" className="size-3.5" /> Add Record
          </Button>
        }
        filters={
          <>
            <FilterLabel />
            <FilterSelect icon="tabler:user-check" label="Status" widthClass="w-34.75" options={ATTENDANCE_STATUSES} value={status} onChange={setStatus} />
            <FilterSelect icon="tabler:clock" label="Shift Type" widthClass="w-36.75" options={SHIFT_TYPES} value={shift} onChange={setShift} />
            {pageSizeControl}
          </>
        }
      />
    </>
  );
}
