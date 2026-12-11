import { Card } from "@ds";
import { Icon } from "@/components/Icon";
import type { DailyForecast } from "@/data/dashboards/weather";
import { IconCircle } from "../IconCircle";

/** Cartão de previsão de um dia; o destacado usa o fundo secundário com texto claro. */
export function DailyForecastCard({ forecast }: { forecast: DailyForecast }) {
  const highlighted = forecast.highlighted === true;
  const surface = highlighted ? "bg-ds-secondary! bg-linear-to-b from-white/30 to-white/0 text-white" : "";
  const muted = highlighted ? "text-white/75" : "text-ds-ink-muted-48";
  const strong = highlighted ? "text-white" : "text-ds-ink";

  return (
    <Card className={`h-full ${surface}`} bodyClassName="text-center">
      <h5 className={`m-0 font-ds-secondary leading-normal font-medium uppercase ${muted}`}>{forecast.day}</h5>
      <div className="my-5 flex items-center justify-center gap-2.5">
        <IconCircle icon={forecast.icon} tone={forecast.tone} />
        <h3 className={`m-0 font-ds-secondary text-xl leading-normal font-bold ${strong}`}>{forecast.temperature}</h3>
      </div>
      <p className={`m-0 mb-1.25 ${muted}`}>{forecast.condition}</p>
      <p className={`m-0 flex justify-center gap-5 ${muted}`}>
        <span>
          <Icon name="tabler:wind" className="inline-block align-middle" /> {forecast.wind}
        </span>
        <span>
          <Icon name="tabler:droplet" className="inline-block align-middle" /> {forecast.humidity}
        </span>
      </p>
    </Card>
  );
}
