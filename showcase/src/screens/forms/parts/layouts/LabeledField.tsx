import type { ReactNode } from "react";
import { cn } from "@ds/lib/cn";

export const PLAIN_LABEL_CLASS = "mb-2 block font-ds-text text-ds-body text-ds-ink";

/** Rótulo + controle + dica, no espaçamento dos formulários da página Layouts. */
export function LabeledField({
  id,
  label,
  required = false,
  hint,
  children,
  className,
}: {
  id: string;
  label: ReactNode;
  required?: boolean;
  hint?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className={PLAIN_LABEL_CLASS}>
        {label}
        {required ? <span className="text-ds-danger"> *</span> : null}
      </label>
      {children}
      {hint ? <small className="mt-1 block font-ds-text text-xs text-ds-ink-muted-48">{hint}</small> : null}
    </div>
  );
}

/** Linha do formulário horizontal: rótulo à esquerda e controle em `span` colunas. */
export function HorizontalRow({
  columns,
  label,
  htmlFor,
  labelClassName,
  children,
}: {
  columns: 4 | 6;
  label?: ReactNode;
  htmlFor?: string;
  labelClassName?: string;
  children: ReactNode;
}) {
  const wide = columns === 4 ? "md:col-span-3" : "md:col-span-5";
  return (
    <div className={cn("grid grid-cols-1 gap-2 md:gap-0", columns === 4 ? "md:grid-cols-4" : "md:grid-cols-6")}>
      <div>
        {label ? (
          <label htmlFor={htmlFor} className={cn("block font-ds-text text-ds-body font-semibold text-ds-ink", labelClassName)}>
            {label}
          </label>
        ) : null}
      </div>
      <div className={wide}>{children}</div>
    </div>
  );
}

/** Rótulo de checkbox da página Layouts: peso 500 e cinza do tema (`font-medium text-default-600`). */
export const MUTED_CHOICE_LABEL_CLASS = "font-medium! text-ds-body-muted!";
