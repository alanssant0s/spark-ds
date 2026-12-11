import { useMemo, useState } from "react";
import { Checkbox, Table, type TableColumn } from "@ds";
import { Icon } from "@/components/Icon";
import { memberNames } from "@/data/work/members";
import { LIST_PROJECTS, PROJECT_DEADLINES, PROJECT_LIST_STATUSES, type ListProject } from "@/data/work/projects";
import { useClientPagination } from "@/lib/useClientPagination";
import { FilterSelect } from "./parts/FilterSelect";
import { IconTile } from "./parts/IconTile";
import { MemberAvatarGroup } from "./parts/MemberAvatarGroup";
import { RowActions } from "./parts/RowActions";
import { ListToolbar } from "./parts/ListToolbar";
import { TableFooter } from "./parts/TableFooter";
import { ToneBadge } from "./parts/ToneBadge";
import { ToneProgress } from "./parts/ToneProgress";
import { useRowSelection } from "./parts/useRowSelection";
import { ViewToggle } from "./parts/ViewToggle";

const PAGE_SIZE_OPTIONS = ["5", "8", "10", "15", "20"] as const;
const DEFAULT_PAGE_SIZE = 8;

export default function ProjectsListScreen() {
  const [projects, setProjects] = useState<readonly ListProject[]>(LIST_PROJECTS);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("");
  const [deadline, setDeadline] = useState("");
  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE);
  const selection = useRowSelection();

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return projects.filter(
      (project) => (!needle || project.name.toLowerCase().includes(needle)) && (!status || project.status === status),
    );
  }, [projects, query, status]);

  const pagination = useClientPagination(filtered, pageSize);

  const removeProjects = (ids: ReadonlySet<string>) => {
    setProjects((current) => current.filter((project) => !ids.has(project.id)));
    selection.clear();
  };

  const columns: TableColumn<ListProject>[] = [
    {
      key: "select",
      header: "",
      width: "3rem",
      render: (row) => (
        <Checkbox aria-label={`Select ${row.name}`} checked={selection.isSelected(row.id)} onChange={() => selection.toggle(row.id)} />
      ),
    },
    {
      key: "project",
      header: "Project",
      sortable: true,
      sortValue: (row) => row.name,
      render: (row) => (
        <div className="flex gap-5">
          <IconTile icon={row.icon} className="size-9 text-xl" />
          <div className="flex-1">
            <h5 className="mb-1.25 hover:text-ds-primary">
              <a href="#apps-projects-details">{row.name}</a>
            </h5>
            <p className="font-ds-text text-[11px] text-ds-ink-muted-48">{row.updated}</p>
          </div>
        </div>
      ),
    },
    { key: "members", header: "Members", render: (row) => <MemberAvatarGroup names={memberNames(row.memberIds)} size="xs" /> },
    {
      key: "status",
      header: "Status",
      sortable: true,
      sortValue: (row) => row.status,
      render: (row) => <ToneBadge tone={row.tone} label>
          {row.status}
        </ToneBadge>,
    },
    {
      key: "tasks",
      header: "Tasks",
      render: (row) => (
        <h5>
          {`${row.tasks.done}/${row.tasks.total} `}
          {row.tasks.done === row.tasks.total ? (
            <span aria-label="All tasks done" className="ms-1 inline-flex size-5 items-center justify-center rounded-ds-xs bg-ds-success align-middle text-ds-on-primary">
              <Icon name="tabler:check" className="size-3" />
            </span>
          ) : row.newTasks > 0 ? (
            <ToneBadge tone="secondary" variant="solid" className="ms-1">
              {`+${row.newTasks} New`}
            </ToneBadge>
          ) : null}
        </h5>
      ),
    },
    {
      key: "progress",
      header: "Progress",
      render: (row) => <ToneProgress value={row.barPercent} tone={row.tone} label={`${row.name} progress`} thickness="sm" />,
    },
    { key: "attachments", header: "Attachments", render: (row) => row.attachments },
    { key: "comments", header: "Comments", render: (row) => row.comments },
    {
      key: "due",
      header: "Due Date",
      sortable: true,
      sortValue: (row) => row.dueDate,
      render: (row) => row.dueDate,
    },
    {
      key: "actions",
      header: "Actions",
      align: "center",
      render: (row) => (
        <RowActions subject={row.name} onDelete={() => removeProjects(new Set([row.id]))} />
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
      empty="No projects match the current filters."
      toolbar={
        <ListToolbar
          query={query}
          searchPlaceholder="Search project name..."
          onQueryChange={(value) => {
            setQuery(value);
            pagination.setPage(1);
          }}
          selectedCount={selection.selected.size}
          onDeleteSelected={() => removeProjects(selection.selected)}
          filters={
            <>
              <FilterSelect
                icon="tabler:activity"
                placeholder="Status"
                options={PROJECT_LIST_STATUSES}
                value={status}
                onChange={(value) => {
                  setStatus(value);
                  pagination.setPage(1);
                }}
                className="w-45.25"
              />
              <FilterSelect
                icon="tabler:calendar-clock"
                placeholder="Deadline"
                options={PROJECT_DEADLINES}
                value={deadline}
                onChange={setDeadline}
                className="w-39.25"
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
          trailing={<ViewToggle active="list" />}
        />
      }
      footer={
        <TableFooter
          embedded
          page={pagination.page}
          totalPages={pagination.totalPages}
          summary={pagination.summary.replace("records", "projects")}
          onPageChange={pagination.setPage}
        />
      }
    />
  );
}
