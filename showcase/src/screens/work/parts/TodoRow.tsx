import { Icon } from "@/components/Icon";
import type { TodoItem } from "@/data/work/todo";
import { cn } from "@ds/lib/cn";
import { MemberAvatarGroup } from "./MemberAvatarGroup";
import { ToneBadge } from "./ToneBadge";
import { PRIORITY_TONE, TASK_STATUS_TONE } from "./tones";

export type TodoRowProps = {
  item: TodoItem;
  onToggle: (id: string) => void;
  onOpen: (id: string) => void;
  onDelete: (id: string) => void;
};

/** Linha do Todo: alça, círculo de conclusão, título, responsáveis, status, metadados e prioridade. */
export function TodoRow({ item, onToggle, onOpen, onDelete }: TodoRowProps) {
  const status = item.completed ? "Completed" : item.status;
  return (
    <li className="group relative flex flex-wrap items-center gap-2.5 border-b border-ds-hairline px-5 py-2.5 font-ds-text text-ds-body text-ds-ink last:border-b-0">
      <Icon name="tabler:grip-horizontal" className="me-2.5 size-4 shrink-0 text-ds-ink-muted-80" />
      <button
        type="button"
        role="checkbox"
        aria-checked={item.completed}
        aria-label={`Mark "${item.title}" as ${item.completed ? "not done" : "done"}`}
        onClick={() => onToggle(item.id)}
        className={cn(
          "inline-flex size-4.5 shrink-0 items-center justify-center rounded-ds-full border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ds-primary-focus",
          item.completed ? "border-ds-success bg-ds-success text-ds-on-primary" : "border-ds-hairline bg-ds-canvas hover:border-ds-ink-muted-48",
        )}
      >
        {item.completed ? <Icon name="tabler:check" className="size-3" /> : null}
      </button>
      <button
        type="button"
        onClick={() => onOpen(item.id)}
        className={cn(
          "min-w-0 cursor-pointer bg-transparent p-0 text-left font-medium hover:text-ds-primary",
          item.completed && "text-ds-ink-muted-48 line-through",
        )}
      >
        {item.title}
      </button>
      <div className="ms-auto flex flex-wrap items-center justify-end gap-5">
        <MemberAvatarGroup names={item.assignees} size="xs" />
        <ToneBadge tone={TASK_STATUS_TONE[status]} variant="outline">
          {status}
        </ToneBadge>
        <ul className="flex items-center gap-3.25 text-end">
          <li className="flex items-center gap-1.75">
            <Icon name="tabler:calendar" className="size-4 text-ds-ink-muted-48" />
            <span className="font-semibold">{item.due}</span>
          </li>
          <li className="flex items-center gap-1.75">
            <Icon name="tabler:list-details" className="size-4 text-ds-ink-muted-48" />
            <span className="font-medium">{`${item.subtasksDone}/${item.subtasksTotal}`}</span>
          </li>
          <li className="flex items-center gap-1.75">
            <Icon name="tabler:messages" className="size-4 text-ds-ink-muted-48" />
            <span className="font-medium">{item.comments}</span>
          </li>
        </ul>
        <ToneBadge tone={PRIORITY_TONE[item.priority]} box>
          {item.priority}
        </ToneBadge>
      </div>
      <button
        type="button"
        aria-label={`Delete ${item.title}`}
        onClick={() => onDelete(item.id)}
        className="absolute end-1 top-1/2 inline-flex size-7 -translate-y-1/2 items-center justify-center rounded-ds-xs bg-ds-canvas text-ds-ink-muted-48 opacity-0 transition-opacity hover:bg-ds-danger/15 hover:text-ds-danger focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-ds-primary-focus group-hover:opacity-100"
      >
        <Icon name="tabler:trash" className="size-4" />
      </button>
    </li>
  );
}
