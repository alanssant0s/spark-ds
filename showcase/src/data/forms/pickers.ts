import { code, text, type DocRowSpec } from "./docRows";

export const FLATPICKR_INTRO = "Lightweight, powerful javascript datetimepicker with no dependencies";

/** Data "de hoje" nas telas (fixa, para o resultado ser reproduzível): 10/12/2026 17:20. */
export const REFERENCE_DATE = new Date(2026, 11, 10, 17, 20);

export type DateFormatPattern = "d M, Y" | "d.m.y" | "F j, Y" | "m/d/Y";

export type DatePickerRowSpec = DocRowSpec & {
  mode: "single" | "multiple" | "range";
  format: DateFormatPattern;
  withTime?: boolean;
  weekNumbers?: boolean;
  placeholder?: string;
  /** Valor inicial; vazio = campo sem seleção. */
  initial: readonly Date[];
  min?: Date;
  max?: Date;
  disabled?: readonly Date[];
};

export const DATE_PICKER_ROWS: readonly DatePickerRowSpec[] = [
  {
    id: "basic",
    title: "Basic",
    description: [text("Set"), code('data-provider="flatpickr" data-date-format="d M, Y"')],
    mode: "single",
    format: "d M, Y",
    initial: [REFERENCE_DATE],
  },
  {
    id: "datetime",
    title: "DateTime",
    description: [text("Set"), code('data-provider="flatpickr" data-date-format="d.m.y" data-enable-time.')],
    mode: "single",
    format: "d.m.y",
    withTime: true,
    initial: [REFERENCE_DATE],
  },
  {
    id: "human",
    title: "Human-Friendly Dates",
    description: [text("Set"), code('data-provider="flatpickr" data-altFormat="F j, Y".')],
    mode: "single",
    format: "F j, Y",
    initial: [REFERENCE_DATE],
  },
  {
    id: "minmax",
    title: "MinDate and MaxDate",
    description: [
      text("Set"),
      code('data-provider="flatpickr" data-date-format="d M, Y" data-minDate="..." data-maxDate="...".'),
    ],
    mode: "single",
    format: "d M, Y",
    placeholder: "Select date",
    initial: [],
    min: new Date(2026, 11, 5),
    max: new Date(2026, 11, 25),
  },
  {
    id: "default",
    title: "Default Date",
    description: [text("Set"), code('data-provider="flatpickr" data-default-date="..."'), text(".")],
    mode: "single",
    format: "d M, Y",
    initial: [new Date(2026, 0, 25)],
  },
  {
    id: "disabled",
    title: "Disabling Dates",
    description: [text("Set"), code('data-provider="flatpickr" data-disable-date="..."'), text(".")],
    mode: "single",
    format: "d M, Y",
    initial: [REFERENCE_DATE],
    disabled: [new Date(2026, 11, 15), new Date(2026, 11, 16), new Date(2026, 11, 17)],
  },
  {
    id: "multiple",
    title: "Selecting Multiple Dates",
    description: [text("Set"), code('data-provider="flatpickr" data-multiple-date="true"'), text(".")],
    mode: "multiple",
    format: "d M, Y",
    initial: [REFERENCE_DATE],
  },
  {
    id: "range",
    title: "Range",
    description: [text("Set"), code('data-provider="flatpickr" data-range-date="true"'), text(".")],
    mode: "range",
    format: "d M, Y",
    initial: [REFERENCE_DATE],
  },
  {
    id: "weeks",
    title: "Week Numbers",
    description: [text("Set"), code('data-provider="flatpickr" data-week-number'), text(".")],
    mode: "single",
    format: "d M, Y",
    weekNumbers: true,
    initial: [REFERENCE_DATE],
  },
];

/** Calendário "inline": mês de janeiro de 2026 com o dia 25 marcado. */
export const INLINE_DATE_ROW: DocRowSpec = {
  id: "inline",
  title: "Inline",
  description: [text("Set"), code('data-provider="flatpickr" data-inline-date="true"'), text(".")],
};
export const INLINE_DATE_INITIAL = new Date(2026, 0, 25);

export type TimePickerRowSpec = DocRowSpec & {
  initialHour: number;
  initialMinute: number;
  /** Limites opcionais (minutos desde 00:00). */
  minMinutes?: number;
  maxMinutes?: number;
  inline?: boolean;
  hour12?: boolean;
};

const TIME_ATTR_SUFFIX = text("attribute.");

export const TIME_PICKER_ROWS: readonly TimePickerRowSpec[] = [
  {
    id: "time-basic",
    title: "Timepicker",
    description: [text("Set"), code('data-provider="timepickr" data-time-basic="true"'), TIME_ATTR_SUFFIX],
    initialHour: 17,
    initialMinute: 20,
  },
  {
    id: "time-24",
    title: "24-hour Time Picker",
    description: [text("Set"), code('data-provider="timepickr" data-time-hrs="true"'), TIME_ATTR_SUFFIX],
    initialHour: 17,
    initialMinute: 20,
  },
  {
    id: "time-limits",
    title: "Time Picker w/ Limits",
    description: [
      text("Set"),
      code('data-provider="timepickr" data-min-time="Min.Time" data-max-time="Max.Time"'),
      TIME_ATTR_SUFFIX,
    ],
    initialHour: 17,
    initialMinute: 20,
    minMinutes: 8 * 60,
    maxMinutes: 20 * 60,
  },
  {
    id: "time-preload",
    title: "Preloading Time",
    description: [
      text("Set"),
      code('data-provider="timepickr" data-default-time="Your Default Time"'),
      TIME_ATTR_SUFFIX,
    ],
    initialHour: 16,
    initialMinute: 45,
  },
  {
    id: "time-inline",
    title: "Inline",
    description: [
      text("Set"),
      code('data-provider="timepickr" data-time-inline="Your Default Time"'),
      TIME_ATTR_SUFFIX,
    ],
    initialHour: 11,
    initialMinute: 42,
    inline: true,
    hour12: true,
  },
];

export type RangeRowId = "range" | "range-time" | "single" | "predefined";

export const DATE_RANGE_INTRO_TITLE = "Date Range Picker";

export const DATE_RANGE_ROWS: readonly (DocRowSpec & { id: RangeRowId })[] = [
  { id: "range", title: "Date Range", description: [text("Select a custom date range from the calendar.")] },
  {
    id: "range-time",
    title: "Date Range Picker With Times",
    description: [text("Includes both start and end time selection.")],
  },
  { id: "single", title: "Single Date Picker", description: [text("Select a single date (e.g., birthday).")] },
  {
    id: "predefined",
    title: "Predefined Date Ranges",
    description: [text('Choose from common ranges like "Last 7 Days", etc.')],
  },
];

export type RangePreset = { id: string; label: string; days: number; endOffsetDays: number };

/** Atalhos do seletor "Predefined Date Ranges" (intervalo = `days` dias terminando `endOffsetDays` antes de hoje). */
export const RANGE_PRESETS: readonly RangePreset[] = [
  { id: "today", label: "Today", days: 1, endOffsetDays: 0 },
  { id: "yesterday", label: "Yesterday", days: 1, endOffsetDays: 1 },
  { id: "last-7", label: "Last 7 Days", days: 7, endOffsetDays: 0 },
  { id: "last-30", label: "Last 30 Days", days: 30, endOffsetDays: 0 },
];
export const DEFAULT_RANGE_PRESET_ID = "last-30";

export type ColorRowSpec = DocRowSpec & { initial: string };

const colorDescription = (className: string, suffix: string): DocRowSpec["description"] => [
  text("Use"),
  code(className),
  text(suffix),
];

export const COLOR_EXAMPLE_TITLE = "Example";

export const COLOR_ROWS: readonly ColorRowSpec[] = [
  {
    id: "classic",
    title: "Classic Demo",
    description: colorDescription("classic-colorpicker", "class to set classic colorpicker."),
    initial: "#236dc9",
  },
  {
    id: "monolith",
    title: "Monolith Demo",
    description: colorDescription("monolith-colorpicker", "class to set monolith colorpicker."),
    initial: "#f7577e",
  },
  {
    id: "nano",
    title: "Nano Demo",
    description: colorDescription("nano-colorpicker", "class to set nano colorpicker."),
    initial: "#5bc3e1",
  },
  {
    id: "demo",
    title: "Demo",
    description: colorDescription("colorpicker-demo", "class to set demo option colorpicker."),
    initial: "#236dc9",
  },
  {
    id: "opacity",
    title: "Picker with Opacity & Hue",
    description: colorDescription("colorpicker-opacity-hue", "class to set colorpicker with opacity & hue."),
    initial: "#f7577e",
  },
  {
    id: "switch",
    title: "Switches",
    description: colorDescription("colorpicker-switch", "class to set switch colorpicker."),
    initial: "",
  },
  {
    id: "input",
    title: "Picker with Input",
    description: colorDescription("colorpicker-input", "class to set colorpicker with input."),
    initial: "#f7b84b",
  },
  {
    id: "format",
    title: "Color Format",
    description: colorDescription("colorpicker-format", "class to set colorpicker with format option."),
    initial: "#f06548",
  },
];
