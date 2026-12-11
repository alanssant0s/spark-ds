import { useState, type FormEvent } from "react";
import { Button, Checkbox, Modal, Select, TextArea, TextField } from "@ds";
import type { FormFieldDef, RecordFormDef } from "@/data/finance/forms";

export type FormValues = Record<string, string>;

export type RecordFormModalProps = {
  form: RecordFormDef;
  open: boolean;
  onClose: () => void;
  onSubmit: (values: FormValues) => void;
  /** Geradores para campos com `generate` (ex.: chave de API). */
  generators?: Record<string, () => string>;
};

const CHECKED = "true";
const INPUT_TYPE: Partial<Record<FormFieldDef["kind"], string>> = {
  datetime: "datetime-local",
};

type FieldProps = {
  field: FormFieldDef;
  value: string;
  onChange: (value: string) => void;
  generator?: () => string;
};

function FormControl({ field, value, onChange, generator }: FieldProps) {
  const id = `field-${field.name}`;
  if (field.kind === "checkbox") {
    return <Checkbox id={id} label={field.label} checked={value === CHECKED} onChange={(event) => onChange(event.target.checked ? CHECKED : "")} />;
  }
  if (field.kind === "textarea") {
    return (
      <TextArea
        id={id}
        label={field.label}
        placeholder={field.placeholder}
        value={value}
        rows={3}
        required={field.required}
        onChange={(event) => onChange(event.target.value)}
      />
    );
  }
  if (field.kind === "select") {
    return (
      <Select
        id={id}
        label={field.label}
        placeholder={`Select ${field.label.toLowerCase()}`}
        required={field.required}
        value={value}
        options={[...(field.options ?? [])]}
        onValueChange={onChange}
      />
    );
  }
  const input = (
    <TextField
      id={id}
      label={field.label}
      type={INPUT_TYPE[field.kind] ?? field.kind}
      placeholder={field.placeholder}
      required={field.required}
      value={value}
      className={generator ? "min-w-0 flex-1" : undefined}
      onChange={(event) => onChange(event.target.value)}
    />
  );
  if (!generator) return input;
  return (
    <div className="flex items-end gap-2">
      {input}
      <Button variant="secondary" onClick={() => onChange(generator())}>
        Generate
      </Button>
    </div>
  );
}

/**
 * Modal de cadastro genérico das telas financeiras. Os campos vêm de uma `RecordFormDef`
 * (dados), então cada tela só informa a definição e o que fazer ao salvar.
 */
export function RecordFormModal({ form, open, onClose, onSubmit, generators = {} }: RecordFormModalProps) {
  const [values, setValues] = useState<FormValues>({});

  const close = () => {
    setValues({});
    onClose();
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit(values);
    close();
  };

  return (
    <Modal
      open={open}
      onClose={close}
      title={form.title}
      footer={
        <div className="flex justify-end gap-2">
          <Button variant="pearl" size="sm" onClick={close}>
            Cancel
          </Button>
          <Button size="sm" type="submit" form={form.id}>
            {form.submitLabel}
          </Button>
        </div>
      }
    >
      <form id={form.id} onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
        {form.fields.map((field) => (
          <div key={field.name} className={field.full ? "sm:col-span-2" : undefined}>
            <FormControl
              field={field}
              value={values[field.name] ?? ""}
              generator={field.generate ? generators[field.name] : undefined}
              onChange={(next) => setValues((current) => ({ ...current, [field.name]: next }))}
            />
          </div>
        ))}
      </form>
    </Modal>
  );
}
