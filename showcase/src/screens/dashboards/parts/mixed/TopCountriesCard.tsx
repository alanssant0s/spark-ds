import { Badge, Card } from "@ds";
import { Icon } from "@/components/Icon";
import { TOP_COUNTRIES } from "@/data/dashboards/widgetsMixed";
import { Flag } from "../Flag";
import { CardHeaderTools } from "./CardHeaderTools";

/** "Top Countries": visitas por país com população e variação. */
export function TopCountriesCard() {
  return (
    <Card className="h-full" title="Top Countries" actions={<CardHeaderTools />}>
      <ul className="m-0 list-none space-y-5 p-0">
        {TOP_COUNTRIES.map((country) => (
          <li key={country.id} className="flex items-center gap-2.5">
            <Flag code={country.flag} label={country.name} className="size-5" />
            <h5 className="font-ds-text text-ds-caption text-ds-ink">
              {country.name}
              <small className="block text-ds-fine-print text-ds-ink-muted-48">Pop: {country.population}</small>
            </h5>
            <div className="ms-auto flex items-center gap-5 text-end">
              <p className="font-ds-text text-ds-caption font-medium text-ds-ink">{country.visits}</p>
              <Badge tone={country.tone}>{country.change}</Badge>
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-6 flex items-center justify-center gap-1 font-ds-text text-ds-caption font-semibold text-ds-ink">
        View all Countries <Icon name="tabler:world" />
      </p>
    </Card>
  );
}
