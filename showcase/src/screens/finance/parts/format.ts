/** Formatação compartilhada das telas financeiras (sempre via `Intl`). */

const LOCALE = "en-US";
const DEFAULT_CURRENCY = "USD";
const PERCENT_BASE = 100;
const MONEY_FRACTION_DIGITS = 2;
/** Sinal de menos tipográfico (U+2212) usado nos valores negativos com sinal. */
const MINUS_SIGN = "\u2212";
const HYPHEN_MINUS = "-";

export type MoneyOptions = {
  currency?: string;
  /** Casas decimais fixas; `0` para KPIs inteiros. Padrão: 2. */
  fractionDigits?: number;
  /** `true` mostra `+` em valores positivos. */
  signed?: boolean;
};

const moneyFormatters = new Map<string, Intl.NumberFormat>();

function moneyFormatter({ currency = DEFAULT_CURRENCY, fractionDigits = MONEY_FRACTION_DIGITS, signed = false }: MoneyOptions) {
  const key = `${currency}|${fractionDigits}|${signed}`;
  const cached = moneyFormatters.get(key);
  if (cached) return cached;
  const formatter = new Intl.NumberFormat(LOCALE, {
    style: "currency",
    currency,
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
    signDisplay: signed ? "exceptZero" : "auto",
  });
  moneyFormatters.set(key, formatter);
  return formatter;
}

/** `1250` → `$1,250.00`. */
export function formatMoney(amount: number, options: MoneyOptions = {}): string {
  const formatted = moneyFormatter(options).format(amount);
  return options.signed ? formatted.replace(HYPHEN_MINUS, MINUS_SIGN) : formatted;
}

/** Número inteiro com separador de milhar (`1245` → `1,245`). */
export function formatCount(value: number): string {
  return new Intl.NumberFormat(LOCALE).format(value);
}

/** Parte da data que o template pode usar. */
type DateToken = "dd" | "d" | "MMM" | "yyyy";

const DATE_TOKEN_PATTERN = /dd|d|MMM|yyyy/g;

const dateTokenFormatters: Record<DateToken, Intl.DateTimeFormat> = {
  dd: new Intl.DateTimeFormat(LOCALE, { day: "2-digit" }),
  d: new Intl.DateTimeFormat(LOCALE, { day: "numeric" }),
  MMM: new Intl.DateTimeFormat(LOCALE, { month: "short" }),
  yyyy: new Intl.DateTimeFormat(LOCALE, { year: "numeric" }),
};

const timeFormatter = new Intl.DateTimeFormat(LOCALE, { hour: "2-digit", minute: "2-digit", hour12: true });
const DATE_ONLY_LENGTH = "yyyy-mm-dd".length;

/** Datas `yyyy-mm-dd` são lidas como locais (sem deslocar o dia por fuso). */
export function parseLocalDate(iso: string): Date {
  return new Date(iso.length === DATE_ONLY_LENGTH ? `${iso}T00:00:00` : iso);
}

/** Formata com template: `"dd MMM, yyyy"` → `02 Oct, 2025`. */
export function formatDate(iso: string, template: string): string {
  const date = parseLocalDate(iso);
  return template.replace(DATE_TOKEN_PATTERN, (token) => dateTokenFormatters[token as DateToken].format(date));
}

/** `2025-10-02T09:45:00` → `09:45 AM`. */
export function formatTime(iso: string): string {
  return timeFormatter.format(parseLocalDate(iso));
}

/** Intervalo curto do Paces: `Feb 2 - Feb 10, 2025`. */
export function formatDateRange(startIso: string, endIso: string): string {
  return `${formatDate(startIso, "MMM d")} - ${formatDate(endIso, "MMM d, yyyy")}`;
}

/** Valor para ordenação por data. */
export function dateSortValue(iso: string): number {
  return parseLocalDate(iso).getTime();
}

/** Percentual de uso (0-100), protegido contra divisão por zero. */
export function percentOf(part: number, total: number): number {
  return total > 0 ? Math.round((part / total) * 100) : 0;
}

/** Bandeira em emoji a partir do código ISO de dois caracteres (`DE` → 🇩🇪). */
const REGIONAL_INDICATOR_BASE = 0x1f1e6;
const LETTER_A = "A".charCodeAt(0);
const ISO_ALIASES: Record<string, string> = { UK: "GB" };

export function flagEmoji(regionCode: string): string {
  const iso = ISO_ALIASES[regionCode] ?? regionCode;
  return [...iso.toUpperCase()].map((letter) => String.fromCodePoint(REGIONAL_INDICATOR_BASE + letter.charCodeAt(0) - LETTER_A)).join("");
}

const percentFormatter = new Intl.NumberFormat(LOCALE, { style: "percent", maximumFractionDigits: 2 });

/** Percentual a partir do valor em pontos (`20` → `20%`). */
export function formatPercent(points: number): string {
  return percentFormatter.format(points / PERCENT_BASE);
}

const decimalFormatter = new Intl.NumberFormat(LOCALE, {
  minimumFractionDigits: MONEY_FRACTION_DIGITS,
  maximumFractionDigits: MONEY_FRACTION_DIGITS,
  useGrouping: false,
});

/** Número com 2 casas e sem separador de milhar, para campos de formulário (`0` → `0.00`). */
export function formatDecimal(value: number): string {
  return decimalFormatter.format(value);
}
