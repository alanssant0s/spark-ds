import { cn } from "@ds/lib/cn";
import type { CountryCode } from "@/data/crm/types";

export type FlagIconProps = {
  code: CountryCode;
  /** Texto alternativo (sigla ou nome do país). */
  label: string;
  className?: string;
};

/** Bandeira SVG do tema (`public/images/flags/<iso>.svg`), 16px com cantos arredondados. */
export function FlagIcon({ code, label, className }: FlagIconProps) {
  return (
    <img
      src={`${import.meta.env.BASE_URL}images/flags/${code.toLowerCase()}.svg`}
      alt={label}
      className={cn("size-4 shrink-0 rounded-ds-xs", className)}
    />
  );
}
