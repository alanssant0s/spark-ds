import type { ReactNode } from "react";
import { cn } from "../../lib/cn";
import { Text } from "../Text";

export type FormFieldProps = {
  label?: string;
  htmlFor?: string;
  hint?: string;
  error?: string;
  required?: boolean;
  className?: string;
  children: ReactNode;
};

export function FormField({
  label,
  htmlFor,
  hint,
  error,
  required,
  className,
  children,
}: FormFieldProps) {
  return (
    <div className={cn("flex w-full flex-col gap-2", className)}>
      {label ? (
        <label
          htmlFor={htmlFor}
          className="font-ds-text text-ds-caption font-semibold tracking-[-0.224px] text-ds-ink"
        >
          {label}
          {required ? (
            <span className="text-ds-primary" aria-hidden>
              {" "}
              *
            </span>
          ) : null}
        </label>
      ) : null}
      {children}
      {error ? (
        <Text variant="caption" tone="primary" as="p" role="alert">
          {error}
        </Text>
      ) : hint ? (
        <Text variant="caption" tone="muted-48" as="p">
          {hint}
        </Text>
      ) : null}
    </div>
  );
}
