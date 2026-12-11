import type { ReactNode } from "react";
import { cn } from "@ds";
import { Icon } from "@/components/Icon";
import type { FlagCountry } from "@/data/pages/flags";

/** O Spark usa SVGs retangulares (4:3); o conjunto `flag` tem a mesma proporção. */
const FLAG_ASPECT_SUFFIX = "1x1";
const FLAG_FILE_DIR = "images/flags";
const FLAGS_PER_ROW = 2;
const SLOTS: readonly number[] = Array.from({ length: FLAGS_PER_ROW }, (_, slot) => slot);
const HEADERS = ["Flag", "Country Name", "Path"] as const;

const CELL_CLASS = "border border-ds-surface-pearl px-2.5 py-3";
const FLAG_CELL_CLASS = "ps-4.5";

type FlagRow = { id: string; cells: readonly FlagCountry[] };

function toRows(countries: readonly FlagCountry[]): FlagRow[] {
  const rows: FlagRow[] = [];
  for (let start = 0; start < countries.length; start += FLAGS_PER_ROW) {
    rows.push({ id: countries[start].code, cells: countries.slice(start, start + FLAGS_PER_ROW) });
  }
  return rows;
}

function Cell({ flag = false, children }: { flag?: boolean; children?: ReactNode }) {
  return <td className={cn(CELL_CLASS, flag && FLAG_CELL_CLASS)}>{children}</td>;
}

/** `flag` marca a primeira coluna da tabela, a única com recuo extra à esquerda. */
function CountryCells({ country, flag }: { country: FlagCountry | undefined; flag: boolean }) {
  if (!country) {
    return (
      <>
        <Cell flag={flag} />
        <Cell />
        <Cell />
      </>
    );
  }
  return (
    <>
      <Cell flag={flag}>
        <Icon name={`flag:${country.code}-${FLAG_ASPECT_SUFFIX}`} className="mx-auto size-4.5 rounded-ds-xs" />
      </Cell>
      <Cell>{country.name}</Cell>
      <Cell>
        <code className="font-mono text-ds-danger">{`${FLAG_FILE_DIR}/${country.code}.svg`}</code>
      </Cell>
    </>
  );
}

export type FlagTableProps = {
  countries: readonly FlagCountry[];
  empty: string;
};

/** Tabela bordada de bandeiras (dois países por linha), idêntica à `table-bordered` do Spark. */
export function FlagTable({ countries, empty }: FlagTableProps) {
  const rows = toRows(countries);
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse border border-ds-surface-pearl text-center align-middle">
        <thead>
          <tr className="text-xs font-bold">
            {SLOTS.flatMap((slot) =>
              HEADERS.map((header, column) => (
                <th key={`${slot}-${header}`} className={cn(CELL_CLASS, "text-start", slot === 0 && column === 0 && FLAG_CELL_CLASS)}>
                  {header}
                </th>
              )),
            )}
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td colSpan={HEADERS.length * FLAGS_PER_ROW} className={cn(CELL_CLASS, "text-ds-ink-muted-48")}>
                {empty}
              </td>
            </tr>
          ) : (
            rows.map((row) => (
              <tr key={row.id}>
                {SLOTS.map((slot) => (
                  <CountryCells key={slot} country={row.cells[slot]} flag={slot === 0} />
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
