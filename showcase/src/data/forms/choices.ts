import { code, text, type DocRowSpec } from "./docRows";

/** Texto de apoio do cartão Choices.js. */
export const CHOICES_INTRO =
  "Choices.js is a lightweight, configurable select box/text input plugin. Similar to Select2 and Selectize but without the jQuery dependency.";

export const SELECT2_INTRO =
  "Select2 is an advanced replacement for standard select boxes. It supports searching, remote data sources, and infinite scrolling of results.";

export const SELECT2_NOTE = "This is a jQuery-based plugin, so you need to include jQuery for it to work.";

export type ChoicesRowId =
  | "single-default"
  | "single-groups"
  | "single-no-search"
  | "single-no-sorting"
  | "multi-default"
  | "multi-remove"
  | "multi-groups"
  | "text-limit"
  | "text-unique"
  | "text-disabled";

export type ChoicesRowSpec = DocRowSpec & { id: ChoicesRowId };

export const CHOICES_ROWS: readonly ChoicesRowSpec[] = [
  {
    id: "single-default",
    title: "Single Select Input: Default",
    description: [text("Set"), code("data-choices"), text("attribute to set a default single select.")],
  },
  {
    id: "single-groups",
    title: "Single Select Input: Option Groups",
    description: [text("Set"), code("data-choices data-choices-groups"), text("attribute to set option group")],
  },
  {
    id: "single-no-search",
    title: "Single Select Input: No Search",
    description: [text("Set"), code("data-choices data-choices-search-false data-choices-removeItem")],
  },
  {
    id: "single-no-sorting",
    title: "Single Select Input: No Sorting",
    description: [text("Set"), code("data-choices data-choices-sorting-false"), text("attribute.")],
  },
  {
    id: "multi-default",
    title: "Multiple Select Input: Default",
    description: [text("Set"), code("data-choices multiple"), text("attribute.")],
  },
  {
    id: "multi-remove",
    title: "Multiple Select Input: With Remove Button",
    description: [text("Set"), code("data-choices data-choices-removeItem multiple"), text("attribute.")],
  },
  {
    id: "multi-groups",
    title: "Multiple Select Input: Option Groups",
    description: [
      text("Set"),
      code('data-choices data-choices-multiple-groups="true" multiple'),
      text("attribute."),
    ],
  },
  {
    id: "text-limit",
    title: "Text Input: Limit Values with Remove Button",
    description: [
      text("Set"),
      code('data-choices data-choices-limit="3" data-choices-removeItem'),
      text("attribute."),
    ],
  },
  {
    id: "text-unique",
    title: "Text Input: Unique Values Only",
    description: [text("Set"), code("data-choices data-choices-text-unique-true"), text("attribute.")],
  },
  {
    id: "text-disabled",
    title: "Text Input: Disabled",
    description: [text("Set"), code("data-choices data-choices-text-disabled-true"), text("attribute.")],
  },
];

export const NO_SEARCH_OPTIONS: readonly string[] = ["Zero", "One", "Two", "Three", "Four", "Five", "Six"];

/** "No Sorting": a ordem original da lista é mantida. */
export const NO_SORTING_OPTIONS: readonly string[] = [
  "Madrid",
  "Toronto",
  "Vancouver",
  "London",
  "Manchester",
  "Liverpool",
  "Paris",
  "Malaga",
  "Washington",
  "Lyon",
  "Marseille",
  "Hamburg",
  "Munich",
  "Barcelona",
  "Berlin",
  "Montreal",
  "New York",
  "Michigan",
];

export const NO_SORTING_DISABLED: readonly string[] = ["Washington"];

export const BASIC_CHOICES: readonly string[] = ["Choice 1", "Choice 2", "Choice 3"];
export const MULTI_CHOICES: readonly string[] = ["Choice 1", "Choice 2", "Choice 3", "Choice 4"];
export const MULTI_CHOICES_DISABLED: readonly string[] = ["Choice 4"];

export const TEXT_LIMIT = 3;
export const TEXT_LIMIT_INITIAL: readonly string[] = ["Task-1"];
export const TEXT_UNIQUE_INITIAL: readonly string[] = ["Project-A", "Project-B"];
export const TEXT_DISABLED_INITIAL: readonly string[] = ["josh@joshuajohnson.co.uk", "joe@bloggs.co.uk"];

export type Select2RowSpec = {
  id: "button" | "groups" | "multiple";
  title: string;
  description: string;
};

export const SELECT2_ROWS: readonly Select2RowSpec[] = [
  {
    id: "button",
    title: "Single Select Input with Button",
    description: "An example of a select dropdown with an appended button using Tailwind + Preline.",
  },
  {
    id: "groups",
    title: "Single Select Input with Groups",
    description: "Select2 can take a regular select box with optgroup support for better organization.",
  },
  {
    id: "multiple",
    title: "Multiple Select Input",
    description: "Preline multi-select with grouped options and placeholder support.",
  },
];
