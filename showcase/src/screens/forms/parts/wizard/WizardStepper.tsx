import { cn } from "@ds/lib/cn";
import { Icon } from "@/components/Icon";
import type { WizardStep } from "@/data/forms/wizard";

export type StepStatus = "active" | "done" | "pending";
export type StepperOrientation = "horizontal" | "vertical";

export type WizardStepperProps = {
  steps: readonly WizardStep[];
  current: number;
  /** Índice máximo já liberado para navegação direta. */
  reachable: number;
  orientation: StepperOrientation;
  onSelect: (index: number) => void;
};

const statusOf = (index: number, current: number, completed: readonly number[]): StepStatus => {
  if (index === current) return "active";
  return completed.includes(index) ? "done" : "pending";
};

const HORIZONTAL_STATUS_CLASS: Record<StepStatus, string> = {
  active: "border-ds-hairline bg-ds-canvas-parchment/60 text-ds-ink-muted-80",
  done: "border-ds-success bg-ds-success-soft text-ds-success",
  pending: "border-ds-hairline text-ds-ink-muted-80",
};

const VERTICAL_STATUS_CLASS: Record<StepStatus, string> = {
  active: "border-s-transparent bg-ds-canvas-parchment/60 text-ds-ink-muted-80",
  done: "border-s-ds-success bg-ds-success-soft text-ds-success",
  pending: "border-s-transparent text-ds-ink-muted-80",
};

/** Indicador de etapas (horizontal em caixas tracejadas ou vertical em lista). */
export function WizardStepper({ steps, current, reachable, orientation, onSelect }: WizardStepperProps) {
  const completed = steps.map((_, index) => index).filter((index) => index < current);
  const vertical = orientation === "vertical";

  return (
    <ol className={cn("flex gap-1.25", vertical ? "flex-col" : "flex-wrap")}>
      {steps.map((step, index) => {
        const status = statusOf(index, current, completed);
        const locked = index > reachable;
        return (
          <li key={step.id} aria-current={status === "active" ? "step" : undefined} className={vertical ? "w-full" : undefined}>
            <button
              type="button"
              disabled={locked}
              onClick={() => onSelect(index)}
              className={cn(
                "flex items-center gap-3 rounded-ds-xs text-left font-ds-text text-xs font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ds-primary-focus disabled:cursor-default",
                vertical
                  ? cn("w-full gap-2 border-s-3 border-solid px-4 py-3", VERTICAL_STATUS_CLASS[status])
                  : cn("border border-dashed px-4 py-2.75", HORIZONTAL_STATUS_CLASS[status]),
              )}
            >
              <Icon name={step.icon} className="size-8 shrink-0" />
              <span>
                <span className="block text-ds-body font-semibold">{step.title}</span>
                <span className="block text-[11px] leading-normal">{step.subtitle}</span>
              </span>
            </button>
          </li>
        );
      })}
    </ol>
  );
}
