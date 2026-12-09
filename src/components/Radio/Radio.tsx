import {
  Children,
  cloneElement,
  isValidElement,
  useId,
  type ChangeEvent,
  type InputHTMLAttributes,
  type ReactElement,
  type ReactNode,
} from "react";
import { cn } from "../../lib/cn";
import { Text } from "../Text";

export type RadioProps = Omit<InputHTMLAttributes<HTMLInputElement>, "type"> & {
  label?: ReactNode;
  error?: string;
};

export function Radio({
  label,
  error,
  className,
  id,
  disabled,
  ...props
}: RadioProps) {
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
            type="radio"
            disabled={disabled}
            className="peer absolute inset-0 z-10 size-full cursor-pointer opacity-0 disabled:cursor-not-allowed"
            {...props}
          />
          <span
            aria-hidden
            className={cn(
              "pointer-events-none flex size-[18px] items-center justify-center rounded-full border border-black/16 bg-ds-canvas transition-colors",
              "peer-checked:border-ds-primary",
              "peer-focus-visible:outline-2 peer-focus-visible:outline-ds-primary-focus peer-focus-visible:outline-offset-2",
            )}
          />
          <span
            aria-hidden
            className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-0 transition-opacity peer-checked:opacity-100"
          >
            <span className="size-2 rounded-full bg-ds-primary" />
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

export type RadioGroupProps = {
  name: string;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  children: ReactNode;
  label?: string;
  className?: string;
  direction?: "vertical" | "horizontal";
};

export function RadioGroup({
  name,
  value,
  defaultValue,
  onValueChange,
  children,
  label,
  className,
  direction = "vertical",
}: RadioGroupProps) {
  return (
    <fieldset className={cn("min-w-0 border-0 p-0", className)}>
      {label ? (
        <Text variant="caption-strong" as="legend" className="mb-2 block">
          {label}
        </Text>
      ) : null}
      <div
        className={cn(
          "flex gap-3",
          direction === "vertical" ? "flex-col" : "flex-row flex-wrap",
        )}
        role="radiogroup"
        aria-label={label}
      >
        {Children.map(children, (child) => {
          if (!isValidElement(child)) return child;
          const radio = child as ReactElement<RadioProps>;
          return cloneElement(radio, {
            name,
            ...(value !== undefined ? { checked: radio.props.value === value } : {}),
            ...(defaultValue !== undefined && value === undefined
              ? { defaultChecked: radio.props.value === defaultValue }
              : {}),
            onChange: (event: ChangeEvent<HTMLInputElement>) => {
              radio.props.onChange?.(event);
              if (event.target.checked) onValueChange?.(event.target.value);
            },
          });
        })}
      </div>
    </fieldset>
  );
}
