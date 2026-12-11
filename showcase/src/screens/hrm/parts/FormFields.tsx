import { useCallback, useState } from "react";
import { Checkbox, Select, TextArea, TextField, Text, cn } from "@ds";
import type { FieldSpan, FormFieldSpec } from "@/data/hrm/forms";

export type FormValues = Record<string, string>;

/** Classes estáticas (o Tailwind não enxerga nomes montados em runtime). */
const SPAN_CLASS: Record<FieldSpan, string> = {
  1: "",
  2: "md:col-span-2",
  3: "md:col-span-3",
  6: "md:col-span-6",
};

/** Valor inicial de cada campo: `defaultValue`, ou a 1ª opção de selects sem placeholder. */
export function initialValues(fields: FormFieldSpec[]): FormValues {
  const values: FormValues = {};
  for (const field of fields) {
    if (field.kind === "heading" || field.kind === "divider") continue;
    if (field.kind === "select") values[field.id] = field.placeholder ? "" : (field.options[0] ?? "");
    else if (field.kind === "checkbox") values[field.id] = "";
    else values[field.id] = "defaultValue" in field && field.defaultValue ? field.defaultValue : "";
  }
  return values;
}

/** Estado controlado de um formulário descrito por `FormFieldSpec[]`. */
export function useFormValues(fields: FormFieldSpec[]) {
  const [values, setValues] = useState<FormValues>(() => initialValues(fields));
  const setValue = useCallback((id: string, next: string) => setValues((prev) => ({ ...prev, [id]: next })), []);
  const reset = useCallback(() => setValues(initialValues(fields)), [fields]);
  return { values, setValue, reset };
}

export type FormFieldsProps = {
  fields: FormFieldSpec[];
  values: FormValues;
  onChange: (id: string, value: string) => void;
  /** Valores calculados que sobrescrevem `values` (campos somente leitura). */
  computed?: FormValues;
  /** Classes da grade, ex.: `md:grid-cols-3`. */
  gridClassName: string;
};

/** Renderiza uma grade de campos a partir de especificações tipadas. */
export function FormFields({ fields, values, onChange, computed, gridClassName }: FormFieldsProps) {
  return (
    <div className={cn("grid grid-cols-1 gap-x-4 gap-y-5", gridClassName)}>
      {fields.map((field) => {
        const wrapperClass = SPAN_CLASS[field.span ?? 1];
        switch (field.kind) {
          case "heading":
            return (
              <h3 key={field.id} className={cn("font-ds-text text-ds-caption font-semibold uppercase text-ds-ink-muted-48", wrapperClass)}>
                {field.label}
              </h3>
            );
          case "divider":
            return <hr key={field.id} className={cn("border-ds-hairline", wrapperClass)} />;
          case "select":
            return (
              <Select
                key={field.id}
                id={field.id}
                label={field.label}
                required={field.required}
                className={wrapperClass}
                placeholder={field.placeholder}
                value={values[field.id] ?? ""}
                options={
                  field.placeholder
                    ? [{ value: "", label: field.placeholder }, ...field.options.map((o) => ({ value: o, label: o }))]
                    : field.options.map((o) => ({ value: o, label: o }))
                }
                onValueChange={(next) => onChange(field.id, next)}
              />
            );
          case "textarea":
            return (
              <div key={field.id} className={wrapperClass}>
                <TextArea
                  id={field.id}
                  label={field.label}
                  required={field.required}
                  rows={field.rows}
                  placeholder={field.placeholder}
                  value={values[field.id] ?? ""}
                  onChange={(event) => onChange(field.id, event.target.value)}
                />
              </div>
            );
          case "checkbox":
            return (
              <div key={field.id} className={wrapperClass}>
                <Checkbox
                  id={field.id}
                  label={field.label}
                  checked={values[field.id] === "true"}
                  onChange={(event) => onChange(field.id, String(event.target.checked))}
                />
              </div>
            );
          default:
            return (
              <div key={field.id} className={wrapperClass}>
                <TextField
                  id={field.id}
                  label={field.label}
                  type={field.kind}
                  required={field.required}
                  readOnly={field.readOnly}
                  placeholder={field.placeholder}
                  min={field.kind === "number" ? 0 : undefined}
                  controlClassName={field.kind === "file" ? "leading-normal" : undefined}
                  {...(field.kind === "file"
                    ? {}
                    : { value: computed?.[field.id] ?? values[field.id] ?? "" })}
                  onChange={(event) => onChange(field.id, event.target.value)}
                />
                {field.hint ? (
                  <Text variant="fine-print" tone="muted-48" as="p" className="mt-1">
                    {field.hint}
                  </Text>
                ) : null}
              </div>
            );
        }
      })}
    </div>
  );
}
