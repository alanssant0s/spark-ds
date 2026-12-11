import { useId } from "react";
import { Autocomplete, type AutocompleteOption } from "@ds";
import {
  NBA_TEAMS,
  NHL_TEAMS,
  OSCAR_WINNERS,
  US_STATES,
  type TypeaheadRowId,
} from "@/data/forms/typeahead";
import { CONTROL_PAD_END, CONTROL_PAD_START, CONTROL_SHAPE_CLASS, CONTROL_SIZE_CLASS } from "../fieldStyles";

const toOptions = (values: readonly string[], prefix = ""): AutocompleteOption[] =>
  values.map((value) => ({ value: `${prefix}${value}`, label: `${prefix}${value}` }));

const OPTIONS_BY_ROW: Record<TypeaheadRowId, AutocompleteOption[]> = {
  basic: toOptions(US_STATES),
  bloodhound: toOptions(US_STATES),
  prefetch: toOptions(US_STATES),
  default: toOptions(US_STATES),
  template: OSCAR_WINNERS.map((winner) => ({
    value: winner.title,
    label: `${winner.title} (${winner.year})`,
  })),
  datasets: [...toOptions(NBA_TEAMS, "NBA · "), ...toOptions(NHL_TEAMS, "NHL · ")],
};

/** Typeahead com o `Autocomplete` do DS e a medida de campo do Paces. */
export function TypeaheadField({ row, placeholder, label }: { row: TypeaheadRowId; placeholder: string; label: string }) {
  const id = useId();
  return (
    <>
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <Autocomplete
        id={id}
        options={OPTIONS_BY_ROW[row]}
        placeholder={placeholder}
        controlClassName={[CONTROL_SIZE_CLASS.md, CONTROL_SHAPE_CLASS, CONTROL_PAD_START, CONTROL_PAD_END].join(" ")}
      />
    </>
  );
}
