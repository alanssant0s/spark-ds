import { Avatar, Badge } from "@ds";
import { TASKS, TASK_STATUS_TONE, type TaskRow } from "@/data/dashboards/projects";
import { LabeledValue } from "../LabeledValue";
import { WorkListCard } from "./WorkListCard";

const searchText = (row: TaskRow): string => `${row.name} ${row.assignee} ${row.status}`;

function renderTask(row: TaskRow) {
  return (
    <>
      <LabeledValue label={row.due} strong className="min-w-44">
        {row.name}
      </LabeledValue>
      <LabeledValue label="Due Date">{row.dueDate}</LabeledValue>
      <div className="flex shrink-0 items-center gap-2.5">
        <Avatar name={row.assignee} size="sm" className="shrink-0" />
        <LabeledValue label="Assigned To">{row.assignee}</LabeledValue>
      </div>
      <LabeledValue label="Status">
        <Badge tone={TASK_STATUS_TONE[row.status]}>{row.status}</Badge>
      </LabeledValue>
      <LabeledValue label="Total time spent">{row.timeSpent}</LabeledValue>
    </>
  );
}

/** "Tasks": lista paginada com prazo, responsável, status e tempo gasto. */
export function TasksCard() {
  return (
    <WorkListCard
      title="Tasks"
      rows={TASKS}
      rowKey={(row) => row.id}
      searchText={searchText}
      unit="tasks"
      summary={
        <>
          <strong>107</strong> Tasks completed out of <span className="font-medium">195</span>
        </>
      }
      renderRow={renderTask}
    />
  );
}
