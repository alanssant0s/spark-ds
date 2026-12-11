import { useMemo, useState } from "react";
import type { IconifyJSON } from "@iconify/react";
import { Card, SearchInput } from "@ds";
import { FLAG_COUNTRIES } from "@/data/pages/flags";
import { FlagTable } from "./parts/FlagTable";
import { useIconCollection } from "./parts/useIconCollection";

const EMPTY_MESSAGE = "No country name found. Please try again with a different search.";

const loadFlags = () =>
  import("@iconify-json/flag/icons.json").then((module) => ({ default: module.default as IconifyJSON }));

export default function FlagsScreen() {
  const [query, setQuery] = useState("");
  // Conjunto grande (vários MB): carregado só aqui, nunca no bundle global.
  const ready = useIconCollection("flag", loadFlags) !== null;

  const countries = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return needle ? FLAG_COUNTRIES.filter((country) => country.name.toLowerCase().includes(needle)) : FLAG_COUNTRIES;
  }, [query]);

  return (
    <Card
      title="Flags Listing (SVG)"
      description="We offer a set of scalable SVG flags, perfect for language selectors and international content."
      actions={
        <div className="w-52">
          <SearchInput
            size="md"
            placeholder="Search country..."
            aria-label="Search country"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>
      }
    >
      {ready ? (
        <FlagTable countries={countries} empty={EMPTY_MESSAGE} />
      ) : (
        <div className="h-40 animate-pulse bg-ds-surface-pearl" aria-busy />
      )}
    </Card>
  );
}
