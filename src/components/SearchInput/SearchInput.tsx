import type { InputHTMLAttributes, ReactNode } from "react";
import { cn } from "../../lib/cn";
import { SearchGlyph } from "../../lib/icons";
import { fieldControlClass, type FieldControlSize } from "../../lib/fieldStyles";

export type SearchInputProps = Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "size"> & {
  trailing?: ReactNode;
  /** `sm` alinha com Select/TextField em toolbars; `md` mantém a cápsula de busca global. */
  size?: FieldControlSize | "lg";
};

export function SearchInput({
  className,
  trailing,
  size = "lg",
  ...props
}: SearchInputProps) {
  const compact = size === "sm" || size === "md";
  const iconLeft = size === "sm" ? "left-2.5" : "left-4";
  const inputPad = size === "sm" ? "pl-8 pr-3" : size === "md" ? "pl-9 pr-3.5" : "pl-10 pr-5";

  return (
    <div className={cn("relative w-full", className)}>
      <span
        className={cn(
          "pointer-events-none absolute inset-y-0 flex items-center text-ds-ink-muted-48",
          iconLeft,
        )}
      >
        <SearchGlyph className={size === "sm" ? "size-3.5" : "size-3.5"} />
      </span>
      <input
        type="search"
        className={cn(
          compact
            ? fieldControlClass({ size: size === "sm" ? "sm" : "md", className: inputPad })
            : cn(
                "h-11 w-full rounded-ds-pill border border-black/8 bg-ds-canvas py-3 font-ds-text text-ds-body font-normal leading-[1.47] tracking-[-0.374px] text-ds-ink placeholder:text-ds-ink-muted-48 focus-visible:outline-2 focus-visible:outline-ds-primary-focus focus-visible:outline-offset-2",
                inputPad,
              ),
          trailing ? "pr-12" : undefined,
        )}
        {...props}
      />
      {trailing ? (
        <span className="absolute inset-y-0 right-2.5 flex items-center">{trailing}</span>
      ) : null}
    </div>
  );
}
