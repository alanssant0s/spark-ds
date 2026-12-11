import { useId } from "react";
import { cn } from "@ds/lib/cn";
import type { WizardField } from "@/data/forms/wizard";
import { FieldFeedback } from "../FieldFeedback";
import { FILE_INPUT_CLASS, FIELD_FRAME_CLASS, CONTROL_SIZE_CLASS, FOCUS_RING_CLASS } from "../fieldStyles";
import { InputField } from "../InputField";
import { SelectField } from "../SelectField";

const LABEL_CLASS = "mb-2 block font-ds-text text-ds-body font-semibold text-ds-ink";

export type WizardFieldControlProps = {
  field: WizardField;
  value: string;
  error?: string;
  onChange: (value: string) => void;
};

/** Campo de wizard: rótulo + controle (texto, data, select ou arquivo) + erro. */
export function WizardFieldControl({ field, value, error, onChange }: WizardFieldControlProps) {
  const id = useId();
  const tone = error ? "danger" : "default";

  return (
    <div>
      <label htmlFor={id} className={LABEL_CLASS}>
        {field.label}
      </label>
      {field.kind === "select" ? (
        <SelectField
          id={id}
          options={[...(field.options ?? [])]}
          placeholder={field.placeholder}
          value={value}
          onValueChange={onChange}
          tone={tone}
          mutedPlaceholder={value === ""}
        />
      ) : field.kind === "file" ? (
        <input
          id={id}
          type="file"
          className={cn(
            FIELD_FRAME_CLASS,
            CONTROL_SIZE_CLASS.md,
            FILE_INPUT_CLASS,
            FOCUS_RING_CLASS,
            "block w-full font-ds-text",
          )}
        />
      ) : (
        <InputField
          id={id}
          type={field.kind}
          placeholder={field.placeholder}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          tone={tone}
          toneIcon={false}
          aria-invalid={Boolean(error)}
        />
      )}
      {error ? <FieldFeedback tone="danger">{error}</FieldFeedback> : null}
    </div>
  );
}
