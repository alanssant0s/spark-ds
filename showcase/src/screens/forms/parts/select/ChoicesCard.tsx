import { useState, type ReactNode } from "react";
import {
  BASIC_CHOICES,
  CHOICES_INTRO,
  CHOICES_ROWS,
  MULTI_CHOICES,
  MULTI_CHOICES_DISABLED,
  NO_SEARCH_OPTIONS,
  NO_SORTING_DISABLED,
  NO_SORTING_OPTIONS,
  TEXT_DISABLED_INITIAL,
  TEXT_LIMIT,
  TEXT_LIMIT_INITIAL,
  TEXT_UNIQUE_INITIAL,
  type ChoicesRowId,
} from "@/data/forms/choices";
import { CITY_GROUPS, toOptionGroup } from "@/data/forms/optionGroups";
import { DocText } from "../DocText";
import { flattenGroups } from "../groupedOptions";
import { DocRow, DocRows, FormCard } from "../layout";
import { TagInput } from "../TagInput";
import { ChoicesSingleSelect } from "./ChoicesSingleSelect";

const toOptions = (values: readonly string[], disabled: readonly string[] = []) =>
  values.map((value) => ({ value, label: value, disabled: disabled.includes(value) }));

/** Multi-select de tags com estado próprio (cada linha é independente). */
function MultiChoices({
  ariaLabel,
  initial,
  groups,
  removable,
  placeholder,
}: {
  ariaLabel: string;
  initial: readonly string[];
  groups: Parameters<typeof TagInput>[0]["groups"];
  removable?: boolean;
  placeholder?: string;
}) {
  const [value, setValue] = useState<string[]>([...initial]);
  return (
    <TagInput
      aria-label={ariaLabel}
      value={value}
      onChange={setValue}
      groups={groups}
      removable={removable}
      placeholder={placeholder}
    />
  );
}

function TextChoices({
  ariaLabel,
  initial,
  limit,
  removable,
  disabled,
}: {
  ariaLabel: string;
  initial: readonly string[];
  limit?: number;
  removable?: boolean;
  disabled?: boolean;
}) {
  const [value, setValue] = useState<string[]>([...initial]);
  return (
    <TagInput
      aria-label={ariaLabel}
      value={value}
      onChange={setValue}
      limit={limit}
      removable={removable}
      disabled={disabled}
      unique
    />
  );
}

const CONTROL_BY_ROW: Record<ChoicesRowId, (title: string) => ReactNode> = {
  "single-default": (title) => (
    <ChoicesSingleSelect ariaLabel={title} placeholder="This is a placeholder" options={toOptions(BASIC_CHOICES)} />
  ),
  "single-groups": (title) => (
    <ChoicesSingleSelect
      ariaLabel={title}
      placeholder="This is a placeholder set in the config"
      options={flattenGroups(CITY_GROUPS)}
    />
  ),
  "single-no-search": (title) => (
    <ChoicesSingleSelect
      ariaLabel={title}
      defaultValue={NO_SEARCH_OPTIONS[0]}
      options={toOptions(NO_SEARCH_OPTIONS)}
      removable
    />
  ),
  "single-no-sorting": (title) => (
    <ChoicesSingleSelect
      ariaLabel={title}
      defaultValue="Madrid"
      options={toOptions(NO_SORTING_OPTIONS, NO_SORTING_DISABLED)}
    />
  ),
  "multi-default": (title) => (
    <MultiChoices
      ariaLabel={title}
      initial={[MULTI_CHOICES[0]]}
      groups={[toOptionGroup(MULTI_CHOICES, MULTI_CHOICES_DISABLED)]}
    />
  ),
  "multi-remove": (title) => (
    <MultiChoices
      ariaLabel={title}
      initial={[MULTI_CHOICES[0]]}
      groups={[toOptionGroup(MULTI_CHOICES, MULTI_CHOICES_DISABLED)]}
      removable
    />
  ),
  "multi-groups": (title) => (
    <MultiChoices ariaLabel={title} initial={[]} groups={CITY_GROUPS} placeholder="Choose a city" removable />
  ),
  "text-limit": (title) => (
    <TextChoices ariaLabel={title} initial={TEXT_LIMIT_INITIAL} limit={TEXT_LIMIT} removable />
  ),
  "text-unique": (title) => <TextChoices ariaLabel={title} initial={TEXT_UNIQUE_INITIAL} />,
  "text-disabled": (title) => <TextChoices ariaLabel={title} initial={TEXT_DISABLED_INITIAL} disabled />,
};

/** Cartão "Choices.Js": selects e inputs de texto em estilo tags. */
export function ChoicesCard() {
  return (
    <FormCard title="Choices.Js" description={CHOICES_INTRO}>
      <DocRows>
        {CHOICES_ROWS.map((row) => (
          <DocRow key={row.id} title={row.title} description={<DocText segments={row.description} />} titleClassName="font-medium!">
            {CONTROL_BY_ROW[row.id](row.title)}
          </DocRow>
        ))}
      </DocRows>
    </FormCard>
  );
}
