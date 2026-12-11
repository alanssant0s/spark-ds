import type { ReactNode } from "react";
import { Icon } from "@/components/Icon";

/** Padding esquerdo do controle quando há ícone à esquerda (40px, como o `input-icon-group` do Paces). */
export const ICON_CONTROL_PADDING = "pl-10";

export type FormRowProps = {
  /** `id` do controle (liga o `<label>` ao campo). */
  id: string;
  label: string;
  /** Mostra o complemento "(Optional)" em tom suave, num nó de texto separado. */
  optional?: boolean;
  /** Mostra o asterisco obrigatório na cor de perigo. */
  required?: boolean;
  /** Ícone Iconify exibido dentro do controle; o controle deve usar `ICON_CONTROL_PADDING`. */
  icon?: string;
  children: ReactNode;
};

/** Rótulo + controle no padrão `form-label` do Paces (600, asterisco rosa, "(Optional)" suave). */
export function FormRow({ id, label, optional = false, required = false, icon, children }: FormRowProps) {
  return (
    <div className="flex min-w-0 flex-col gap-2">
      <label htmlFor={id} className="font-ds-text text-sm leading-normal font-semibold text-ds-ink">
        {label}
        {optional ? <span className="font-semibold text-ds-ink-muted-48"> (Optional)</span> : null}
        {required ? <span className="text-ds-danger"> *</span> : null}
      </label>
      <div className="relative">
        {icon ? (
          <span aria-hidden className="pointer-events-none absolute inset-y-0 left-3 z-[1] flex items-center text-ds-ink-muted-48">
            <Icon name={icon} className="size-4.5" />
          </span>
        ) : null}
        {children}
      </div>
    </div>
  );
}
