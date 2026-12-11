import type { StockRow, StockStatus } from "./stocks";

const BASE_PRICE = 1000;
const PRICE_SPREAD = 1000;
const PRICE_STEP = 137.41;
const CHANGE_STEP = 0.37;
const CHANGE_CYCLE = 5;
const VOLUME_STEP = 98_317;
const CAP_STEP = 7.13;
const CAP_CYCLE = 100;
const RATING_STEP = 0.7;
const RATING_CYCLE = 5;
const BULLISH_EVERY = 2;

/** Linha determinística para o botão "Add Row" (o original usa `Math.random`). */
export function buildGeneratedStock(sequence: number): StockRow {
  const price = BASE_PRICE + ((sequence * PRICE_STEP) % PRICE_SPREAD);
  const change = ((sequence * CHANGE_STEP) % CHANGE_CYCLE) / CHANGE_CYCLE;
  const bullish = sequence % BULLISH_EVERY === 0;
  const status: StockStatus = bullish ? "Bullish" : "Bearish";
  return {
    company: `New Company ${sequence}`,
    symbol: `SYM${sequence}`,
    price: `$${price.toFixed(2)}`,
    change: `${bullish ? "+" : "-"}${change.toFixed(2)}%`,
    volume: (sequence * VOLUME_STEP).toLocaleString("en-US"),
    marketCap: `$${((sequence * CAP_STEP) % CAP_CYCLE).toFixed(2)}B`,
    rating: `${((sequence * RATING_STEP) % RATING_CYCLE).toFixed(1)} ★`,
    status,
  };
}
