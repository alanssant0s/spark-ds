import type { CountryCode, IsoDate } from "@/data/crm/types";

const MONTHS_SHORT = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"] as const;

/** Offset entre a letra `A` e o indicador regional Unicode usado nos emojis de bandeira. */
const REGIONAL_INDICATOR_OFFSET = 0x1f1a5;
const ISO_PARTS = 3;

/** `day-month-plain` = `5 Jul, 2025` (dia sem zero à esquerda). */
export type DateStyle = "day-month" | "day-month-plain" | "month-day";

type DateParts = { year: string; month: string; day: string };

function splitIso(date: IsoDate): DateParts {
  const parts = date.split("-");
  if (parts.length !== ISO_PARTS) throw new Error(`Data ISO inválida: ${date}`);
  const [year, month, day] = parts as [string, string, string];
  return { year, month, day };
}

/** `2025-08-15` → `15 Aug, 2025` (`day-month`) ou `Aug 15, 2025` (`month-day`). Sem `Date`, para não depender de fuso. */
export function formatDate(date: IsoDate, style: DateStyle = "day-month"): string {
  const { year, month, day } = splitIso(date);
  const monthName = MONTHS_SHORT[Number(month) - 1] ?? month;
  switch (style) {
    case "day-month":
      return `${day} ${monthName}, ${year}`;
    case "day-month-plain":
      return `${Number(day)} ${monthName}, ${year}`;
    case "month-day":
      return `${monthName} ${Number(day)}, ${year}`;
  }
}

/** `2025-06-24` → `24 Jun 2025` (formato da tabela de permissões). */
export function formatDateCompact(date: IsoDate): string {
  const { year, month, day } = splitIso(date);
  return `${day} ${MONTHS_SHORT[Number(month) - 1] ?? month} ${year}`;
}

const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

export function formatUsd(value: number): string {
  return usd.format(value);
}

/** `GB` → 🇬🇧. */
export function countryFlag(code: CountryCode): string {
  return [...code.toUpperCase()].map((letter) => String.fromCodePoint(letter.charCodeAt(0) + REGIONAL_INDICATOR_OFFSET)).join("");
}
