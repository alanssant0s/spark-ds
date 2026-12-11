export type GroupOption = {
  value: string;
  label: string;
  disabled?: boolean;
};

export type OptionGroup = {
  label: string;
  disabled?: boolean;
  options: readonly GroupOption[];
};

/** Cidades agrupadas por país (Choices.js: option groups). */
export const CITY_GROUPS: readonly OptionGroup[] = [
  {
    label: "UK",
    options: [
      { value: "London", label: "London" },
      { value: "Manchester", label: "Manchester" },
      { value: "Liverpool", label: "Liverpool" },
    ],
  },
  {
    label: "FR",
    options: [
      { value: "Paris", label: "Paris" },
      { value: "Lyon", label: "Lyon" },
      { value: "Marseille", label: "Marseille" },
    ],
  },
  {
    label: "DE",
    disabled: true,
    options: [
      { value: "Hamburg", label: "Hamburg" },
      { value: "Munich", label: "Munich" },
      { value: "Berlin", label: "Berlin" },
    ],
  },
  {
    label: "US",
    options: [
      { value: "New York", label: "New York" },
      { value: "Washington", label: "Washington", disabled: true },
      { value: "Michigan", label: "Michigan" },
    ],
  },
  {
    label: "SP",
    options: [
      { value: "Madrid", label: "Madrid" },
      { value: "Barcelona", label: "Barcelona" },
      { value: "Malaga", label: "Malaga" },
    ],
  },
  {
    label: "CA",
    options: [
      { value: "Montreal", label: "Montreal" },
      { value: "Toronto", label: "Toronto" },
      { value: "Vancouver", label: "Vancouver" },
    ],
  },
];

/** Estados dos EUA agrupados por fuso horário (Select2: groups). */
export const US_TIME_ZONE_GROUPS: readonly OptionGroup[] = [
  {
    label: "Alaskan/Hawaiian Time Zone",
    options: [
      { value: "AK", label: "Alaska" },
      { value: "HI", label: "Hawaii" },
    ],
  },
  {
    label: "Pacific Time Zone",
    options: [
      { value: "CA", label: "California" },
      { value: "NV", label: "Nevada" },
      { value: "OR", label: "Oregon" },
      { value: "WA", label: "Washington" },
    ],
  },
  {
    label: "Mountain Time Zone",
    options: [
      { value: "AZ", label: "Arizona" },
      { value: "CO", label: "Colorado" },
      { value: "ID", label: "Idaho" },
      { value: "MT", label: "Montana" },
      { value: "NE", label: "Nebraska" },
      { value: "NM", label: "New Mexico" },
      { value: "ND", label: "North Dakota" },
      { value: "UT", label: "Utah" },
      { value: "WY", label: "Wyoming" },
    ],
  },
  {
    label: "Central Time Zone",
    options: [
      { value: "AL", label: "Alabama" },
      { value: "AR", label: "Arkansas" },
      { value: "IL", label: "Illinois" },
      { value: "IA", label: "Iowa" },
      { value: "KS", label: "Kansas" },
      { value: "KY", label: "Kentucky" },
      { value: "LA", label: "Louisiana" },
      { value: "MN", label: "Minnesota" },
      { value: "MS", label: "Mississippi" },
      { value: "MO", label: "Missouri" },
      { value: "OK", label: "Oklahoma" },
      { value: "SD", label: "South Dakota" },
      { value: "TX", label: "Texas" },
      { value: "TN", label: "Tennessee" },
      { value: "WI", label: "Wisconsin" },
    ],
  },
  {
    label: "Eastern Time Zone",
    options: [
      { value: "CT", label: "Connecticut" },
      { value: "DE", label: "Delaware" },
      { value: "FL", label: "Florida" },
      { value: "GA", label: "Georgia" },
      { value: "IN", label: "Indiana" },
      { value: "ME", label: "Maine" },
      { value: "MD", label: "Maryland" },
      { value: "MA", label: "Massachusetts" },
      { value: "MI", label: "Michigan" },
      { value: "NH", label: "New Hampshire" },
      { value: "NJ", label: "New Jersey" },
      { value: "NY", label: "New York" },
      { value: "NC", label: "North Carolina" },
      { value: "OH", label: "Ohio" },
      { value: "PA", label: "Pennsylvania" },
      { value: "RI", label: "Rhode Island" },
      { value: "SC", label: "South Carolina" },
      { value: "VT", label: "Vermont" },
      { value: "VA", label: "Virginia" },
      { value: "WV", label: "West Virginia" },
    ],
  },
];

/** Lista simples como um único grupo sem título (selects sem `optgroup`). */
export function toOptionGroup(values: readonly string[], disabledValues: readonly string[] = []): OptionGroup {
  return {
    label: "",
    options: values.map((value) => ({ value, label: value, disabled: disabledValues.includes(value) })),
  };
}
