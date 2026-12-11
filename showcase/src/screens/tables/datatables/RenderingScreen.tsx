import { fetchEmployees } from "@/data/tables/repositories";
import type { EmployeeRow } from "@/data/tables/employees";
import { DataTable, type DataTableColumn } from "../parts/dataTable";
import { TablePanel } from "../parts/TablePanel";
import { useAsyncRows } from "../parts/useAsyncRows";

/** Maior ramal possível: o progresso é `ramal / 9999`. */
const MAX_EXTENSION = 9999;
const PERCENT = 100;
const LOW_SALARY_LIMIT = 250_000;
const MID_SALARY_LIMIT = 500_000;

const OFFICE_FLAGS: Readonly<Record<string, string>> = {
  Argentina: "🇦🇷",
  Gujarat: "🇮🇳",
  Germany: "🇩🇪",
  London: "🇬🇧",
  "New York": "🇺🇸",
  "San Francisco": "🇺🇸",
  Sydney: "🇦🇺",
  Tokyo: "🇯🇵",
};

const CURRENCY = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

const DOCS_LINKS = {
  cloudTables: "https://cloudtables.com",
  editor: "https://editor.datatables.net",
  dataTables: "https://datatables.net",
} as const;

/** Regra do original: cargos de A–G → CloudTables, H–R → Editor, demais → DataTables. */
function positionLink(position: string): string {
  const initial = position[0];
  if (initial < "H") return DOCS_LINKS.cloudTables;
  if (initial < "S") return DOCS_LINKS.editor;
  return DOCS_LINKS.dataTables;
}

function salaryTone(salary: number): string {
  if (salary < LOW_SALARY_LIMIT) return "text-ds-danger";
  if (salary < MID_SALARY_LIMIT) return "text-ds-warning";
  return "text-ds-success";
}

const COLUMNS: DataTableColumn<EmployeeRow>[] = [
  { id: "name", header: "Name", value: (row) => row.name },
  {
    id: "position",
    header: "Position",
    value: (row) => row.position,
    render: (row) => (
      <a href={positionLink(row.position)} target="_blank" rel="noreferrer" className="text-inherit hover:text-ds-primary">
        {row.position}
      </a>
    ),
  },
  {
    id: "office",
    header: "Office",
    value: (row) => row.office,
    render: (row) => (
      <span className="inline-flex items-center gap-3">
        <span aria-hidden className="text-ds-lead-airy leading-none">
          {OFFICE_FLAGS[row.office] ?? ""}
        </span>
        {row.office}
      </span>
    ),
  },
  {
    id: "progress",
    header: "Progress",
    value: (row) => row.extension,
    sortValue: (row) => Number(row.extension),
    render: (row) => (
      <div
        role="progressbar"
        aria-label={`Extension ${row.extension}`}
        aria-valuenow={Number(row.extension)}
        aria-valuemin={0}
        aria-valuemax={MAX_EXTENSION}
        className="flex h-2 w-full overflow-hidden rounded-ds-xs bg-ds-canvas-parchment"
      >
        <div className="bg-ds-primary" style={{ width: `${(Number(row.extension) / MAX_EXTENSION) * PERCENT}%` }} />
      </div>
    ),
  },
  { id: "startDate", header: "Start date", value: (row) => row.startDate },
  {
    id: "salary",
    header: "Salary",
    value: (row) => CURRENCY.format(Number(row.salary)),
    sortValue: (row) => Number(row.salary),
    render: (row) => <span className={salaryTone(Number(row.salary))}>{CURRENCY.format(Number(row.salary))}</span>,
  },
];

const getEmployeeKey = (row: EmployeeRow): string => `${row.name}|${row.startDate}`;

export default function RenderingScreen() {
  const { rows, loading } = useAsyncRows(fetchEmployees);
  return (
    <TablePanel title="Example" showPluginNote>
      <DataTable rows={rows} columns={COLUMNS} getRowKey={getEmployeeKey} loading={loading} />
    </TablePanel>
  );
}
