import { useState } from "react";
import { Checkbox } from "@ds";
import { MemberAvatar } from "./MemberAvatar";
import { Icon } from "@/components/Icon";
import type { ProjectTaskItem } from "@/data/work/details";
import { ToneBadge } from "./ToneBadge";

/** Aba "Task List" de View Project: uma linha por tarefa, com checkbox funcional. */
export function ProjectTaskList({ tasks }: { tasks: readonly ProjectTaskItem[] }) {
  const [done, setDone] = useState<ReadonlySet<string>>(() => new Set(tasks.filter((task) => task.done).map((task) => task.id)));

  const toggle = (id: string) =>
    setDone((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  return (
    <ul className="space-y-1.5">
      {tasks.map((task) => (
        <li key={task.id} className="grid grid-cols-1 items-center gap-4 rounded-ds-md border border-ds-hairline p-2.5 lg:grid-cols-2">
          <div className="flex items-center gap-2.5">
            <Checkbox aria-label={`Complete ${task.title}`} checked={done.has(task.id)} onChange={() => toggle(task.id)} />
            <a
              href="#apps-task-details"
              className={`font-ds-text text-ds-caption font-medium hover:text-ds-primary ${done.has(task.id) ? "text-ds-ink-muted-48 line-through" : "text-ds-ink"}`}
            >
              {task.title}
            </a>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-1.5">
              <MemberAvatar name={task.assignee} size="sm" />
              <span className="font-ds-text text-ds-caption font-medium text-ds-ink">{task.assignee}</span>
            </div>
            <ToneBadge tone={task.statusTone} variant="solid">
              {task.status}
            </ToneBadge>
            <ul className="flex flex-wrap items-center gap-3.5 font-ds-text text-ds-caption text-ds-ink-muted-80">
              <li className="inline-flex items-center gap-1.5">
                <Icon name="tabler:calendar" className="size-4" />
                <span className="font-semibold text-ds-ink">{task.due}</span>
              </li>
              <li className="inline-flex items-center gap-1.5">
                <Icon name="tabler:list-details" className="size-4" />
                <span className="font-medium text-ds-ink">{task.subtasks}</span>
              </li>
              <li className="inline-flex items-center gap-1.5">
                <Icon name="tabler:message" className="size-4" />
                <span className="font-medium text-ds-ink">{task.comments}</span>
              </li>
            </ul>
          </div>
        </li>
      ))}
    </ul>
  );
}
