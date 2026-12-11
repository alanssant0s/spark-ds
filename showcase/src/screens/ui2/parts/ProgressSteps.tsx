import { cn } from "@ds/lib/cn";
import { PROGRESS_STEPS } from "@/data/ui2/progress";

const BADGE_BASE = "flex size-9 shrink-0 items-center justify-center rounded-ds-full font-ds-text font-medium";

/** Passos numerados ligados por uma linha (stepper do Spark). */
export function ProgressSteps() {
  return (
    <ol className="flex w-full items-center justify-between">
      {PROGRESS_STEPS.map(({ label, reached, connectorReached, last }) => (
        <li key={label} className={cn("flex items-center", !last && "w-full")}>
          <span
            className={cn(
              BADGE_BASE,
              reached ? "bg-ds-primary text-ds-on-primary" : "bg-ds-canvas-parchment text-ds-ink",
            )}
          >
            {label}
          </span>
          {last ? null : (
            <div className={cn("h-0.5 flex-1", connectorReached ? "bg-ds-primary" : "bg-ds-canvas-parchment")} />
          )}
        </li>
      ))}
    </ol>
  );
}
