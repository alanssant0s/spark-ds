import type { ReactNode } from "react";
import { Button } from "@ds";
import { cn } from "@ds/lib/cn";
import {
  BORDER_LABEL,
  GROW_LABEL,
  SPINNER_BUTTON_VARIANTS,
  type SpinnerButtonVariant,
} from "@/data/ui2/spinners";
import { GrowSpinner, RingSpinner } from "./Spinners";

const ICON_BUTTON = "size-9.25 p-0!";

function buttonClass({ shape }: SpinnerButtonVariant): string {
  if (shape === "icon") return ICON_BUTTON;
  if (shape === "icon-round") return cn(ICON_BUTTON, "rounded-ds-full!");
  return "";
}

type SpinnerButtonProps = {
  variant: SpinnerButtonVariant;
  indicator: ReactNode;
  /** Rótulo em `<strong>` (botões "grow") em vez de texto do botão. */
  strongLabel?: boolean;
};

function SpinnerButton({ variant, indicator, strongLabel = false }: SpinnerButtonProps) {
  const Label = strongLabel ? "strong" : "span";
  const content =
    variant.shape === "labelled" ? (
      <span className="flex items-center gap-3">
        {indicator}
        <Label className={strongLabel ? "font-semibold" : undefined}>{variant.label}</Label>
      </span>
    ) : (
      indicator
    );
  return (
    <Button type="button" variant="primary" size="md" aria-label="Loading" className={buttonClass(variant)}>
      {content}
    </Button>
  );
}

/** Duas linhas de botões: anel (esquerda) e "grow" (direita). */
export function SpinnerButtons() {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      <div className="flex flex-wrap items-center gap-2">
        {SPINNER_BUTTON_VARIANTS.map((variant) => (
          <SpinnerButton
            key={variant.key}
            variant={{ ...variant, label: BORDER_LABEL }}
            indicator={<RingSpinner onPrimary size="size-4" border="border-2" />}
          />
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-2">
        {SPINNER_BUTTON_VARIANTS.map((variant) => (
          <SpinnerButton
            key={variant.key}
            variant={{ ...variant, label: GROW_LABEL }}
            indicator={<GrowSpinner size="size-4" color="bg-ds-on-primary" />}
            strongLabel
          />
        ))}
      </div>
    </div>
  );
}
