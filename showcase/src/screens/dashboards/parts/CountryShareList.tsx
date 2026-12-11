import { Flag } from "./Flag";
import { ToneProgress } from "./ToneProgress";
import type { CountrySessions } from "@/data/dashboards/analytics";

export type CountryShareListProps = {
  countries: CountrySessions[];
};

/** Lista de países com bandeira, total e barra de participação. */
export function CountryShareList({ countries }: CountryShareListProps) {
  return (
    <ul className="m-0 list-none p-0">
      {countries.map((country) => (
        <li key={country.id}>
          <div className="flex items-center justify-between">
            <p className="mb-1.25 flex items-center font-ds-text">
              <Flag code={country.flag} label={country.country} className="me-1.25 size-5" />
              <span className="align-middle">{country.country}</span>
            </p>
            <h5 className="font-semibold">{country.sessions}</h5>
          </div>
          <div className="mb-5 flex items-center gap-2.5">
            <ToneProgress value={country.share} tone={country.tone} label={`${country.country} share`} heightClass="h-1.25" className="flex-1" />
            <p className="font-ds-text text-sm text-ds-ink-muted-48">{country.share}%</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
