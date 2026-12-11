import { useState } from "react";
import { cn } from "@ds/lib/cn";
import { Icon } from "@/components/Icon";
import { TOUCHSPIN_DEFAULTS, VERTICAL_TOUCHSPIN, type TouchspinSpec, type VerticalSpec } from "@/data/forms/touchspin";
import { ToneButton } from "../ToneButton";
import { clamp } from "../slider/sliderMath";

type Bounds = { min: number; max: number; step: number };

/** Valor numérico com limites e passos; o texto digitado é filtrado para dígitos. */
function useNumberSpin(initial: number, { min, max, step }: Bounds) {
  const [value, setValue] = useState(initial);
  return {
    value,
    increment: () => setValue((current) => clamp(current + step, min, max)),
    decrement: () => setValue((current) => clamp(current - step, min, max)),
    set: (raw: string) => {
      const parsed = Number(raw.replace(/\D/g, ""));
      setValue(clamp(Number.isNaN(parsed) ? min : parsed, min, max));
    },
  };
}

const SPIN_BUTTON_CLASS = "size-7 h-7! w-7! shrink-0 px-0!";

const GROUP_SHAPE_CLASS = {
  default: "rounded-ds-xs",
  pill: "rounded-ds-xs",
  "pill-group": "rounded-full",
  flush: "rounded-ds-xs p-0!",
} as const;

/** Touchspin horizontal: `-`/`+` nas pontas ou agrupados num dos lados do campo. */
export function Touchspin({
  spec,
  label,
  readOnly = false,
  disabled = false,
}: {
  spec: TouchspinSpec;
  label: string;
  readOnly?: boolean;
  disabled?: boolean;
}) {
  const spin = useNumberSpin(TOUCHSPIN_DEFAULTS.value, TOUCHSPIN_DEFAULTS);
  const shape = spec.shape ?? "default";
  const buttonShape =
    shape === "pill" || shape === "pill-group" ? "rounded-full!" : shape === "flush" ? "rounded-none!" : undefined;

  const minus = (
    <ToneButton
      key="minus"
      tone={spec.tone}
      appearance={spec.appearance}
      aria-label={`${label}: decrease`}
      disabled={disabled}
      className={cn(SPIN_BUTTON_CLASS, buttonShape, shape === "flush" && "rounded-s-ds-xs!")}
      onClick={spin.decrement}
    >
      <Icon name="tabler:minus" className="size-3.5" />
    </ToneButton>
  );
  const plus = (
    <ToneButton
      key="plus"
      tone={spec.tone}
      appearance={spec.appearance}
      aria-label={`${label}: increase`}
      disabled={disabled}
      className={cn(SPIN_BUTTON_CLASS, buttonShape, shape === "flush" && "rounded-e-ds-xs!")}
      onClick={spin.increment}
    >
      <Icon name="tabler:plus" className="size-3.5" />
    </ToneButton>
  );
  const input = (
    <input
      key="input"
      type="text"
      inputMode="numeric"
      aria-label={label}
      value={spin.value}
      readOnly={readOnly}
      disabled={disabled}
      onChange={(event) => spin.set(event.target.value)}
      className="h-7.5 min-w-0 flex-1 border-0 bg-transparent px-3 text-center font-ds-text text-ds-body text-ds-ink outline-none disabled:text-ds-ink-muted-48"
    />
  );

  const children =
    spec.layout === "split" ? [minus, input, plus] : spec.layout === "end" ? [input, minus, plus] : [minus, plus, input];

  return (
    <div
      className={cn(
        "flex h-9.25 w-full items-center gap-1 border border-solid border-ds-hairline bg-ds-canvas p-0.75",
        GROUP_SHAPE_CLASS[shape],
        disabled && "bg-ds-canvas-parchment",
      )}
    >
      {children}
    </div>
  );
}

const STACK_BUTTON_CLASS = "h-4.75! w-7! shrink-0 rounded-none! px-0!";

/** Touchspin vertical: `+` sobre `-` ao lado de um campo numérico. */
export function VerticalTouchspin({ spec, label }: { spec: VerticalSpec; label: string }) {
  const spin = useNumberSpin(VERTICAL_TOUCHSPIN.value, VERTICAL_TOUCHSPIN);
  const stackRadius = spec.side === "start" ? "rounded-s-ds-xs" : "rounded-e-ds-xs";

  const stack = (
    <div className={cn("flex flex-col overflow-hidden", stackRadius, spec.joined && "bg-ds-surface-tile-1")}>
      <ToneButton
        tone={spec.plus.tone}
        appearance={spec.plus.appearance}
        aria-label={`${label}: increase`}
        className={cn(STACK_BUTTON_CLASS, spec.joined && "bg-transparent!")}
        onClick={spin.increment}
      >
        <Icon name="tabler:plus" className="size-3" />
      </ToneButton>
      <ToneButton
        tone={spec.minus.tone}
        appearance={spec.minus.appearance}
        aria-label={`${label}: decrease`}
        className={cn(STACK_BUTTON_CLASS, spec.joined && "bg-transparent!")}
        onClick={spin.decrement}
      >
        <Icon name="tabler:minus" className="size-3" />
      </ToneButton>
    </div>
  );
  const input = (
    <input
      type="number"
      aria-label={label}
      min={VERTICAL_TOUCHSPIN.min}
      max={VERTICAL_TOUCHSPIN.max}
      value={spin.value}
      onChange={(event) => spin.set(event.target.value)}
      className={cn(
        "h-9.25 w-full border border-solid border-ds-hairline bg-ds-canvas px-3 text-center font-ds-text text-ds-body text-ds-ink outline-none focus:border-ds-ink-muted-48",
        spec.side === "start" ? "rounded-e-ds-xs border-s-0" : "rounded-s-ds-xs border-e-0",
      )}
    />
  );

  return (
    <div className="flex items-center overflow-hidden">
      {spec.side === "start" ? stack : null}
      {input}
      {spec.side === "end" ? stack : null}
    </div>
  );
}
