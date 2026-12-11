const USD_GROUPED = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 2 });
const USD_PLAIN = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 2, useGrouping: false });
const INTEGER = new Intl.NumberFormat("en-US");

/** `$1,399.00`. */
export function formatUsd(value: number): string {
  return USD_GROUPED.format(value);
}

/** `$6625.46` (sem separador de milhar), como a tabela de vendas do Spark. */
export function formatUsdPlain(value: number): string {
  return USD_PLAIN.format(value);
}

/** `18,120`. */
export function formatInteger(value: number): string {
  return INTEGER.format(value);
}

const REGIONAL_INDICATOR_OFFSET = 0x1f1e6 - "A".charCodeAt(0);

/** Converte "US" no emoji de bandeira, sem depender de imagens externas. */
export function flagEmoji(countryCode: string): string {
  return Array.from(countryCode.toUpperCase())
    .map((char) => String.fromCodePoint(char.charCodeAt(0) + REGIONAL_INDICATOR_OFFSET))
    .join("");
}
