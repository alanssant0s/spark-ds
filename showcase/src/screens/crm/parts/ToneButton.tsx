import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@ds/lib/cn";
import type { Tone } from "@/data/crm/types";
import { TONE_OUTLINE, TONE_SOLID } from "./tone";

export type ToneButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className"> & {
  tone: Tone;
  /** `solid` = botão cheio; `outline` = contorno que preenche no hover. */
  variant?: "solid" | "outline";
  size?: "sm" | "md";
  children: ReactNode;
  className?: string;
};

const SIZE_CLASS = {
  sm: "h-8 px-3 text-xs",
  md: "h-9.25 px-4 text-sm",
} as const;

/** Botão de tom semântico (success, danger, secondary...) que o `Button` do DS não cobre. */
export function ToneButton({ tone, variant = "solid", size = "md", type = "button", className, children, ...props }: ToneButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-ds-xs font-ds-text font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ds-primary-focus",
        SIZE_CLASS[size],
        variant === "solid" ? cn("border border-transparent hover:opacity-90", TONE_SOLID[tone]) : cn("border bg-transparent", TONE_OUTLINE[tone]),
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
