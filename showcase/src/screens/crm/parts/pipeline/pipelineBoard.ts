import type { PipelineDeal, PipelineStageId } from "@/data/crm/pipeline";
import type { IsoDate } from "@/data/crm/types";

export type ClosingFilter = "Today" | "This Week" | "This Month";

export const CLOSING_FILTERS: readonly ClosingFilter[] = ["Today", "This Week", "This Month"];

/** Data de referência fixa da amostra: mantém "Today / This Week" determinístico e testável. */
export const PIPELINE_REFERENCE_DATE: IsoDate = "2025-06-20";

const DAYS_IN_WEEK = 7;
const MS_PER_DAY = 86_400_000;
const MONTH_PREFIX_LENGTH = 7;

function toDayNumber(date: IsoDate): number {
  const [year = 0, month = 1, day = 1] = date.split("-").map(Number);
  return Date.UTC(year, month - 1, day) / MS_PER_DAY;
}

/** `true` se `date` cai dentro da janela escolhida a partir da data de referência. */
export function matchesClosing(date: IsoDate, filter: ClosingFilter): boolean {
  const offset = toDayNumber(date) - toDayNumber(PIPELINE_REFERENCE_DATE);
  switch (filter) {
    case "Today":
      return offset === 0;
    case "This Week":
      return offset >= 0 && offset < DAYS_IN_WEEK;
    case "This Month":
      return date.slice(0, MONTH_PREFIX_LENGTH) === PIPELINE_REFERENCE_DATE.slice(0, MONTH_PREFIX_LENGTH);
  }
}

/**
 * Move `dealId` para `stage`. Se `beforeId` existir, entra antes desse cartão; senão, vai para o fim da coluna.
 * Função pura: devolve uma nova lista.
 */
export function moveDeal(deals: readonly PipelineDeal[], dealId: string, stage: PipelineStageId, beforeId?: string): PipelineDeal[] {
  const moving = deals.find((deal) => deal.id === dealId);
  if (!moving || dealId === beforeId) return [...deals];

  const rest = deals.filter((deal) => deal.id !== dealId);
  const moved: PipelineDeal = { ...moving, stage };
  const insertAt = beforeId ? rest.findIndex((deal) => deal.id === beforeId) : -1;
  if (insertAt === -1) return [...rest, moved];
  return [...rest.slice(0, insertAt), moved, ...rest.slice(insertAt)];
}
