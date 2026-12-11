import { useState } from "react";
import { Select, Switch, TextArea, TextField } from "@ds";
import type { SettingsField } from "@/data/ecommerce/settings";
import { optionsFrom } from "./ListCard";
import { ToneButton } from "./ToneButton";

const MULTISELECT_FIRST_SELECTED = 1;

function MultiSelectChips({ field }: { field: SettingsField }) {
  const [selected, setSelected] = useState<ReadonlySet<string>>(new Set((field.options ?? []).slice(0, MULTISELECT_FIRST_SELECTED)));
  const toggle = (option: string) =>
    setSelected((current) => {
      const next = new Set(current);
      if (next.has(option)) next.delete(option);
      else next.add(option);
      return next;
    });
  return (
    <fieldset className="m-0 border-0 p-0">
      <legend className="mb-1.5 text-ds-caption font-medium text-ds-ink">{field.label}</legend>
      <div className="flex flex-wrap gap-2">
        {(field.options ?? []).map((option) => (
          <button
            key={option}
            type="button"
            aria-pressed={selected.has(option)}
            className={`rounded-full border px-3 py-1 text-ds-caption ${selected.has(option) ? "border-ds-primary bg-ds-primary-soft text-ds-primary" : "border-ds-hairline text-ds-ink-muted-80"}`}
            onClick={() => toggle(option)}
          >
            {option}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

function SwitchRow({ field }: { field: SettingsField }) {
  const [checked, setChecked] = useState(Boolean(field.defaultChecked));
  return (
    <div className="flex items-center justify-between gap-3 rounded-ds-sm border border-ds-hairline px-3 py-2.5">
      <span className="text-ds-caption text-ds-ink">{field.label}</span>
      <Switch checked={checked} onCheckedChange={setChecked} aria-label={field.label} />
    </div>
  );
}

/** Renderiza o controle certo para cada tipo de campo de configuração. */
export function SettingsFieldControl({ field }: { field: SettingsField }) {
  switch (field.kind) {
    case "textarea":
      return <TextArea id={field.id} label={field.label} rows={field.rows} placeholder={field.placeholder} />;
    case "select":
      return <Select id={field.id} label={field.label} placeholder={field.placeholder ?? "Select"} options={optionsFrom(field.options ?? [])} />;
    case "multiselect":
      return <MultiSelectChips field={field} />;
    case "switch":
      return <SwitchRow field={field} />;
    case "action":
      return <ToneButton tone="light" type="button" className="self-end text-ds-ink!">{field.label}</ToneButton>;
    case "file":
      return <TextField id={field.id} label={field.label} type="file" />;
    case "color":
      return <TextField id={field.id} label={field.label} type="color" defaultValue={field.defaultValue} />;
    default:
      return <TextField id={field.id} label={field.label} type={field.kind} placeholder={field.placeholder} defaultValue={field.defaultValue} />;
  }
}
