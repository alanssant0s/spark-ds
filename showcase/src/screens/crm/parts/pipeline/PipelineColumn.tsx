import type { DragEvent } from "react";
import { cn } from "@ds/lib/cn";
import { Icon } from "@/components/Icon";
import type { PipelineDeal, PipelineStage } from "@/data/crm/pipeline";
import { TONE_WASH } from "../tone";
import { PipelineCard, type PipelineCardProps } from "./PipelineCard";

export type PipelineColumnProps = Pick<PipelineCardProps, "onDragStart" | "onDragEnd" | "onDelete"> & {
  onMove: (dealId: string, stage: PipelineStage) => void;
  stage: PipelineStage;
  deals: readonly PipelineDeal[];
  /** Todos os estágios, para montar o menu "Move to" sem o estágio atual. */
  stages: readonly PipelineStage[];
  draggingId: string | null;
  highlighted: boolean;
  onDragOverStage: (stage: PipelineStage) => void;
  onDropOnStage: (event: DragEvent<HTMLElement>, stage: PipelineStage, beforeId?: string) => void;
  onAdd: (stage: PipelineStage) => void;
};

/** Coluna do pipeline: aceita cartões soltos (HTML5 drag and drop) e mostra a contagem no título. */
export function PipelineColumn({
  stage,
  deals,
  stages,
  draggingId,
  highlighted,
  onDragStart,
  onDragEnd,
  onDragOverStage,
  onDropOnStage,
  onMove,
  onDelete,
  onAdd,
}: PipelineColumnProps) {
  const moveTargets = stages.filter((candidate) => candidate.id !== stage.id);

  return (
    <section
      aria-label={`${stage.title} stage`}
      onDragOver={(event) => {
        event.preventDefault();
        onDragOverStage(stage);
      }}
      onDrop={(event) => onDropOnStage(event, stage)}
      className={cn(
        "w-85 min-w-84 border-e border-dashed border-ds-hairline transition-colors",
        TONE_WASH[stage.tone],
        highlighted && "ring-2 ring-inset ring-ds-primary/40",
      )}
    >
      <header className="flex items-center px-5 py-2.5">
        <h5>{`${stage.title} (${deals.length})`}</h5>
        <button
          type="button"
          aria-label={`Add deal to ${stage.title}`}
          onClick={() => onAdd(stage)}
          className="ms-auto inline-flex size-7.75 cursor-pointer items-center justify-center rounded-ds-full border-0 bg-ds-primary text-white transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ds-primary-focus"
        >
          <Icon name="tabler:plus" className="size-4" />
        </button>
      </header>
      <ul className="m-0 flex h-160 list-none flex-col gap-2.5 overflow-y-auto px-2.5">
        {deals.map((deal) => (
          <li key={deal.id}>
            <PipelineCard
              deal={deal}
              stage={stage}
              dragging={draggingId === deal.id}
              moveTargets={moveTargets}
              onDragStart={onDragStart}
              onDragEnd={onDragEnd}
              onDropOnCard={(event, beforeId) => {
                event.stopPropagation();
                onDropOnStage(event, stage, beforeId);
              }}
              onMove={(dealId, target) => onMove(dealId, target)}
              onDelete={onDelete}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
