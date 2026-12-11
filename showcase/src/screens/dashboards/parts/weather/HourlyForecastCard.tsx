import { useState } from "react";
import { Card } from "@ds";
import { Icon } from "@/components/Icon";
import { CURRENT_CONDITIONS, FORECAST_RANGES, HOURLY_FORECAST } from "@/data/dashboards/weather";

type ForecastRange = (typeof FORECAST_RANGES)[number];

/** Cartão com a condição atual (sobre degradê no lugar da foto) e a previsão por hora. */
export function HourlyForecastCard() {
  const [range, setRange] = useState<ForecastRange>(FORECAST_RANGES[0]);

  return (
    <Card flush className="overflow-hidden">
      <div className="relative h-50 bg-linear-to-br from-ds-success/80 via-ds-ink/90 to-ds-ink text-white">
        <div className="absolute mt-5 rounded-e-lg bg-ds-ink px-5 py-2.5 text-center font-ds-text text-ds-caption font-bold">
          <div>{CURRENT_CONDITIONS.date.month}</div>
          <div>{CURRENT_CONDITIONS.date.day}</div>
        </div>
        <div className="absolute bottom-0 start-0 p-5 font-ds-text">
          <div className="text-ds-caption">{CURRENT_CONDITIONS.condition}</div>
          <h2 className="m-0 text-ds-display-md font-bold">{CURRENT_CONDITIONS.temperature}</h2>
        </div>
        <div className="absolute end-0 bottom-0 flex p-2.5" role="tablist" aria-label="Forecast range">
          {FORECAST_RANGES.map((option) => (
            <button
              key={option}
              type="button"
              role="tab"
              aria-selected={option === range}
              onClick={() => setRange(option)}
              className={`cursor-pointer border-0 bg-transparent px-3 py-1.5 font-ds-text text-ds-caption text-white ${
                option === range ? "border-b! border-white!" : "opacity-80"
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      </div>
      <ul className="m-0 grid list-none grid-cols-5 gap-5 p-5 text-center font-ds-text text-ds-caption font-semibold">
        {HOURLY_FORECAST.map((hour) => (
          <li key={hour.id}>
            <div className="text-ds-ink-muted-48">{hour.label}</div>
            <Icon name={hour.icon} className="mx-auto my-1.5 block text-2xl" />
            <div className="text-ds-ink">{hour.temperature}</div>
          </li>
        ))}
      </ul>
    </Card>
  );
}
