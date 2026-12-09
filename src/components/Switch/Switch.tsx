import { useId, type ButtonHTMLAttributes, type ReactNode } from "react";
import { cn } from "../../lib/cn";
import { Text } from "../Text";

export type SwitchProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "onChange"> & {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  label?: ReactNode;
};

export function Switch({
  checked,
  onCheckedChange,
  label,
  className,
  id,
  disabled,
  ...props
}: SwitchProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;

  return (
    <div className={cn("inline-flex items-center gap-3", className)}>
      <button
        id={fieldId}
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => onCheckedChange(!checked)}
        className={cn(
          "relative h-7 w-12 rounded-ds-pill transition-colors focus-visible:outline-2 focus-visible:outline-ds-primary-focus focus-visible:outline-offset-2 disabled:opacity-50",
          checked ? "bg-ds-primary" : "bg-ds-hairline",
        )}
        {...props}
      >
        <span
          className={cn(
            "absolute top-0.5 left-0.5 size-6 rounded-full bg-ds-canvas transition-transform",
            checked && "translate-x-5",
          )}
        />
      </button>
      {label ? (
        <label htmlFor={fieldId}>
          <Text variant="body" as="span">
            {label}
          </Text>
        </label>
      ) : null}
    </div>
  );
}
