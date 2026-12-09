import { useId, type InputHTMLAttributes } from "react";
import { fieldControlClass } from "../../lib/fieldStyles";
import { FormField } from "../FormField";

export type TextFieldProps = Omit<InputHTMLAttributes<HTMLInputElement>, "size"> & {
  label?: string;
  hint?: string;
  error?: string;
};

export function TextField({
  label,
  hint,
  error,
  className,
  id,
  required,
  ...props
}: TextFieldProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;

  return (
    <FormField label={label} htmlFor={fieldId} hint={hint} error={error} required={required}>
      <input
        id={fieldId}
        required={required}
        aria-invalid={Boolean(error)}
        className={fieldControlClass({ error: Boolean(error), className })}
        {...props}
      />
    </FormField>
  );
}
