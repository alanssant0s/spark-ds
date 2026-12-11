import type { CatalogProduct } from "@/data/tables/catalogProducts";
import type { CatalogFilters } from "./types";

export interface FilterOption {
  value: string;
  label: string;
}

interface PriceBand {
  option: FilterOption;
  min: number;
  /** `Infinity` para faixas abertas ("$500+"). */
  max: number;
}

const PRICE_BANDS: readonly PriceBand[] = [
  { option: { value: "0-50", label: "$0 - $50" }, min: 0, max: 50 },
  { option: { value: "51-150", label: "$51 - $150" }, min: 51, max: 150 },
  { option: { value: "151-500", label: "$151 - $500" }, min: 151, max: 500 },
  { option: { value: "500+", label: "$500+" }, min: 500, max: Number.POSITIVE_INFINITY },
];

export const PRICE_OPTIONS: readonly FilterOption[] = PRICE_BANDS.map((band) => band.option);

const MILLISECONDS_PER_DAY = 86_400_000;
const LAST_WEEK_DAYS = 7;
const LAST_MONTH_DAYS = 30;

type DateRangeId = "Today" | "Last 7 Days" | "Last 30 Days" | "This Year";

export const DATE_OPTIONS: readonly (FilterOption & { value: DateRangeId })[] = [
  { value: "Today", label: "Today" },
  { value: "Last 7 Days", label: "Last 7 Days" },
  { value: "Last 30 Days", label: "Last 30 Days" },
  { value: "This Year", label: "This Year" },
];

function startOfDay(date: Date): number {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime();
}

/** Faixa de preço: inclui os limites, como o original. */
function matchesPrice(price: number, bandId: string): boolean {
  const band = PRICE_BANDS.find((item) => item.option.value === bandId);
  if (!band) return true;
  return price >= band.min && price <= band.max;
}

/** Intervalo de datas relativo a `now` (fixo no showcase; ver `CATALOG_REFERENCE_DATE`). */
function matchesDate(publishedAt: string, rangeId: string, now: Date): boolean {
  const published = new Date(publishedAt);
  const daysSince = (startOfDay(now) - startOfDay(published)) / MILLISECONDS_PER_DAY;
  switch (rangeId) {
    case "Today":
      return daysSince === 0;
    case "Last 7 Days":
      return daysSince >= 0 && daysSince <= LAST_WEEK_DAYS;
    case "Last 30 Days":
      return daysSince >= 0 && daysSince <= LAST_MONTH_DAYS;
    case "This Year":
      return published.getFullYear() === now.getFullYear();
    default:
      return true;
  }
}

/** Predicado único com todos os filtros ativos do cartão. */
export function buildProductFilter(filters: CatalogFilters, now: Date): (product: CatalogProduct) => boolean {
  return (product) =>
    (filters.category === "" || product.category.toLowerCase().includes(filters.category.toLowerCase())) &&
    (filters.status === "" || product.status === filters.status) &&
    matchesPrice(product.price, filters.price) &&
    matchesDate(product.publishedAt, filters.date, now);
}
