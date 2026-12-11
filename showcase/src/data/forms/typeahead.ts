export const TYPEAHEAD_INTRO =
  "a flexible JavaScript library that provides a strong foundation for building robust typeaheads";
export const TYPEAHEAD_LINK_LABEL = "Typeahead on View Official Website";
export const TYPEAHEAD_LINK_URL = "https://twitter.github.io/typeahead.js/";

export const US_STATES: readonly string[] = [
  "Alabama", "Alaska", "Arizona", "Arkansas", "California", "Colorado", "Connecticut", "Delaware", "Florida",
  "Georgia", "Hawaii", "Idaho", "Illinois", "Indiana", "Iowa", "Kansas", "Kentucky", "Louisiana", "Maine",
  "Maryland", "Massachusetts", "Michigan", "Minnesota", "Mississippi", "Missouri", "Montana", "Nebraska",
  "Nevada", "New Hampshire", "New Jersey", "New Mexico", "New York", "North Carolina", "North Dakota", "Ohio",
  "Oklahoma", "Oregon", "Pennsylvania", "Rhode Island", "South Carolina", "South Dakota", "Tennessee", "Texas",
  "Utah", "Vermont", "Virginia", "Washington", "West Virginia", "Wisconsin", "Wyoming",
];

export type OscarWinner = { title: string; year: number };

export const OSCAR_WINNERS: readonly OscarWinner[] = [
  { title: "Casablanca", year: 1943 },
  { title: "The Godfather", year: 1972 },
  { title: "Schindler's List", year: 1993 },
  { title: "Gladiator", year: 2000 },
  { title: "The Departed", year: 2006 },
  { title: "Parasite", year: 2019 },
  { title: "Oppenheimer", year: 2023 },
];

export const NBA_TEAMS: readonly string[] = ["Boston Celtics", "Chicago Bulls", "Golden State Warriors", "Los Angeles Lakers", "Miami Heat"];
export const NHL_TEAMS: readonly string[] = ["Boston Bruins", "Chicago Blackhawks", "Detroit Red Wings", "Montreal Canadiens", "Toronto Maple Leafs"];

export type TypeaheadRowId = "basic" | "bloodhound" | "prefetch" | "default" | "template" | "datasets";

export const TYPEAHEAD_ROWS: readonly { id: TypeaheadRowId; title: string; placeholder: string }[] = [
  { id: "basic", title: "Basic", placeholder: "Enter states from USA" },
  { id: "bloodhound", title: "BloodHound (Suggestion Engine)", placeholder: "Enter states from USA" },
  { id: "prefetch", title: "Prefetch", placeholder: "Enter states from USA" },
  { id: "default", title: "Default Suggestions", placeholder: "Default Suggestions" },
  { id: "template", title: "Custom Template", placeholder: "Search For Oscar Winner" },
  { id: "datasets", title: "Multiple Datasets", placeholder: "NBA and NHL Teams" },
];
