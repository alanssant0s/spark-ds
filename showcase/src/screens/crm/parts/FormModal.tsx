import { useState } from "react";
import { Button, Modal, Select, TextArea, TextField } from "@ds";

export type FormFieldSpec = {
  id: string;
  label: string;
  placeholder?: string;
  type?: "text" | "email" | "tel" | "number" | "date" | "textarea" | "select";
  options?: readonly string[];
  /** `true` ocupa as duas colunas da grade. */
  wide?: boolean;
};

export type FormModalProps = {
  open: boolean;
  title: string;
  fields: readonly FormFieldSpec[];
  submitLabel: string;
  onClose: () => void;
  /** Recebe os valores digitados (por `id` do campo) ao enviar. */
  onSubmit?: (values: Record<string, string>) => void;
};

/** Modal "Create/Add ..." do Paces. Os campos são controlados; o envio só fecha o modal. */
export function FormModal({ open, title, fields, submitLabel, onClose, onSubmit }: FormModalProps) {
  const [values, setValues] = useState<Record<string, string>>({});
  const setValue = (id: string, value: string) => setValues((current) => ({ ...current, [id]: value }));

  const close = () => {
    setValues({});
    onClose();
  };

  const submit = () => {
    onSubmit?.(values);
    close();
  };

  return (
    <Modal
      open={open}
      onClose={close}
      title={title}
      size="lg"
      footer={
        <>
          <Button variant="pearl" size="sm" onClick={close}>
            Cancel
          </Button>
          <Button size="sm" onClick={submit}>
            {submitLabel}
          </Button>
        </>
      }
    >
      <form
        className="grid grid-cols-1 gap-4 md:grid-cols-2"
        onSubmit={(event) => {
          event.preventDefault();
          submit();
        }}
      >
        {fields.map((field) => {
          const span = field.wide ? "md:col-span-2" : undefined;
          const value = values[field.id] ?? "";
          if (field.type === "textarea") {
            return (
              <div key={field.id} className={span}>
                <TextArea
                  label={field.label}
                  placeholder={field.placeholder}
                  value={value}
                  onChange={(event) => setValue(field.id, event.target.value)}
                />
              </div>
            );
          }
          if (field.type === "select") {
            return (
              <div key={field.id} className={span}>
                <Select
                  label={field.label}
                  placeholder={field.placeholder}
                  options={(field.options ?? []).map((option) => ({ value: option, label: option }))}
                  value={value}
                  onValueChange={(next) => setValue(field.id, next)}
                />
              </div>
            );
          }
          return (
            <div key={field.id} className={span}>
              <TextField
                label={field.label}
                type={field.type ?? "text"}
                placeholder={field.placeholder}
                value={value}
                onChange={(event) => setValue(field.id, event.target.value)}
              />
            </div>
          );
        })}
      </form>
    </Modal>
  );
}
