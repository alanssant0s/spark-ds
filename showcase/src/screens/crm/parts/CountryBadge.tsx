import type { CountryRef } from "@/data/crm/types";
import { countryFlag } from "./format";

/** Bandeira (emoji) + sigla do país, em pílula cinza clara. */
export function CountryBadge({ country }: { country: CountryRef }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-ds-sm bg-ds-canvas-parchment px-2 py-1 font-ds-text text-ds-caption font-medium text-ds-ink">
      <span aria-hidden>{countryFlag(country.code)}</span>
      {country.label}
    </span>
  );
}
