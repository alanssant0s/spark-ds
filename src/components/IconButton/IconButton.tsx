import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "../../lib/cn";

export type IconButtonSize = "sm" | "md" | "lg";

export type IconButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  /** Visual label for accessibility — required unless aria-label is set. */
  label: string;
  size?: IconButtonSize;
  /** Contorno de 1px (botões `btn-icon` de cabeçalho de cartão no Paces). */
  bordered?: boolean;
  children: ReactNode;
};

const sizeClass: Record<IconButtonSize, string> = {
  sm: "size-7.5 rounded-ds-xs text-base",
  md: "size-9 rounded-ds-md text-[17px]",
  lg: "size-11 rounded-ds-full text-[18px]",
};

/**
 * Compact glyph control for toolbars and table row actions.
 * Prefer labeled Button for import/export-class verbs in page chrome.
 */
export function IconButton({
  label,
  size = "sm",
  bordered = false,
  className,
  type = "button",
  children,
  ...props
}: IconButtonProps) {
  return (
    <button
      type={type}
      aria-label={props["aria-label"] ?? label}
      title={props.title ?? label}
      className={cn(
        // Hosts sem preflight Tailwind: botão nativo traz padding/borda e o ícone estoura o size-*.
        "inline-flex shrink-0 cursor-pointer appearance-none items-center justify-center bg-transparent p-0 leading-none text-ds-ink-muted-80 transition-colors hover:bg-ds-surface-pearl hover:text-ds-ink focus-visible:outline-2 focus-visible:outline-ds-primary-focus focus-visible:outline-offset-2 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-40 active:scale-95",
        bordered ? "border border-solid border-ds-hairline" : "border-0",
        sizeClass[size],
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
