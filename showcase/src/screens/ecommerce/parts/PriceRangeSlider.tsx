import { useState } from "react";

const THUMB_CLASS = [
  "[&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:size-3.5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-solid [&::-webkit-slider-thumb]:border-ds-primary [&::-webkit-slider-thumb]:bg-ds-canvas",
  "[&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:size-3.5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-solid [&::-moz-range-thumb]:border-ds-primary [&::-moz-range-thumb]:bg-ds-canvas",
].join(" ");

export type PriceRangeSliderProps = {
  floor: number;
  ceiling: number;
  initialMin: number;
  initialMax: number;
};

/** Faixa de preço com dois controles e os valores mínimo/máximo em caixas abaixo. */
export function PriceRangeSlider({ floor, ceiling, initialMin, initialMax }: PriceRangeSliderProps) {
  const [min, setMin] = useState(initialMin);
  const [max, setMax] = useState(initialMax);
  const span = ceiling - floor;
  const startPercent = ((min - floor) / span) * 100;
  const endPercent = ((max - floor) / span) * 100;

  const inputClass = `pointer-events-none absolute inset-0 h-full w-full appearance-none bg-transparent ${THUMB_CLASS}`;

  return (
    <div>
      <div className="relative h-4">
        <span aria-hidden className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 rounded-full bg-ds-hairline" />
        <span aria-hidden className="absolute top-1/2 h-1 -translate-y-1/2 rounded-full bg-ds-primary" style={{ left: `${startPercent}%`, width: `${endPercent - startPercent}%` }} />
        <input type="range" aria-label="Minimum price" min={floor} max={ceiling} value={min} className={inputClass} onChange={(event) => setMin(Math.min(Number(event.target.value), max))} />
        <input type="range" aria-label="Maximum price" min={floor} max={ceiling} value={max} className={inputClass} onChange={(event) => setMax(Math.max(Number(event.target.value), min))} />
      </div>
      <div className="mt-5 flex w-full items-center gap-2">
        <span className="w-full rounded-ds-sm border border-ds-hairline p-2 text-center font-ds-text text-ds-caption text-ds-ink">${min}</span>
        <span className="font-ds-text text-ds-caption font-semibold text-ds-ink-muted-48">to</span>
        <span className="w-full rounded-ds-sm border border-ds-hairline p-2 text-center font-ds-text text-ds-caption text-ds-ink">${max}</span>
      </div>
    </div>
  );
}
