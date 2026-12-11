import type { SelectOption } from "@ds";

/** Opções do select com ícone ("Select with Icon"). */
export const DISCOUNT_OPTIONS: readonly SelectOption[] = [
  { value: "none", label: "No Discount" },
  { value: "flat", label: "Flat Discount" },
  { value: "percentage", label: "Percentage Discount" },
];

/** Opções dos selects "Open this select menu". */
export const SELECT_MENU_OPTIONS: readonly SelectOption[] = [
  { value: "1", label: "One" },
  { value: "2", label: "Two" },
  { value: "3", label: "Three" },
];

export const MULTI_SELECT_VALUES: readonly string[] = ["1", "2", "3", "4", "5"];

/** Ação do menu "Dropdown + Input". */
export const INPUT_DROPDOWN_ITEMS: readonly { id: string; label: string }[] = [
  { id: "action", label: "Action" },
  { id: "another", label: "Another action" },
  { id: "else", label: "Something else here" },
];

export const GROUP_SELECT_OPTIONS: readonly SelectOption[] = [
  { value: "one", label: "One" },
  { value: "two", label: "Two" },
  { value: "three", label: "Three" },
];

export const BATCH_OPTIONS: readonly { value: string; label: string }[] = [
  { value: "left", label: "Left" },
  { value: "middle", label: "Middle" },
  { value: "right", label: "Right" },
];

export const CHECKBOX_TOGGLES: readonly { value: string; label: string }[] = [
  { value: "one", label: "One" },
  { value: "two", label: "Two" },
  { value: "three", label: "Three" },
];

export const RANGE_INITIAL_VALUE = 50;
export const DEFAULT_COLOR = "#2563eb";
