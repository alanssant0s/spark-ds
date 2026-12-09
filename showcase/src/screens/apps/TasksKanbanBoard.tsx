import { useState, type DragEvent } from "react";
import { Avatar, Badge, Text, type BadgeTone } from "@innova/design-system";
import { TASK_STATUS_LABEL, type TaskItem } from "../../data/mock";

const PRIORITY_TONE: Record<TaskItem["priority"], BadgeTone> = {
  high: "danger",
  medium: "warning",
  low: "neutral",
};

const COLUMNS: TaskItem["status"][] = ["todo", "doing", "done"];

type TasksKanbanBoardProps = {
  tasks: TaskItem[];
  onMove: (taskId: string, status: TaskItem["status"]) => void;
};

export function TasksKanbanBoard({ tasks, onMove }: TasksKanbanBoardProps) {
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [overStatus, setOverStatus] = useState<TaskItem["status"] | null>(null);

  const onDragStart = (event: DragEvent<HTMLElement>, taskId: string) => {
    event.dataTransfer.setData("text/task-id", taskId);
    event.dataTransfer.effectAllowed = "move";
    setDraggingId(taskId);
  };

  const onDragEnd = () => {
    setDraggingId(null);
    setOverStatus(null);
  };

  const onDragOverColumn = (event: DragEvent<HTMLElement>, status: TaskItem["status"]) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
    if (overStatus !== status) setOverStatus(status);
  };

  const onDropColumn = (event: DragEvent<HTMLElement>, status: TaskItem["status"]) => {
    event.preventDefault();
    const taskId =
      event.dataTransfer.getData("text/task-id") ||
      event.dataTransfer.getData("text/plain");
    if (taskId) onMove(taskId, status);
    setDraggingId(null);
    setOverStatus(null);
  };

  return (
    <div className="grid gap-4 lg:grid-cols-3">
      {COLUMNS.map((status) => {
        const cards = tasks.filter((task) => task.status === status);
        const isOver = overStatus === status;

        return (
          <section
            key={status}
            onDragOver={(event) => onDragOverColumn(event, status)}
            onDragLeave={() => {
              if (overStatus === status) setOverStatus(null);
            }}
            onDrop={(event) => onDropColumn(event, status)}
            className={`rounded-ds-lg p-3 transition-colors duration-150 ${
              isOver
                ? "bg-ds-primary/10 ring-2 ring-ds-primary/30 ring-inset"
                : "bg-ds-surface-pearl/80"
            }`}
          >
            <div className="mb-3 flex items-center justify-between px-1">
              <Text variant="caption-strong">{TASK_STATUS_LABEL[status]}</Text>
              <Badge tone="neutral">{cards.length}</Badge>
            </div>

            <div className="min-h-28 space-y-2">
              {cards.map((task) => {
                const isDragging = draggingId === task.id;
                return (
                  <article
                    key={task.id}
                    draggable
                    onDragStart={(event) => onDragStart(event, task.id)}
                    onDragEnd={onDragEnd}
                    className={`cursor-grab rounded-ds-md border border-ds-hairline bg-ds-canvas p-3 shadow-sm transition active:cursor-grabbing ${
                      isDragging
                        ? "scale-[0.98] opacity-40 shadow-none"
                        : "hover:border-ds-primary/25 hover:shadow-md"
                    }`}
                  >
                    <div className="mb-2 flex items-start justify-between gap-2">
                      <Text variant="body-strong">{task.title}</Text>
                      <Badge tone={PRIORITY_TONE[task.priority]}>{task.priority}</Badge>
                    </div>
                    <div className="mb-2 flex flex-wrap gap-1">
                      {task.tags.map((tag) => (
                        <Badge key={tag} tone="neutral">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Avatar name={task.assignee} size="sm" />
                        <Text variant="caption" tone="muted-80">
                          {task.assignee}
                        </Text>
                      </div>
                      <Text variant="fine-print" tone="muted-48">
                        {task.due}
                      </Text>
                    </div>
                  </article>
                );
              })}

              {cards.length === 0 ? (
                <div
                  className={`flex min-h-24 items-center justify-center rounded-ds-md border border-dashed px-3 py-6 ${
                    isOver ? "border-ds-primary/40 bg-ds-primary/5" : "border-ds-hairline"
                  }`}
                >
                  <Text variant="caption" tone="muted-48">
                    Solte aqui
                  </Text>
                </div>
              ) : null}
            </div>
          </section>
        );
      })}
    </div>
  );
}
