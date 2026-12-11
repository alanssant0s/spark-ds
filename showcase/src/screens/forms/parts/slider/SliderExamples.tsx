import { useState, type ReactNode } from "react";
import { cn } from "@ds/lib/cn";
import {
  BASIC_VALUE,
  COLOR_SLIDERS,
  LINE_VALUES,
  LOCK_SLIDERS,
  MULTI_VALUES,
  NONLINEAR_SCALE,
  NONLINEAR_STEP,
  NONLINEAR_VALUES,
  SIZE_VALUES,
  SOFT_LIMITS,
  TOOLTIP_VALUES,
  VERTICAL_VALUES,
  type SliderRowId,
} from "@/data/forms/rangeSlider";
import { ToneButton } from "../ToneButton";
import { RangeSlider, type RangeSliderProps } from "./RangeSlider";
import { formatFixed, valueToPercent } from "./sliderMath";

/** Slider com estado próprio: cada exemplo da página é independente. */
function StatefulSlider({
  initial,
  ...props
}: { initial: readonly number[] } & Omit<RangeSliderProps, "values" | "onChange">) {
  const [values, setValues] = useState<number[]>([...initial]);
  return <RangeSlider {...props} values={values} onChange={setValues} />;
}

const STACK_CLASS = "flex flex-col gap-7.5";

function NonlinearExample() {
  const [values, setValues] = useState<number[]>([...NONLINEAR_VALUES]);
  return (
    <div>
      <RangeSlider
        values={values}
        onChange={setValues}
        scale={NONLINEAR_SCALE}
        step={NONLINEAR_STEP}
        min={NONLINEAR_SCALE[0].value}
        max={NONLINEAR_SCALE[NONLINEAR_SCALE.length - 1].value}
        connect="between"
        ariaLabels={["Lower value", "Upper value"]}
      />
      <div className="mt-3 flex justify-between font-ds-text text-ds-body font-semibold text-ds-ink">
        {values.map((value, index) => (
          <div key={index} className="py-1">
            {formatFixed(value)}, {formatFixed(valueToPercent(value, NONLINEAR_SCALE))}%
          </div>
        ))}
      </div>
    </div>
  );
}

function LockExample() {
  const [values, setValues] = useState<number[]>(LOCK_SLIDERS.map((slider) => slider.value));
  const [locked, setLocked] = useState(false);

  const update = (index: number, next: number) => {
    const delta = next - values[index];
    setValues((previous) =>
      previous.map((value, position) => {
        if (position === index) return next;
        if (!locked) return value;
        const { min, max } = LOCK_SLIDERS[position];
        return Math.min(Math.max(value + delta, min), max);
      }),
    );
  };

  return (
    <div>
      {LOCK_SLIDERS.map((slider, index) => (
        <div key={slider.id}>
          <RangeSlider
            values={[values[index]]}
            onChange={([next]) => update(index, next)}
            min={slider.min}
            max={slider.max}
            step={0.01}
            connect="none"
            ariaLabels={[`Locked slider ${index + 1}`]}
            className="mb-2"
          />
          <span className="mb-2 block py-1 font-ds-text text-ds-body text-ds-ink-muted-80">
            {formatFixed(values[index])}
          </span>
        </div>
      ))}
      <ToneButton size="sm" aria-pressed={locked} onClick={() => setLocked((current) => !current)}>
        {locked ? "Unlock" : "Lock"}
      </ToneButton>
    </div>
  );
}

function VerticalExample() {
  return (
    <div className="flex gap-18 overflow-hidden p-5">
      <StatefulSlider
        vertical
        connect="between"
        initial={VERTICAL_VALUES.range}
        ariaLabels={["Range start", "Range end"]}
      />
      <StatefulSlider
        vertical
        tone="warning"
        connect="upper"
        className="me-5"
        initial={VERTICAL_VALUES.upper}
        ariaLabels={["Upper connect"]}
      />
      <StatefulSlider
        vertical
        tooltips
        connect="none"
        initial={VERTICAL_VALUES.tooltip}
        ariaLabels={["Tooltip slider"]}
      />
    </div>
  );
}

const EXAMPLES: Record<SliderRowId, (title: string) => ReactNode> = {
  basic: (title) => <StatefulSlider initial={[BASIC_VALUE]} ariaLabels={[title]} />,
  sizes: () => (
    <div className={STACK_CLASS}>
      <StatefulSlider thickness="thin" initial={[SIZE_VALUES.thin]} ariaLabels={["Thin slider"]} />
      <StatefulSlider thickness="thick" initial={[SIZE_VALUES.thick]} ariaLabels={["Thick slider"]} />
    </div>
  ),
  line: () => (
    <div className="flex flex-col gap-5">
      <StatefulSlider handle="line" initial={[LINE_VALUES[0]]} ariaLabels={["Line handle"]} />
      <StatefulSlider handle="line" thickness="thin" initial={[LINE_VALUES[1]]} ariaLabels={["Thin line handle"]} />
      <StatefulSlider handle="line" thickness="thick" initial={[LINE_VALUES[2]]} ariaLabels={["Thick line handle"]} />
    </div>
  ),
  colors: () => (
    <div className={cn(STACK_CLASS, "gap-7.5")}>
      {COLOR_SLIDERS.map((spec, index) => (
        <StatefulSlider
          key={index}
          tone={spec.tone}
          handle={spec.handle}
          initial={[spec.value]}
          ariaLabels={[`${spec.tone} slider`]}
        />
      ))}
    </div>
  ),
  multi: () => <StatefulSlider connect="between" initial={MULTI_VALUES} ariaLabels={["Range start", "Range end"]} />,
  nonlinear: () => <NonlinearExample />,
  lock: () => <LockExample />,
  tooltip: () => (
    <StatefulSlider connect="between" tooltips initial={TOOLTIP_VALUES} ariaLabels={["Range start", "Range end"]} />
  ),
  soft: () => (
    <StatefulSlider
      connect="none"
      initial={[SOFT_LIMITS.value]}
      overflow={SOFT_LIMITS.overflow}
      pips={{ density: SOFT_LIMITS.pipDensity, labelValues: SOFT_LIMITS.labelValues }}
      ariaLabels={["Soft limits slider"]}
    />
  ),
  vertical: () => <VerticalExample />,
};

export const renderSliderExample = (id: SliderRowId, title: string) => EXAMPLES[id](title);
