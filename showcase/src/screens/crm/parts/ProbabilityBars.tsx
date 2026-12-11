import { cn } from "@ds/lib/cn";

const BAR_COUNT = 5;
const PERCENT_PER_BAR = 100 / BAR_COUNT;

type BarLevel = "full" | "half" | "faint";

const SUCCESS_CLASS: Record<BarLevel, string> = {
  full: "bg-ds-success",
  half: "bg-ds-success/50",
  faint: "bg-ds-success/25",
};

/** Cinco barras: as cheias seguem `floor(p / 20)`, a seguinte fica a 50% se houver resto e a 25% se não. */
function levelAt(index: number, probability: number): BarLevel {
  const full = Math.floor(probability / PERCENT_PER_BAR);
  if (index < full) return "full";
  if (index === full && probability % PERCENT_PER_BAR > 0) return "half";
  return "faint";
}

export function ProbabilityBars({ probability }: { probability: number }) {
  const lost = probability === 0;
  return (
    <span className="flex items-center gap-2.5">
      <span className="flex gap-1.5" aria-hidden>
        {Array.from({ length: BAR_COUNT }, (_, index) => (
          <span
            key={index}
            className={cn("h-4 w-1 rounded-ds-xs", lost ? "bg-ds-danger/25" : SUCCESS_CLASS[levelAt(index, probability)])}
          />
        ))}
      </span>
      <strong className="font-ds-text text-ds-caption font-semibold leading-none text-ds-ink">{`${probability}%`}</strong>
    </span>
  );
}
