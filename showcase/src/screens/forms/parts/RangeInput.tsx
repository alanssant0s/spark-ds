import { cn } from "@ds/lib/cn";
import type { InputHTMLAttributes } from "react";

/**
 * `<input type="range">` nativo com a trilha e o polegar do tema
 * (trilha cinza fina, polegar redondo na cor primária).
 */
export function RangeInput({ className, ...props }: Omit<InputHTMLAttributes<HTMLInputElement>, "type">) {
  return (
    <input
      type="range"
      className={cn(
        "h-4 w-full cursor-pointer appearance-none bg-transparent accent-ds-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ds-primary-focus",
        "[&::-webkit-slider-runnable-track]:h-2 [&::-webkit-slider-runnable-track]:rounded-full [&::-webkit-slider-runnable-track]:bg-ds-surface-pearl",
        "[&::-webkit-slider-thumb]:-mt-1 [&::-webkit-slider-thumb]:size-4 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-ds-primary",
        "[&::-moz-range-track]:h-2 [&::-moz-range-track]:rounded-full [&::-moz-range-track]:bg-ds-surface-pearl",
        "[&::-moz-range-thumb]:size-4 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-ds-primary",
        className,
      )}
      {...props}
    />
  );
}
