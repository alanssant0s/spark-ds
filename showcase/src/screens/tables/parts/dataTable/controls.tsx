import { useId } from "react";
import { cn } from "@ds/lib/cn";
import { Icon } from "@/components/Icon";
import { ALL_ROWS } from "./types";

/** Controle de formulário compacto (30px), compartilhado por select e busca. */
export const compactControlClass =
  "h-7.5 rounded-ds-xs border border-ds-hairline bg-ds-canvas px-3 font-ds-text text-ds-caption font-normal text-ds-ink-muted-80 outline-none transition-colors focus:border-ds-primary focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ds-primary-focus";

export interface LengthSelectProps {
  value: number;
  options: readonly number[];
  /** Substantivo do rótulo: "entries", "Companies"... */
  entityLabel: string;
  onChange: (value: number) => void;
}

/** "[10 ⌄] entries per page". */
export function LengthSelect({ value, options, entityLabel, onChange }: LengthSelectProps) {
  const id = useId();
  return (
    <div className="flex items-center gap-1.5 font-ds-text text-ds-body text-ds-body">
      <span className="relative inline-flex">
        <select
          id={id}
          value={value}
          onChange={(event) => onChange(Number(event.target.value))}
          className={cn(compactControlClass, "w-18 cursor-pointer appearance-none pr-7")}
        >
          {options.map((option) => (
            <option key={option} value={option}>
              {option === ALL_ROWS ? "All" : option}
            </option>
          ))}
        </select>
        <Icon
          name="tabler:chevron-down"
          className="pointer-events-none absolute top-1/2 right-2.5 size-3.5 -translate-y-1/2 text-ds-ink-muted-80"
        />
      </span>
      <label htmlFor={id} className="whitespace-nowrap">
        {`${entityLabel} per page`}
      </label>
    </div>
  );
}

export interface SearchBoxProps {
  value: string;
  onChange: (value: string) => void;
}

/** "Search: [        ]". */
export function SearchBox({ value, onChange }: SearchBoxProps) {
  const id = useId();
  return (
    <div className="flex items-center gap-2 font-ds-text text-ds-body text-ds-body">
      <label htmlFor={id}>Search:</label>
      <input
        id={id}
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className={cn(compactControlClass, "w-43")}
      />
    </div>
  );
}

export interface TableInfoProps {
  start: number;
  end: number;
  total: number;
  filteredTotal: number;
  entityLabel: string;
  selectionSummary?: string;
  /** Destaca os números em negrito (variante "Companies" do original). */
  emphasize?: boolean;
}

/** "Showing 1 to 10 of 44 entries (filtered from 57 total entries)". */
export function TableInfo({
  start,
  end,
  total,
  filteredTotal,
  entityLabel,
  selectionSummary,
  emphasize = false,
}: TableInfoProps) {
  const from = filteredTotal === 0 ? 0 : start + 1;
  const numberClass = emphasize ? "font-semibold" : undefined;
  return (
    <p role="status" className="font-ds-text text-ds-body text-ds-body">
      Showing <span className={numberClass}>{from}</span> to <span className={numberClass}>{end}</span> of{" "}
      <span className={numberClass}>{filteredTotal}</span> {entityLabel}
      {filteredTotal !== total ? ` (filtered from ${total} total ${entityLabel})` : ""}
      {selectionSummary ? <span className="ml-2">{selectionSummary}</span> : null}
    </p>
  );
}
