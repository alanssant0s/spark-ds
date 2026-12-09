import type { ReactNode } from "react";
import { cn } from "../../lib/cn";
import { Text } from "../Text";

export type FormFieldSize = "sm" | "md";

export type FormFieldProps = {
  label?: string;
  htmlFor?: string;
  hint?: string;
  error?: string;
  required?: boolean;
  /** `sm` = toolbar denso (label menor, gap menor). */
  size?: FormFieldSize;
  className?: string;
  children: ReactNode;
};

export function FormField({
  label,
  htmlFor,
  hint,
  error,
  required,
  size = "md",
  className,
  children,
}: FormFieldProps) {
  return (
    <div
      className={cn(
        "flex min-w-0 flex-col",
        size === "sm" ? "gap-1" : "gap-1.5",
        className,
      )}
    >
      {label ? (
        <label
          htmlFor={htmlFor}
          className={cn(
            "font-ds-text font-semibold text-ds-ink",
            size === "sm"
              ? "text-[12px] leading-none tracking-[-0.08px] text-ds-ink-muted-80"
              : "text-ds-caption tracking-[-0.224px]",
          )}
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
