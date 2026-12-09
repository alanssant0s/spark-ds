import { useId, type TextareaHTMLAttributes } from "react";
import { fieldAreaClass } from "../../lib/fieldStyles";
import { FormField } from "../FormField";

export type TextAreaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label?: string;
  hint?: string;
  error?: string;
};

export function TextArea({
  label,
  hint,
  error,
  className,
  id,
  required,
  rows = 4,
  ...props
}: TextAreaProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;

  return (
    <FormField label={label} htmlFor={fieldId} hint={hint} error={error} required={required}>
      <textarea
        id={fieldId}
        required={required}
        rows={rows}
        aria-invalid={Boolean(error)}
        className={fieldAreaClass({ error: Boolean(error), className })}
        {...props}
      />
    </FormField>
  );
}
