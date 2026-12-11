export const PERCENT_MAX = 100;

/** Ponto de um mapa não linear: posição no trilho (%) e o valor correspondente. */
export type ScaleStop = { percent: number; value: number };
export type SliderScale = readonly ScaleStop[];

export const linearScale = (min: number, max: number): SliderScale => [
  { percent: 0, value: min },
  { percent: PERCENT_MAX, value: max },
];

export const clamp = (value: number, min: number, max: number): number => Math.min(Math.max(value, min), max);

const interpolate = (from: number, to: number, ratio: number): number => from + (to - from) * ratio;

/** Valor -> posição (%) no trilho, interpolando entre os pontos da escala. */
export function valueToPercent(value: number, scale: SliderScale): number {
  for (let index = 1; index < scale.length; index += 1) {
    const [low, high] = [scale[index - 1], scale[index]];
    if (value <= high.value || index === scale.length - 1) {
      const ratio = (value - low.value) / (high.value - low.value);
      return clamp(interpolate(low.percent, high.percent, ratio), 0, PERCENT_MAX);
    }
  }
  return 0;
}

/** Posição (%) -> valor, interpolando entre os pontos da escala. */
export function percentToValue(percent: number, scale: SliderScale): number {
  for (let index = 1; index < scale.length; index += 1) {
    const [low, high] = [scale[index - 1], scale[index]];
    if (percent <= high.percent || index === scale.length - 1) {
      const ratio = (percent - low.percent) / (high.percent - low.percent);
      return interpolate(low.value, high.value, ratio);
    }
  }
  return scale[0].value;
}

/** Arredonda ao múltiplo de `step` (a partir de `min`) e limita ao intervalo. */
export function snapToStep(value: number, step: number, min: number, max: number): number {
  const snapped = min + Math.round((value - min) / step) * step;
  return clamp(Number(snapped.toFixed(DECIMALS_FOR_STEP)), min, max);
}

const DECIMALS_FOR_STEP = 6;
export const formatFixed = (value: number): string => value.toFixed(2);
