import type { SelectOption } from "@ds";

export type ValueRange = {
  value: string;
  label: string;
  min: number;
  /** `Infinity` para faixas abertas ("$50,000+"). */
  max: number;
};

const OPEN_ENDED_START = 50_000;

function range(min: number, max: number): ValueRange {
  const money = (amount: number) => `$${amount.toLocaleString("en-US")}`;
  return { value: `${min}-${max}`, label: `${money(min)} - ${money(max)}`, min, max };
}

const OPEN_ENDED: ValueRange = { value: `${OPEN_ENDED_START}+`, label: "$50,000+", min: OPEN_ENDED_START, max: Infinity };

/** Faixas do filtro "Amount Range" (Deals e Leads). */
export const AMOUNT_RANGES: readonly ValueRange[] = [
  range(0, 10_000),
  range(10_001, 25_000),
  range(25_001, 50_000),
  OPEN_ENDED,
];

/** Faixas do filtro "Value Range" (Proposals e Estimations). */
export const VALUE_RANGES: readonly ValueRange[] = [
  range(0, 5_000),
  range(5_001, 10_000),
  range(10_001, 20_000),
  range(20_001, 50_000),
  OPEN_ENDED,
];

/** Faixas do filtro "Budget Range" (Campaign). */
export const BUDGET_RANGES: readonly ValueRange[] = VALUE_RANGES;

export function rangeOptions(ranges: readonly ValueRange[]): SelectOption[] {
  return ranges.map(({ value, label }) => ({ value, label }));
}

/** `true` quando `amount` cai na faixa selecionada; sem seleção, sempre `true`. */
export function matchesRange(amount: number, ranges: readonly ValueRange[], selected: string): boolean {
  if (selected === "") return true;
  const chosen = ranges.find((item) => item.value === selected);
  return chosen ? amount >= chosen.min && amount <= chosen.max : true;
}
