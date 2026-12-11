import { useCallback, useState } from "react";
import { Button, type TableColumn } from "@ds";
import { Icon } from "@/components/Icon";
import { DataTableCard } from "@/components/blocks/DataTableCard";
import {
  PAYROLL_DEPARTMENTS,
  PAYROLL_PERIODS,
  PAYROLL_ROWS,
  PAYROLL_STATUSES,
  type PayrollRow,
} from "@/data/hrm/payroll";
import { PersonCell } from "./parts/PersonCell";
import { RowActions } from "./parts/RowActions";
import { StatusBadge } from "./parts/StatusBadge";
import { PAYROLL_TONES } from "./parts/statusTones";
import { FilterLabel, FilterSelect, matchesFilter, selectionColumn, usePageSize } from "./parts/tableControls";

const DEFAULT_PAGE_SIZE = 10;

/** Converte "$6,200" em número para ordenar colunas monetárias. */
function money(value: string): number {
  return Number(value.replace(/[^0-9.]/g, ""));
}

const columns: TableColumn<PayrollRow>[] = [
  selectionColumn((row) => row.name),
  { key: "id", header: "Employee ID", sortable: true, sortValue: (row) => row.id, render: (row) => row.id },
  {
    key: "name",
    header: "Employee Name",
    sortable: true,
    sortValue: (row) => row.name,
    render: (row) => <PersonCell name={row.name} email={row.email} />,
  },
  { key: "department", header: "Department", sortable: true, sortValue: (row) => row.department, render: (row) => row.department },
  { key: "designation", header: "Designation", sortable: true, sortValue: (row) => row.designation, render: (row) => row.designation },
  { key: "period", header: "Pay Period", sortable: true, sortValue: (row) => Date.parse(`1 ${row.period}`), render: (row) => row.period },
  { key: "base", header: "Base Salary", sortable: true, sortValue: (row) => money(row.baseSalary), render: (row) => row.baseSalary },
  { key: "allowances", header: "Allowances", sortable: true, sortValue: (row) => money(row.allowances), render: (row) => row.allowances },
  {
    key: "actual",
    header: "Actual Salary",
    sortable: true,
    sortValue: (row) => money(row.actualSalary),
    render: (row) => <strong>{row.actualSalary}</strong>,
  },
  { key: "deductions", header: "Deductions", sortable: true, sortValue: (row) => money(row.deductions), render: (row) => row.deductions },
  {
    key: "net",
    header: "Net Pay",
    sortable: true,
    sortValue: (row) => money(row.netPay),
    render: (row) => <strong>{row.netPay}</strong>,
  },
  {
    key: "status",
    header: "Status",
    sortable: true,
    sortValue: (row) => row.status,
    render: (row) => <StatusBadge status={row.status} tones={PAYROLL_TONES} />,
  },
  {
    key: "actions",
    header: "Actions",
    align: "center",
    render: (row) => <RowActions subject={row.name} actions={["view", "edit", "delete"]} />,
  },
];

const searchText = (row: PayrollRow) => `${row.id} ${row.name} ${row.email} ${row.department} ${row.designation}`;

export default function PayrollScreen() {
  const [department, setDepartment] = useState("");
  const [status, setStatus] = useState("");
  const [period, setPeriod] = useState("");
  const { pageSize, control: pageSizeControl } = usePageSize(DEFAULT_PAGE_SIZE);

  const filterRow = useCallback(
    (row: PayrollRow) =>
      matchesFilter(department, row.department) && matchesFilter(status, row.status) && matchesFilter(period, row.period),
    [department, status, period],
  );

  return (
    <DataTableCard
      columns={columns}
      rows={PAYROLL_ROWS}
      rowKey={(row) => row.id}
      searchText={searchText}
      searchPlaceholder="Search payroll records..."
      pageSize={pageSize}
      filterRow={filterRow}
      primaryAction={
        <>
          <Button size="md" href="#apps-hrm-create-salary-slip">
            <Icon name="tabler:plus" /> New Payroll
          </Button>
          {/* O tema coloca os filtros numa segunda linha, alinhados à esquerda. */}
          <div className="flex basis-full flex-wrap items-center gap-2.5 pt-0.5">
            <FilterLabel />
            <FilterSelect icon="tabler:layout" label="Department" widthClass="w-59.75" options={PAYROLL_DEPARTMENTS} value={department} onChange={setDepartment} />
            <FilterSelect icon="tabler:arrows-shuffle" label="Status" widthClass="w-45.25" options={PAYROLL_STATUSES} value={status} onChange={setStatus} />
            <FilterSelect icon="tabler:calendar" label="Pay Period" widthClass="w-46.5" options={PAYROLL_PERIODS} value={period} onChange={setPeriod} />
            {pageSizeControl}
          </div>
        </>
      }
    />
  );
}
