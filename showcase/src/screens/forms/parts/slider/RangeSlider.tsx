import { useRef, type KeyboardEvent, type PointerEvent } from "react";
import { cn } from "@ds/lib/cn";
import type { Tone } from "../tones";
import {
  PERCENT_MAX,
  clamp,
  formatFixed,
  linearScale,
  percentToValue,
  snapToStep,
  valueToPercent,
  type SliderScale,
} from "./sliderMath";

export type SliderThickness = "thin" | "md" | "thick";
export type SliderHandle = "circle" | "line";
export type SliderConnect = "none" | "lower" | "upper" | "between";

export type SliderPips = {
  /** Distância entre marcas, em % do trilho. */
  density: number;
  /** Valores que ganham rótulo. */
  labelValues: readonly number[];
};

export type RangeSliderProps = {
  values: readonly number[];
  onChange: (next: number[]) => void;
  min?: number;
  max?: number;
  step?: number;
  /** Escala não linear opcional (sobrescreve min/max na conversão). */
  scale?: SliderScale;
  tone?: Tone;
  thickness?: SliderThickness;
  handle?: SliderHandle;
  connect?: SliderConnect;
  vertical?: boolean;
  /** Mostra o valor de cada alça num balão (os balões se fundem quando as alças se aproximam). */
  tooltips?: boolean;
  pips?: SliderPips;
  /** Permite arrastar além do intervalo `min`..`max` (soft limits), até esta folga. */
  overflow?: number;
  ariaLabels: readonly string[];
  className?: string;
};

const TRACK_CLASS: Record<SliderThickness, string> = { thin: "h-0.5", md: "h-2", thick: "h-3" };
const TRACK_CLASS_VERTICAL: Record<SliderThickness, string> = { thin: "w-0.5", md: "w-2", thick: "w-3" };
const CIRCLE_CLASS: Record<SliderThickness, string> = { thin: "size-2.5", md: "size-5", thick: "size-6" };
const LINE_CLASS: Record<SliderThickness, string> = { thin: "h-2.5 w-0.75", md: "h-3.5 w-1", thick: "h-4.5 w-1.5" };
const FILL_BG: Record<Tone, string> = {
  primary: "bg-ds-primary",
  secondary: "bg-ds-secondary",
  success: "bg-ds-success",
  info: "bg-ds-info",
  warning: "bg-ds-warning",
  danger: "bg-ds-danger",
  dark: "bg-ds-surface-tile-1",
};
const KEY_PAGE_MULTIPLIER = 10;
const MERGE_THRESHOLD_PERCENT = 14;
const LINE_RADIUS_CLASS = "rounded-ds-xs";

/** Controle deslizante sem dependências: uma ou várias alças, mouse/toque e teclado. */
export function RangeSlider({
  values,
  onChange,
  min = 0,
  max = PERCENT_MAX,
  step = 1,
  scale,
  tone = "primary",
  thickness = "md",
  handle = "circle",
  connect = "lower",
  vertical = false,
  tooltips = false,
  pips,
  overflow = 0,
  ariaLabels,
  className,
}: RangeSliderProps) {
  const railRef = useRef<HTMLDivElement>(null);
  const activeIndex = useRef<number | null>(null);
  const activeScale = scale ?? linearScale(min, max);
  const lower = min - overflow;
  const upper = max + overflow;
  const percents = values.map((value) => valueToPercent(value, activeScale));

  const emit = (index: number, rawValue: number) => {
    const neighbourLow = index > 0 ? values[index - 1] : lower;
    const neighbourHigh = index < values.length - 1 ? values[index + 1] : upper;
    const next = clamp(snapToStep(rawValue, step, min, upper), Math.max(neighbourLow, lower), Math.min(neighbourHigh, upper));
    if (next === values[index]) return;
    onChange(values.map((value, position) => (position === index ? next : value)));
  };

  const valueAtPointer = (event: PointerEvent): number => {
    const rect = railRef.current?.getBoundingClientRect();
    if (!rect) return values[0];
    const ratio = vertical ? (event.clientY - rect.top) / rect.height : (event.clientX - rect.left) / rect.width;
    return percentToValue(clamp(ratio * PERCENT_MAX, 0, PERCENT_MAX), activeScale);
  };

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    const target = valueAtPointer(event);
    const handleElement = (event.target as HTMLElement).closest("[data-handle]");
    const fromHandle = handleElement ? Number(handleElement.getAttribute("data-handle")) : null;
    const nearest = values.reduce(
      (best, value, index) => (Math.abs(value - target) < Math.abs(values[best] - target) ? index : best),
      0,
    );
    activeIndex.current = fromHandle ?? nearest;
    event.currentTarget.setPointerCapture(event.pointerId);
    if (fromHandle === null) emit(nearest, target);
  };

  const onPointerMove = (event: PointerEvent) => {
    if (activeIndex.current !== null) emit(activeIndex.current, valueAtPointer(event));
  };

  const onKeyDown = (index: number, event: KeyboardEvent) => {
    const keyDelta: Record<string, number> = {
      ArrowRight: step,
      ArrowUp: step,
      ArrowLeft: -step,
      ArrowDown: -step,
      PageUp: step * KEY_PAGE_MULTIPLIER,
      PageDown: -step * KEY_PAGE_MULTIPLIER,
    };
    if (event.key === "Home") emit(index, lower);
    else if (event.key === "End") emit(index, upper);
    else if (event.key in keyDelta) emit(index, values[index] + keyDelta[event.key]);
    else return;
    event.preventDefault();
  };

  const fillStart = connect === "between" || connect === "upper" ? Math.min(...percents) : 0;
  const fillEnd = connect === "lower" || connect === "between" ? Math.max(...percents) : PERCENT_MAX;
  const showFill = connect !== "none";
  const merged = tooltips && percents.length === 2 && Math.abs(percents[1] - percents[0]) < MERGE_THRESHOLD_PERCENT;

  const place = (percent: number) => (vertical ? { top: `${percent}%` } : { left: `${percent}%` });
  const handleOffset = vertical ? "-translate-y-1/2 left-1/2 -translate-x-1/2" : "-translate-x-1/2 top-1/2 -translate-y-1/2";

  return (
    <div
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={() => (activeIndex.current = null)}
      onPointerCancel={() => (activeIndex.current = null)}
      className={cn("relative touch-none select-none", vertical ? "h-50 w-3" : "w-full", tooltips && !vertical && "pt-9", className)}
    >
      <div
        ref={railRef}
        className={cn(
          "relative rounded-full bg-ds-surface-pearl",
          vertical ? cn("mx-auto h-full", TRACK_CLASS_VERTICAL[thickness]) : cn("w-full", TRACK_CLASS[thickness]),
          tooltips && !vertical && "mt-0",
        )}
      >
        {showFill ? (
          <div
            className={cn("absolute rounded-full", FILL_BG[tone])}
            style={
              vertical
                ? { top: `${fillStart}%`, bottom: `${PERCENT_MAX - fillEnd}%`, left: 0, right: 0 }
                : { left: `${fillStart}%`, right: `${PERCENT_MAX - fillEnd}%`, top: 0, bottom: 0 }
            }
          />
        ) : null}
        {values.map((value, index) => (
          <div
            key={index}
            data-handle={index}
            role="slider"
            tabIndex={0}
            aria-label={ariaLabels[index] ?? `Slider handle ${index + 1}`}
            aria-orientation={vertical ? "vertical" : "horizontal"}
            aria-valuemin={lower}
            aria-valuemax={upper}
            aria-valuenow={value}
            onKeyDown={(event) => onKeyDown(index, event)}
            style={place(percents[index])}
            className={cn(
              "absolute cursor-grab focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ds-primary-focus active:cursor-grabbing",
              handleOffset,
              handle === "circle"
                ? cn("rounded-full border border-solid border-ds-hairline bg-white shadow-sm", CIRCLE_CLASS[thickness])
                : cn(FILL_BG[tone], LINE_RADIUS_CLASS, LINE_CLASS[thickness]),
            )}
          >
            {tooltips && !vertical && !merged ? <SliderTooltip>{formatFixed(value)}</SliderTooltip> : null}
            {tooltips && vertical ? <SliderTooltip side="start">{formatFixed(value)}</SliderTooltip> : null}
          </div>
        ))}
        {merged ? (
          <div className="absolute -top-9 -translate-x-1/2" style={{ left: `${(percents[0] + percents[1]) / 2}%` }}>
            <SliderTooltip inline>{values.map(formatFixed).join(" - ")}</SliderTooltip>
          </div>
        ) : null}
      </div>
      {pips ? <SliderPipsRow pips={pips} scale={activeScale} /> : null}
    </div>
  );
}

function SliderTooltip({
  children,
  side = "top",
  inline = false,
}: {
  children: string;
  side?: "top" | "start";
  inline?: boolean;
}) {
  return (
    <span
      className={cn(
        "pointer-events-none whitespace-nowrap rounded-ds-xs border border-solid border-ds-hairline bg-ds-canvas px-3 py-1 font-ds-text text-ds-caption text-ds-ink",
        !inline && "absolute",
        !inline && side === "top" && "bottom-full left-1/2 mb-2.5 -translate-x-1/2",
        !inline && side === "start" && "right-full top-1/2 mr-3.5 -translate-y-1/2",
      )}
    >
      {children}
    </span>
  );
}

const PIP_STEP_COUNT_LIMIT = 200;

function SliderPipsRow({ pips, scale }: { pips: SliderPips; scale: SliderScale }) {
  const marks = Array.from({ length: Math.min(Math.floor(PERCENT_MAX / pips.density) + 1, PIP_STEP_COUNT_LIMIT) }, (_, index) =>
    Math.min(index * pips.density, PERCENT_MAX),
  );
  return (
    <div className="relative mt-3 h-10" aria-hidden="true">
      {marks.map((percent) => (
        <span key={percent} className="absolute top-0 h-1.5 w-px bg-ds-hairline" style={{ left: `${percent}%` }} />
      ))}
      {pips.labelValues.map((value) => (
        <span
          key={value}
          className="absolute top-3.5 -translate-x-1/2 font-ds-text text-ds-caption text-ds-ink-muted-48"
          style={{ left: `${valueToPercent(value, scale)}%` }}
        >
          {value}
        </span>
      ))}
    </div>
  );
}
