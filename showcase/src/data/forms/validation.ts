import type { SelectOption } from "@ds";
import type { FieldRule, FieldValue } from "./validationTypes";

export type AddressField = "firstName" | "lastName" | "username" | "city" | "state" | "zip" | "terms";

/** Estados do formulário "Custom styles Validation". */
export const CUSTOM_STATE_OPTIONS: readonly SelectOption[] = [
  { value: "California", label: "California" },
  { value: "Texas", label: "Texas" },
  { value: "New York", label: "New York" },
  { value: "Florida", label: "Florida" },
];

/** Estados do formulário "Server-side" (sem New York). */
export const SERVER_STATE_OPTIONS: readonly SelectOption[] = CUSTOM_STATE_OPTIONS.filter(
  (option) => option.value !== "New York",
);

export const SUPPORTED_SELECT_OPTIONS: readonly SelectOption[] = [
  { value: "1", label: "One" },
  { value: "2", label: "Two" },
  { value: "3", label: "Three" },
];

const ZIP_CODE_PATTERN = /^\d{5}(-\d{4})?$/;

export const CUSTOM_VALIDATION_RULES: Record<AddressField, FieldRule> = {
  firstName: { requiredMessage: "Please provide your first name." },
  lastName: { requiredMessage: "Please provide your last name." },
  username: { requiredMessage: "Please choose a valid username." },
  city: { requiredMessage: "Please provide a valid city name." },
  state: { requiredMessage: "Please select your state." },
  zip: {
    requiredMessage: "Please enter a valid zip code.",
    pattern: { regex: ZIP_CODE_PATTERN, message: "Please enter a valid zip code." },
  },
  terms: { requiredMessage: "You must agree before submitting." },
};

export const CUSTOM_VALIDATION_INITIAL: Record<AddressField, FieldValue> = {
  firstName: "John",
  lastName: "Doe",
  username: "",
  city: "",
  state: "",
  zip: "",
  terms: false,
};

/** Os campos de "Server-side" são fixos: o servidor já devolveu o resultado. */
export type ServerFieldState = {
  state: "valid" | "invalid";
  message: string;
};

export const SERVER_FIELD_STATES = {
  firstName: { state: "valid", message: "Looks good!" },
  lastName: { state: "valid", message: "Looks good!" },
  username: { state: "invalid", message: "Please choose a username." },
  city: { state: "invalid", message: "Please provide a valid city." },
  state: { state: "invalid", message: "Please select a valid state." },
  zip: { state: "invalid", message: "Please provide a valid zip." },
} as const satisfies Record<string, ServerFieldState>;

export const SERVER_TERMS_MESSAGE = "You must agree before submitting.";
