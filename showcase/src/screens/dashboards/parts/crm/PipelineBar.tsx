import { Tooltip } from "@ds";
import { cn } from "@ds/lib/cn";
import { PIPELINE_STAGES, type DealRow } from "@/data/dashboards/crm";

const STAGE_TONE: Record<DealRow["stageTone"], string> = {
  success: "bg-ds-success",
  danger: "bg-ds-danger",
};

export type PipelineBarProps = Pick<DealRow, "stagesDone" | "stageTone">;

/** Cinco segmentos de etapa do funil; os concluídos usam a cor de resultado, os demais o cinza claro. */
export function PipelineBar({ stagesDone, stageTone }: PipelineBarProps) {
  return (
    <div className="flex gap-1" role="img" aria-label={`${stagesDone} of ${PIPELINE_STAGES.length} stages`}>
      {PIPELINE_STAGES.map((stage, index) => (
        <Tooltip key={stage} content={stage}>
          <span className={cn("h-1.5 w-6 rounded-full", index < stagesDone ? STAGE_TONE[stageTone] : "bg-ds-surface-pearl")} />
        </Tooltip>
      ))}
    </div>
  );
}
