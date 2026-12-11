import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@ds/lib/cn";

export type ToolbarButtonTone = "primary" | "secondary" | "secondary-soft" | "danger";

const toneClass: Record<ToolbarButtonTone, string> = {
  primary: "bg-ds-primary text-ds-on-primary hover:bg-ds-primary-focus",
  secondary: "bg-ds-secondary text-ds-on-primary hover:bg-ds-secondary/85",
  "secondary-soft": "bg-ds-secondary/80 text-ds-on-primary hover:bg-ds-secondary/90",
  danger: "bg-ds-danger text-ds-on-primary hover:bg-ds-danger/85",
};

export interface ToolbarButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className"> {
  tone?: ToolbarButtonTone;
  children: ReactNode;
}

/** Botão compacto das barras de ferramentas do DataTables (`btn btn-sm`). */
export function ToolbarButton({ tone = "primary", type = "button", children, ...props }: ToolbarButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex h-7.5 cursor-pointer items-center justify-center gap-1.5 rounded-ds-xs border-0 px-3 font-ds-text text-ds-fine-print font-semibold whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ds-primary-focus",
        toneClass[tone],
      )}
      {...props}
    >
      {children}
    </button>
  );
}
