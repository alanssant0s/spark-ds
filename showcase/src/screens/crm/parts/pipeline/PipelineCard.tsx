import type { DragEvent } from "react";
import { Card, DropdownMenu, IconButton, type DropdownItem } from "@ds";
import { cn } from "@ds/lib/cn";
import { Icon } from "@/components/Icon";
import { OWNER_PHOTO, type PipelineDeal, type PipelineStage } from "@/data/crm/pipeline";
import { BigAvatar } from "../BigAvatar";
import { formatDate, formatUsd } from "../format";
import { PlainLink } from "../PlainLink";

export type PipelineCardProps = {
  deal: PipelineDeal;
  /** Estágio atual: define o rodapé do cartão (aberto, ganho ou perdido). */
  stage: PipelineStage;
  dragging: boolean;
  /** Estágios de destino do menu "Move to" (alternativa por teclado ao arrastar). */
  moveTargets: readonly PipelineStage[];
  onDragStart: (event: DragEvent<HTMLDivElement>, dealId: string) => void;
  onDragEnd: () => void;
  onDropOnCard: (event: DragEvent<HTMLDivElement>, dealId: string) => void;
  onMove: (dealId: string, stage: PipelineStage) => void;
  onDelete: (dealId: string) => void;
};

const AMOUNT_CLASS = "font-semibold text-ds-ink-muted-80";
const LOST_AMOUNT_CLASS = "font-semibold text-ds-danger";

function Footer({ deal, stage }: { deal: PipelineDeal; stage: PipelineStage }) {
  if (stage.kind === "open") {
    return (
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5 text-sm">
          <span className="flex items-center gap-1.5" title="Comments">
            <Icon name="tabler:message" className="size-4 text-ds-ink-muted-48" />
            {deal.comments ?? 0}
          </span>
          <span className="flex items-center gap-1.5" title="Tasks">
            <Icon name="tabler:list-check" className="size-4 text-ds-ink-muted-48" />
            {deal.tasks ?? 0}
          </span>
        </div>
        <span className={AMOUNT_CLASS}>{formatUsd(deal.value)}</span>
      </div>
    );
  }
  const won = stage.kind === "won";
  return (
    <div className="flex items-center justify-between">
      <span className="flex items-center gap-2.5">
        <Icon name={won ? "tabler:medal" : "tabler:x"} className={cn("size-4", won ? "text-ds-success" : "text-ds-danger")} />
        {won ? "Won" : "Lost"}
      </span>
      <span className={won ? AMOUNT_CLASS : LOST_AMOUNT_CLASS}>{formatUsd(deal.value)}</span>
    </div>
  );
}

/** Cartão arrastável do pipeline. Soltar sobre ele insere o cartão arrastado antes dele. */
export function PipelineCard({ deal, stage, dragging, moveTargets, onDragStart, onDragEnd, onDropOnCard, onMove, onDelete }: PipelineCardProps) {
  const menu: DropdownItem[] = [
    { id: "share", label: "Share", icon: <Icon name="tabler:share" />, onSelect: () => undefined },
    { id: "edit", label: "Edit", icon: <Icon name="tabler:edit" />, onSelect: () => undefined },
    { id: "assign", label: "Assign", icon: <Icon name="tabler:user-check" />, onSelect: () => undefined },
    ...moveTargets.map((target, index) => ({
      id: `move-${target.id}`,
      label: `Move to ${target.title}`,
      icon: <Icon name="tabler:arrows-shuffle" />,
      dividerBefore: index === 0,
      onSelect: () => onMove(deal.id, target),
    })),
    { id: "delete", label: "Delete", icon: <Icon name="tabler:trash" />, danger: true, dividerBefore: true, onSelect: () => onDelete(deal.id) },
  ];
  const dateTone = stage.kind === "won" ? "text-ds-success" : stage.kind === "lost" ? "text-ds-danger" : "";
  const ownerPhoto = OWNER_PHOTO[deal.owner];

  return (
    <div
      draggable
      onDragStart={(event) => onDragStart(event, deal.id)}
      onDragEnd={onDragEnd}
      onDrop={(event) => onDropOnCard(event, deal.id)}
      className={cn("cursor-grab transition-opacity active:cursor-grabbing", dragging && "opacity-40")}
    >
      <Card className="shadow! hover:shadow-lg!">
        <div className="mb-2.5 flex items-start">
          <div className="min-w-0">
            <h5>
              <PlainLink>{deal.title}</PlainLink>
            </h5>
            <small className="text-ds-ink-muted-48">{deal.company}</small>
          </div>
          <div className="ms-auto">
            <DropdownMenu
              trigger={
                <IconButton label={`Options for ${deal.title}`} size="md" className="size-7.75! text-ds-ink-muted-48! hover:bg-ds-surface-pearl!">
                  <Icon name="tabler:dots-vertical" className="size-4" />
                </IconButton>
              }
              items={menu}
            />
          </div>
        </div>
        <div className="mb-2.5 flex items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-1.25">
            <BigAvatar name={deal.owner} photo={ownerPhoto} size="xs" />
            <span className="truncate font-medium text-ds-ink-muted-48">{deal.owner}</span>
          </div>
          <div className="flex items-center gap-1.25">
            <Icon name="tabler:calendar-clock" className={cn("size-3.5", dateTone)} />
            <h5 className="whitespace-nowrap">{deal.dueLabel ?? formatDate(deal.dueDate)}</h5>
          </div>
        </div>
        <Footer deal={deal} stage={stage} />
      </Card>
    </div>
  );
}
