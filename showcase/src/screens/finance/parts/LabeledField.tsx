import type { ReactNode } from "react";

export type LabeledFieldProps = {
  label: string;
  /** `id` do controle, para o `htmlFor`. */
  htmlFor?: string;
  children: ReactNode;
  className?: string;
};

/** Rótulo `form-label` do Paces (14px/600, 8px de respiro) sobre um controle sem rótulo próprio. */
export function LabeledField({ label, htmlFor, children, className }: LabeledFieldProps) {
  return (
    <div className={className}>
      <label htmlFor={htmlFor} className="mb-2 block font-ds-text text-ds-caption leading-normal font-semibold">
        {label}
      </label>
      {children}
    </div>
  );
}
