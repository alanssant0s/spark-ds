import type { ApexOptions } from "apexcharts";

/** Valor que o Apex entrega aos formatadores de rótulo e tooltip. */
export type ChartValue = number | string | number[] | null | undefined;

/** Subconjunto do contexto que o Apex passa aos formatadores. */
export type FormatterContext = {
  seriesIndex: number;
  dataPointIndex: number;
  /** Valor bruto do ponto (treemap). */
  value?: number;
  w: { globals: { labels: string[]; series: number[]; seriesNames: string[] } };
};

/** Contexto que o Apex passa ao formatador de legenda. */
export type LegendContext = Pick<FormatterContext, "seriesIndex" | "w">;

const THOUSAND = 1_000;
const MILLION = 1_000_000;
const TICK_STEP = 2;
const MONTH_DAY_PAD = 2;
const MONTHS_PER_QUARTER = 3;

const dayMonthYear = new Intl.DateTimeFormat("en-GB", {
  day: "2-digit",
  month: "short",
  year: "numeric",
});

const monthShort = new Intl.DateTimeFormat("en-US", { month: "short" });

function asNumber(value: ChartValue): number {
  return typeof value === "number" ? value : Number(value ?? 0);
}

function asText(value: ChartValue): string {
  return value === null || value === undefined ? "" : String(value);
}

/** `prefix + valor + suffix`, com casas decimais opcionais. */
export function affix(prefix: string, suffix: string, digits?: number) {
  return (value: ChartValue): string => {
    const text = digits === undefined ? asText(value) : asNumber(value).toFixed(digits);
    return `${prefix}${text}${suffix}`;
  };
}

/** Igual a `affix`, mas sobre o valor absoluto (barras negativas de pirâmide). */
export function absoluteAffix(prefix: string, suffix: string, digits?: number) {
  return (value: ChartValue): string => {
    const magnitude = Math.abs(asNumber(value));
    const text = digits === undefined ? String(magnitude) : String(Math.round(magnitude));
    return `${prefix}${text}${suffix}`;
  };
}

export const identity = (value: ChartValue): string => asText(value);
export const blank = (): string => "";
export const toFixedZero = (value: ChartValue): string => asNumber(value).toFixed(0);
export const toInteger = (value: ChartValue): string => String(Math.trunc(asNumber(value)));
export const inThousandsK = (value: ChartValue): string => `${(asNumber(value) / THOUSAND).toFixed(0)}K`;
export const inThousandsKRaw = (value: ChartValue): string => `${asNumber(value) / THOUSAND}K`;
export const inMillions = (value: ChartValue): string => (asNumber(value) / MILLION).toFixed(0);
export const inMillionsAffix = (suffix: string) => (value: ChartValue): string =>
  `${inMillions(value)}${suffix}`;
export const yearOfTimestamp = (value: ChartValue): string => String(new Date(asNumber(value)).getFullYear());
export const formatDayMonthYear = (value: ChartValue): string =>
  dayMonthYear.format(new Date(asNumber(value)));

/** Mostra só um tick a cada dois no eixo radial. */
export const everyOtherTick = (
  value: ChartValue,
  position?: number | { dataPointIndex: number },
): string => {
  const index = typeof position === "number" ? position : (position?.dataPointIndex ?? 0);
  return index % TICK_STEP === 0 ? asText(value) : "";
};

/** Rótulo de dado = nome da categoria. */
export const labelOnly = (_value: ChartValue, context?: FormatterContext): string =>
  context?.w.globals.labels[context.dataPointIndex] ?? "";

/** Rótulo de dado = "categoria:  valor". */
export const labelWithValue = (value: ChartValue, context?: FormatterContext): string =>
  `${labelOnly(value, context)}:  ${asText(value)}`;

/** Legenda do radialBar: "nome:  valor". */
export const legendWithValue = (name: string, context?: LegendContext): string =>
  `${name}:  ${context?.w.globals.series[context.seriesIndex] ?? ""}`;

/** "Mmm DD HH:mm" (candlestick por categoria). */
export function formatMonthDayTime(value: ChartValue): string {
  const date = new Date(asNumber(value));
  const pad = (part: number): string => String(part).padStart(MONTH_DAY_PAD, "0");
  return `${monthShort.format(date)} ${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

/** "Qn" a partir de uma data ISO (`YYYY/MM/DD`). */
export function quarterLabel(value: ChartValue): string {
  const month = new Date(asText(value)).getMonth();
  return `Q${Math.floor(month / MONTHS_PER_QUARTER) + 1}`;
}

/** "Qn YYYY" para o tooltip do eixo X agrupado. */
export function quarterWithYear(value: ChartValue): string {
  return `${quarterLabel(value)} ${new Date(asText(value)).getFullYear()}`;
}

const MS_PER_DAY = 86_400_000;

/** "n day(s)" entre as duas pontas de um intervalo `[início, fim]`. */
export function rangeDays(value: ChartValue): string {
  if (!Array.isArray(value)) return asText(value);
  const days = Math.round((value[1] - value[0]) / MS_PER_DAY);
  return `${days}${days > 1 ? " days" : " day"}`;
}

/** "Etapa: n day(s)" para as barras distribuídas da linha do tempo. */
export function labelWithRangeDays(value: ChartValue, context?: FormatterContext): string {
  return `${labelOnly(value, context)}: ${rangeDays(value)}`;
}

/** Treemap: nome do bloco e valor em percentual, em duas linhas. */
export const valueWithPercent = (value: ChartValue, context?: FormatterContext): string[] => [
  asText(value),
  `${context?.value ?? ""}%`,
];

/** Slope: o rótulo do ponto é o nome da série (ignora pontos nulos). */
export const seriesNameLabel = (value: ChartValue, context?: FormatterContext): string =>
  value === null || value === undefined || !context
    ? ""
    : (context.w.globals.seriesNames[context.seriesIndex] ?? "");

/** Troca o título da série no tooltip por um texto específico (ex.: unidade). */
export function renameSeries(names: Readonly<Record<string, string>>) {
  return (seriesName: string): string => names[seriesName] ?? seriesName;
}

type CandleTooltipContext = {
  seriesIndex: number;
  dataPointIndex: number;
  series: number[][];
  w: { config: ApexOptions; globals: CandleGlobals };
};

type CandleGlobals = {
  seriesCandleO: number[][];
  seriesCandleH: number[][];
  seriesCandleL: number[][];
  seriesCandleC: number[][];
};

const CANDLE_FIELDS = ["Open", "High", "Low", "Close"] as const;

/** Tipo (`line`, `candlestick`...) da série `index` na configuração do gráfico. */
function seriesKind(config: ApexOptions, index: number): string | undefined {
  const entry = Array.isArray(config.series) ? config.series[index] : undefined;
  return typeof entry === "object" && entry !== null && "type" in entry ? entry.type : undefined;
}

/** Tooltip combinado: valor da linha ou OHLC do candle. */
export function candlestickTooltip({
  series,
  seriesIndex,
  dataPointIndex,
  w,
}: CandleTooltipContext): string {
  const kind = seriesKind(w.config, seriesIndex);
  if (kind === "line") return String(series[seriesIndex]?.[dataPointIndex] ?? "");
  if (kind !== "candlestick") return "";
  const { seriesCandleO, seriesCandleH, seriesCandleL, seriesCandleC } = w.globals;
  const values = [seriesCandleO, seriesCandleH, seriesCandleL, seriesCandleC].map(
    (source) => source[seriesIndex]?.[dataPointIndex],
  );
  const rows = CANDLE_FIELDS.map(
    (field, index) =>
      `<div class="pb-2">${field}: <span class="value font-semibold">${values[index]}</span></div>`,
  );
  return `<div class="apexcharts-tooltip-candlestick px-3 py-2">${rows.join("")}</div>`;
}

/** Nome da série atual (cabeçalho do tooltip por coluna empilhada). */
export const seriesNameOnly = (_value: ChartValue, context?: FormatterContext): string =>
  context?.w.globals.seriesNames[context.seriesIndex] ?? "";
