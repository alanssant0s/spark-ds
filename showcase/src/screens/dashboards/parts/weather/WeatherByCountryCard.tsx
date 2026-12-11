import { Card } from "@ds";
import { Icon } from "@/components/Icon";
import { COUNTRY_WEATHER, COUNTRY_WEATHER_MENU } from "@/data/dashboards/weather";
import { CardMenu } from "../CardMenu";
import { Flag } from "../Flag";
import { TEXT_TONE } from "../tones";

/** Altura fixa da lista, com rolagem (a lista tem 10 países). */
const LIST_HEIGHT_CLASS = "max-h-106";

/** "Weather by Country": temperatura, umidade/vento e condição por país. */
export function WeatherByCountryCard() {
  return (
    <Card title="Weather by Country" className="h-full" actions={<CardMenu items={COUNTRY_WEATHER_MENU} />}>
      <ul className={`m-0 list-none divide-y divide-transparent overflow-y-auto p-0 ${LIST_HEIGHT_CLASS}`}>
        {COUNTRY_WEATHER.map((country) => (
          <li key={country.id} className="grid grid-cols-3 items-center gap-2 py-2.5">
            <div className="flex items-center gap-2">
              <Flag code={country.flag} label={country.name} className="size-6" />
              <span className="font-ds-text font-semibold text-ds-ink">{country.name}</span>
            </div>
            <div className="text-end font-ds-text text-ds-ink-muted-48">
              <div className="text-ds-caption font-semibold">
                {country.temperature} <span className="text-ds-fine-print">(Feels {country.feelsLike})</span>
              </div>
              <div className="text-ds-fine-print font-semibold">
                <Icon name="tabler:droplet" className="inline" /> {country.humidity} | <Icon name="tabler:wind" className="inline" />{" "}
                {country.wind}
              </div>
            </div>
            <div className={`flex items-center justify-end gap-1 font-ds-text text-ds-caption font-semibold ${TEXT_TONE[country.tone]}`}>
              <Icon name={country.conditionIcon} />
              {country.condition}
            </div>
          </li>
        ))}
      </ul>
    </Card>
  );
}
