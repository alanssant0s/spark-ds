import { useState } from "react";
import { SELECT2_INTRO, SELECT2_NOTE, SELECT2_ROWS, type Select2RowSpec } from "@/data/forms/choices";
import { US_TIME_ZONE_GROUPS } from "@/data/forms/optionGroups";
import { flattenGroups, selectableOptions } from "../groupedOptions";
import { DocRow, DocRows, FormCard } from "../layout";
import { SelectField } from "../SelectField";
import { TagInput } from "../TagInput";

const SINGLE_DEFAULT = "AK";
const GROUPED_PLACEHOLDER = "Select";
const MULTIPLE_PLACEHOLDER = "Choose ...";

function Select2Control({ row }: { row: Select2RowSpec }) {
  const [single, setSingle] = useState(SINGLE_DEFAULT);
  const [grouped, setGrouped] = useState("");
  const [multiple, setMultiple] = useState<string[]>([]);

  if (row.id === "button") {
    return (
      <SelectField
        aria-label={row.title}
        options={selectableOptions(US_TIME_ZONE_GROUPS)}
        value={single}
        onValueChange={setSingle}
      />
    );
  }
  if (row.id === "groups") {
    return (
      <SelectField
        aria-label={row.title}
        options={flattenGroups(US_TIME_ZONE_GROUPS)}
        placeholder={GROUPED_PLACEHOLDER}
        value={grouped}
        onValueChange={setGrouped}
      />
    );
  }
  return (
    <TagInput
      aria-label={row.title}
      value={multiple}
      onChange={setMultiple}
      groups={US_TIME_ZONE_GROUPS}
      placeholder={MULTIPLE_PLACEHOLDER}
      removable
      chipStyle="select2"
    />
  );
}

/** Cartão "Select2" com o aviso de dependência do jQuery. */
export function Select2Card() {
  return (
    <FormCard title="Select2" description={SELECT2_INTRO}>
      <p className="mb-5 rounded-ds-xs bg-ds-warning-soft px-4 py-3 font-ds-text text-ds-body text-ds-warning">
        <strong className="font-semibold">Note:</strong> {SELECT2_NOTE}
      </p>
      <DocRows>
        {SELECT2_ROWS.map((row) => (
          <DocRow key={row.id} title={row.title} description={row.description} titleClassName="font-medium!">
            <Select2Control row={row} />
          </DocRow>
        ))}
      </DocRows>
    </FormCard>
  );
}
