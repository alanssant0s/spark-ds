import type { ButtonHTMLAttributes } from "react";
import { cn } from "@ds";

export type OutlineButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className"> & {
  className?: string;
};

/** Botão pequeno de contorno (`btn btn-sm border border-default-300`): 13px/500, raio 4px, padding 5/12. */
export function OutlineButton({ className, type = "button", ...rest }: OutlineButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex cursor-pointer items-center justify-center rounded-ds-xs border border-ds-hairline bg-transparent px-3 py-[5px] font-ds-text text-xs leading-normal font-medium text-ds-ink transition-colors hover:border-ds-ink-muted-48 hover:bg-ds-canvas-parchment focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ds-primary-focus",
        className,
      )}
      {...rest}
    />
  );
}
