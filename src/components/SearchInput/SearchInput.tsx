import type { InputHTMLAttributes, ReactNode } from "react";
import { cn } from "../../lib/cn";
import { SearchGlyph } from "../../lib/icons";

export type SearchInputProps = Omit<InputHTMLAttributes<HTMLInputElement>, "type"> & {
  trailing?: ReactNode;
};

export function SearchInput({ className, trailing, ...props }: SearchInputProps) {
  return (
    <div className={cn("relative w-full", className)}>
      <span className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-ds-ink-muted-48">
        <SearchGlyph className="size-3.5" />
      </span>
      <input
        type="search"
        className={cn(
          "h-11 w-full rounded-ds-pill border border-black/8 bg-ds-canvas py-3 pr-5 pl-10 font-ds-text text-ds-body font-normal leading-[1.47] tracking-[-0.374px] text-ds-ink placeholder:text-ds-ink-muted-48 focus-visible:outline-2 focus-visible:outline-ds-primary-focus focus-visible:outline-offset-2",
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
