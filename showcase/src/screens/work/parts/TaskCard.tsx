import type { DragHandlers, DropHandlers } from "./useDragAndDrop";
import { DropdownMenu } from "@ds";
import { Icon } from "@/components/Icon";
import type { KanbanCard, KanbanPriority } from "@/data/work/kanban";
import type { WorkTone } from "@/data/work/types";
import { cn } from "@ds/lib/cn";
import { SmallAvatar } from "./SmallAvatar";
import { ToneBadge, type ToneBadgeVariant } from "./ToneBadge";

const PRIORITY_BADGE: Record<KanbanPriority, { tone: WorkTone; variant: ToneBadgeVariant }> = {
  High: { tone: "danger", variant: "soft" },
  Normal: { tone: "success", variant: "soft" },
  Medium: { tone: "warning", variant: "soft" },
  Urgent: { tone: "danger", variant: "solid" },
  Completed: { tone: "success", variant: "soft" },
};

export type TaskCardProps = {
  card: KanbanCard;
  dragging: boolean;
  /** Item sob o cursor durante o arrasto: mostra a linha de inserção. */
  dropTarget: boolean;
  dragHandlers: DragHandlers;
  dropHandlers: DropHandlers;
  onDelete: (id: string) => void;
};

type StatProps = { icon: string; value: number; label: string };

function Stat({ icon, value, label }: StatProps) {
  return (
    <span className="inline-flex items-center gap-1" title={label}>
      <Icon name={icon} className="size-3.5" />
      <span aria-label={`${value} ${label}`}>{value}</span>
    </span>
  );
}

/** Cartão de tarefa do Kanban: prioridade, título, responsável e contadores. Arrastável. */
export function TaskCard({ card, dragging, dropTarget, dragHandlers, dropHandlers, onDelete }: TaskCardProps) {
  const badge = PRIORITY_BADGE[card.priority];
  return (
    <li
      {...dragHandlers}
      {...dropHandlers}
      className={cn(
        "cursor-grab rounded-ds-xs border border-ds-surface-pearl bg-ds-canvas p-5 shadow-[var(--shadow-ds-product)] transition-[opacity,box-shadow] hover:shadow-lg active:cursor-grabbing",
        dragging && "opacity-40",
        dropTarget && "ring-2 ring-ds-primary",
      )}
    >
      <div className="mb-2.75 flex items-center justify-between">
        <ToneBadge tone={badge.tone} variant={badge.variant} label>
          {card.priority}
        </ToneBadge>
        <DropdownMenu
          trigger={
            <button
              type="button"
              aria-label={`${card.title} options`}
              className="-mt-3 inline-flex size-7.75 items-center justify-center rounded-ds-xs text-ds-ink-muted-48 hover:bg-ds-surface-pearl"
            >
              <Icon name="tabler:dots-vertical" className="size-4" />
            </button>
          }
          items={[
            { id: "edit", label: "Edit", onSelect: () => undefined },
            { id: "delete", label: "Delete", danger: true, onSelect: () => onDelete(card.id) },
          ]}
        />
      </div>
      <h5 className="mb-2.5 text-ds-body text-ds-ink">
        <a href="#apps-task-details" draggable={false} className="hover:text-ds-primary">
          {card.title}
        </a>
      </h5>
      <div className="mb-2.5 flex items-center gap-2.5">
        <SmallAvatar name={card.assignee} size="md" />
        <span className="font-ds-text text-ds-body font-medium text-ds-ink-muted-48">{card.assignee}</span>
      </div>
      <div className="-mb-1.25 flex items-center justify-between font-ds-text text-ds-body text-ds-ink-muted-48">
        <span>{card.due}</span>
        <Stat icon="tabler:list-check" value={card.subtasks} label="subtasks" />
        <Stat icon="tabler:link" value={card.links} label="links" />
        <Stat icon="tabler:messages" value={card.comments} label="comments" />
      </div>
    </li>
  );
}
