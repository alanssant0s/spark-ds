import type { ButtonHTMLAttributes } from "react";
import { cn } from "@ds";
import { Icon } from "@/components/Icon";

export type OutlineActionTone = "primary" | "secondary" | "danger";

/** Contorno + texto na cor do tom; no hover preenche e inverte o texto (`btn border-x text-x hover:bg-x`). */
const TONE_CLASS: Record<OutlineActionTone, string> = {
  primary: "border-ds-primary text-ds-primary hover:bg-ds-primary hover:text-ds-on-primary",
  secondary: "border-ds-secondary text-ds-secondary hover:bg-ds-secondary hover:text-ds-on-primary",
  danger: "border-ds-danger text-ds-danger hover:bg-ds-danger hover:text-ds-on-primary",
};

export type OutlineActionButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className"> & {
  tone: OutlineActionTone;
  /** Ícone Iconify depois do texto. */
  trailingIcon?: string;
};

/** Botão de contorno largo, 37px de altura, raio 4px (ações dos cartões de integração). */
export function OutlineActionButton({ tone, trailingIcon, children, type = "button", ...rest }: OutlineActionButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex h-9.25 w-full cursor-pointer items-center justify-center gap-1.5 rounded-ds-xs border bg-transparent px-4 font-ds-text text-ds-caption font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ds-primary-focus",
        TONE_CLASS[tone],
      )}
      {...rest}
    >
      {children}
      {trailingIcon ? <Icon name={trailingIcon} className="size-4" /> : null}
    </button>
  );
}
