import { useId, type InputHTMLAttributes, type ReactNode } from "react";
import { cn } from "../../lib/cn";
import { fieldControlClass, type FieldControlSize } from "../../lib/fieldStyles";
import { FormField } from "../FormField";

export type TextFieldProps = Omit<InputHTMLAttributes<HTMLInputElement>, "size"> & {
  label?: string;
  hint?: string;
  error?: string;
  /** `sm` = toolbar (h-9); `md` = formulário. */
  size?: FieldControlSize;
  /**
   * Conteúdo à esquerda do valor (ícone estático).
   * Ajusta o padding do input automaticamente.
   */
  leading?: ReactNode;
  /**
   * Ação/ícone à direita (ex.: mostrar senha).
   * Posicionado dentro do controle, alinhado ao eixo vertical.
   */
  trailing?: ReactNode;
  /** Classes no wrapper (`FormField`) — use para largura/flex em toolbars. */
  className?: string;
  /** Classes extras no `<input>`. */
  controlClassName?: string;
};

export function TextField({
  label,
  hint,
  error,
  size = "md",
  leading,
  trailing,
  className,
  controlClassName,
  id,
  required,
  ...props
}: TextFieldProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const leadPad = size === "sm" ? "pl-8" : "pl-10";
  const trailPad = size === "sm" ? "pr-10" : "pr-12";

  const control = (
    <div className="relative w-full">
      {leading ? (
        <span
          className={cn(
            "pointer-events-none absolute inset-y-0 z-[1] flex items-center text-ds-ink-muted-48",
            size === "sm" ? "left-2.5" : "left-3.5",
          )}
        >
          {leading}
        </span>
      ) : null}
      <input
        id={fieldId}
        required={required}
        aria-invalid={Boolean(error)}
        className={fieldControlClass({
          error: Boolean(error),
          size,
          className: cn(
            leading ? leadPad : undefined,
            trailing ? trailPad : undefined,
            controlClassName,
          ),
        })}
        {...props}
      />
      {trailing ? (
        <span
          className={cn(
            "absolute inset-y-0 z-[1] flex items-center",
            size === "sm" ? "right-1.5" : "right-2",
          )}
        >
          {trailing}
        </span>
      ) : null}
    </div>
  );

  return (
    <FormField
      label={label}
      htmlFor={fieldId}
      hint={hint}
      error={error}
      required={required}
      size={size}
      className={cn(!className && "w-full", className)}
    >
      {control}
    </FormField>
  );
}
