import type {
  InputHTMLAttributes,
  ReactNode,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
} from "react";
import { cn } from "@ds/lib/cn";
import { Icon } from "@/components/Icon";

/**
 * `scale`: rótulo cobre o campo e encolhe ao focar/preencher (cartão "Floating Labels").
 * `top`: rótulo pequeno fixo no topo, descendo para o centro quando vazio (página Layouts).
 */
export type FloatingVariant = "scale" | "top";

const CONTROL_BASE =
  "peer block w-full rounded-ds-xs border border-solid border-ds-hairline bg-transparent font-ds-text text-ds-ink outline-none transition-colors focus:border-ds-ink-muted-48";

const CONTROL_VARIANT: Record<FloatingVariant, string> = {
  scale:
    "p-4 text-ds-body placeholder:text-transparent focus:pb-2 focus:pt-6 not-placeholder-shown:pb-2 not-placeholder-shown:pt-6",
  top: "bg-ds-canvas px-3 pb-2 pt-5 text-base placeholder:text-transparent",
};

const LABEL_VARIANT: Record<FloatingVariant, string> = {
  scale:
    "pointer-events-none absolute start-0 top-0 h-full origin-top-left truncate border border-transparent p-4 text-ds-body font-semibold text-ds-ink transition duration-100 ease-in-out peer-focus:-translate-y-1.5 peer-focus:translate-x-0.5 peer-focus:scale-90 peer-focus:text-ds-ink-muted-80 peer-not-placeholder-shown:-translate-y-1.5 peer-not-placeholder-shown:translate-x-0.5 peer-not-placeholder-shown:scale-90 peer-not-placeholder-shown:text-ds-ink-muted-80",
  top: "pointer-events-none absolute left-3 top-2 text-xs text-ds-ink-muted-80 transition-all peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-ds-body peer-placeholder-shown:text-ds-ink-muted-48 peer-focus:top-1.5 peer-focus:text-xs",
};

type Shared = { id: string; label: ReactNode; variant?: FloatingVariant; className?: string };

function FloatingShell({
  label,
  id,
  variant = "scale",
  className,
  children,
}: Shared & { children: ReactNode }) {
  return (
    <div className={cn("relative", className)}>
      {children}
      <label htmlFor={id} className={LABEL_VARIANT[variant]}>
        {label}
      </label>
    </div>
  );
}

export function FloatingInput({
  label,
  variant = "scale",
  className,
  id,
  ...props
}: Shared & Omit<InputHTMLAttributes<HTMLInputElement>, "id" | "className">) {
  return (
    <FloatingShell id={id} label={label} variant={variant} className={className}>
      <input id={id} placeholder=" " className={cn(CONTROL_BASE, CONTROL_VARIANT[variant])} {...props} />
    </FloatingShell>
  );
}

export function FloatingTextarea({
  label,
  variant = "scale",
  className,
  id,
  ...props
}: Shared & Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "id" | "className">) {
  return (
    <FloatingShell id={id} label={label} variant={variant} className={className}>
      <textarea id={id} placeholder=" " className={cn(CONTROL_BASE, CONTROL_VARIANT[variant])} {...props} />
    </FloatingShell>
  );
}

/** Select nativo com rótulo flutuante (o rótulo fica sempre no topo, pois select nunca "está vazio"). */
export function FloatingSelect({
  label,
  variant = "scale",
  className,
  id,
  children,
  ...props
}: Shared & Omit<SelectHTMLAttributes<HTMLSelectElement>, "id" | "className">) {
  return (
    <div className={cn("relative", className)}>
      <select
        id={id}
        className={cn(
          CONTROL_BASE,
          "appearance-none",
          variant === "scale" ? "p-4 pb-2 pt-6 text-ds-body" : "bg-ds-canvas px-3 pb-2 pt-5 text-base",
        )}
        {...props}
      >
        {children}
      </select>
      <label
        htmlFor={id}
        className={cn(
          "pointer-events-none absolute",
          variant === "scale"
            ? "start-4 top-2 text-ds-body font-semibold text-ds-ink-muted-48"
            : "left-3 top-2 text-xs text-ds-ink-muted-80",
        )}
      >
        {label}
      </label>
      <Icon
        name="tabler:chevron-down"
        className="pointer-events-none absolute end-3 top-1/2 size-4 -translate-y-1/2 text-ds-ink-muted-48"
      />
    </div>
  );
}
