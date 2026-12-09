import { useId, type InputHTMLAttributes, type ReactNode } from "react";
import { cn } from "../../lib/cn";
import { Text } from "../Text";

export type CheckboxProps = Omit<InputHTMLAttributes<HTMLInputElement>, "type"> & {
  label?: ReactNode;
  error?: string;
};

export function Checkbox({
  label,
  error,
  className,
  id,
  disabled,
  ...props
}: CheckboxProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;

  return (
    <div className={cn("flex flex-col gap-1", className)}>
      <label
        htmlFor={fieldId}
        className={cn(
          "inline-flex items-start gap-3",
          disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer",
        )}
      >
        <span className="relative mt-0.5 inline-flex size-[18px] shrink-0">
          <input
            id={fieldId}
            type="checkbox"
            disabled={disabled}
            className="peer absolute inset-0 z-10 size-full cursor-pointer opacity-0 disabled:cursor-not-allowed"
            {...props}
          />
          <span
            aria-hidden
            className={cn(
              "pointer-events-none flex size-[18px] items-center justify-center rounded-[5px] border border-black/16 bg-ds-canvas transition-colors",
              "peer-checked:border-ds-primary peer-checked:bg-ds-primary",
              "peer-focus-visible:outline-2 peer-focus-visible:outline-ds-primary-focus peer-focus-visible:outline-offset-2",
            )}
          />
          <span
            aria-hidden
            className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-0 transition-opacity peer-checked:opacity-100"
          >
            <svg viewBox="0 0 16 16" fill="none" className="size-3">
              <path
                d="M3.5 8.5 6.5 11.5 12.5 4.5"
                stroke="white"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </span>
        {label ? (
          <Text variant="body" as="span">
            {label}
          </Text>
        ) : null}
      </label>
      {error ? (
        <Text variant="caption" tone="primary" as="p" role="alert">
          {error}
        </Text>
      ) : null}
    </div>
  );
}
