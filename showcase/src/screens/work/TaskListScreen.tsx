import { useMemo, useState } from "react";
import { Button, Checkbox, Table, type TableColumn } from "@ds";
import { MemberAvatar } from "./parts/MemberAvatar";
import { Icon } from "@/components/Icon";
import { TASK_PRIORITY_FILTERS, TASK_ROWS, TASK_STATUS_FILTERS, type TaskRow } from "@/data/work/tasks";
import { cn } from "@ds/lib/cn";
import { useClientPagination } from "@/lib/useClientPagination";
import { FilterSelect } from "./parts/FilterSelect";
import { ListToolbar } from "./parts/ListToolbar";
import { RowActions } from "./parts/RowActions";
import { TableFooter } from "./parts/TableFooter";
import { ToneBadge } from "./parts/ToneBadge";
import { goTo } from "./parts/navigate";
import { PRIORITY_TONE, TASK_STATUS_TONE } from "./parts/tones";
import { useRowSelection } from "./parts/useRowSelection";

const PAGE_SIZE_OPTIONS = ["5", "8", "10", "15", "20"] as const;
const DEFAULT_PAGE_SIZE = 8;

function Meta({ icon, children, danger = false }: { icon: string; children: string; danger?: boolean }) {
  return (
    <span className="inline-flex items-center gap-1.25">
      <Icon name={icon} className={cn("size-3.5", danger ? "text-ds-danger" : "text-ds-ink-muted-48")} />
      {children}
    </span>
  );
}

export default function TaskListScreen() {
  const [tasks, setTasks] = useState<readonly TaskRow[]>(TASK_ROWS);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("");
  const [priority, setPriority] = useState("");
  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE);
  const selection = useRowSelection();

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return tasks.filter(
      (task) =>
        (!needle || task.title.toLowerCase().includes(needle)) &&
        (!status || task.status === status) &&
        (!priority || task.priority === priority),
    );
  }, [tasks, query, status, priority]);

  const pagination = useClientPagination(filtered, pageSize);

  const removeTasks = (ids: ReadonlySet<string>) => {
    setTasks((current) => current.filter((task) => !ids.has(task.id)));
    selection.clear();
  };

  const columns: TableColumn<TaskRow>[] = [
    {
      key: "select",
      header: "",
      width: "3rem",
      render: (row) => (
        <Checkbox aria-label={`Select ${row.title}`} checked={selection.isSelected(row.id)} onChange={() => selection.toggle(row.id)} />
      ),
    },
    {
      key: "title",
      header: "Task Title",
      sortable: true,
      sortValue: (row) => row.title,
      render: (row) => (
        <div>
          <h5>
            <a href="#apps-task-details" className="hover:text-ds-primary">
              {row.title}
            </a>
          </h5>
          <p className="font-ds-text text-xs text-ds-ink-muted-48">
            {`Created: ${row.created} `}
            <small className="text-[11px]">{row.createdTime}</small>
          </p>
        </div>
      ),
    },
    {
      key: "assignee",
      header: "Assigned To",
      sortable: true,
      sortValue: (row) => row.assignee,
      render: (row) => (
        <div className="flex items-center gap-2.5">
          <MemberAvatar name={row.assignee} size="sm" />
          <div>
            <h6 className="font-semibold">{row.assignee}</h6>
            <p className="font-ds-text text-xs text-ds-ink-muted-48">{row.team}</p>
          </div>
        </div>
      ),
    },
    {
      key: "due",
      header: "Due Date",
      sortable: true,
      sortValue: (row) => row.due,
      render: (row) => <Meta icon="tabler:calendar" danger={row.overdue}>{row.due}</Meta>,
    },
    {
      key: "progress",
      header: "Progress",
      sortable: true,
      sortValue: (row) => row.subtasksDone / row.subtasksTotal,
      render: (row) => <Meta icon="tabler:list-details">{`${row.subtasksDone}/${row.subtasksTotal}`}</Meta>,
    },
    {
      key: "status",
      header: "Status",
      sortable: true,
      sortValue: (row) => row.status,
      render: (row) => (
        <ToneBadge tone={TASK_STATUS_TONE[row.status]} variant="outline">
          {row.status}
        </ToneBadge>
      ),
    },
    {
      key: "priority",
      header: "Priority",
      sortable: true,
      sortValue: (row) => row.priority,
      render: (row) => <ToneBadge tone={PRIORITY_TONE[row.priority]}>{row.priority}</ToneBadge>,
    },
    {
      key: "comments",
      header: "Comments",
      sortable: true,
      sortValue: (row) => row.comments,
      render: (row) => <Meta icon="tabler:messages">{String(row.comments)}</Meta>,
    },
    {
      key: "actions",
      header: "Actions",
      align: "center",
      render: (row) => (
        <RowActions subject={row.title} onView={() => goTo("apps-task-details")} onDelete={() => removeTasks(new Set([row.id]))} />
      ),
    },
  ];

  return (
    <Table
      density="compact"
      wrap={false}
      columns={columns}
      rows={pagination.pageRows}
      rowKey={(row) => row.id}
      footerLabel={false}
      empty="No tasks match the current filters."
      toolbar={
        <ListToolbar
          query={query}
          searchPlaceholder="Search task..."
          onQueryChange={(value) => {
            setQuery(value);
            pagination.setPage(1);
          }}
          selectedCount={selection.selected.size}
          onDeleteSelected={() => removeTasks(selection.selected)}
          filters={
            <>
              <FilterSelect
                icon="tabler:list-check"
                placeholder="Task Status"
                options={TASK_STATUS_FILTERS}
                value={status}
                onChange={(value) => {
                  setStatus(value);
                  pagination.setPage(1);
                }}
                className="w-38"
              />
              <FilterSelect
                icon="tabler:alert-triangle"
                placeholder="Priority"
                options={TASK_PRIORITY_FILTERS}
                value={priority}
                onChange={(value) => {
                  setPriority(value);
                  pagination.setPage(1);
                }}
                className="w-32.5"
              />
              <FilterSelect
                placeholder="Rows"
                required
                options={PAGE_SIZE_OPTIONS}
                value={String(pageSize)}
                onChange={(value) => {
                  setPageSize(Number(value));
                  pagination.setPage(1);
                }}
                className="w-17"
              />
            </>
          }
          trailing={
            <Button href="#apps-task-create">
              <Icon name="tabler:plus" className="me-1.5 inline size-4" />
              Add Task
            </Button>
          }
        />
      }
      footer={
        <TableFooter
          embedded
          page={pagination.page}
          totalPages={pagination.totalPages}
          summary={pagination.summary.replace("records", "tasks")}
          onPageChange={pagination.setPage}
        />
      }
    />
  );
}
