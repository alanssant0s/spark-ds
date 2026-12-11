import { Icon } from "@/components/Icon";
import type { CityCondition } from "@/data/dashboards/weather";
import { GRADIENT_BG } from "../tones";

/** Cartão compacto de cidade: condição sobre degradê e rodapé escuro com vento/direção. */
export function CityConditionCard({ city }: { city: CityCondition }) {
  return (
    <article className="flex min-h-50 flex-col overflow-hidden rounded-ds-lg text-white">
      <div className={`flex flex-1 flex-col justify-end p-5 font-ds-text ${GRADIENT_BG[city.tone]}`}>
        <div className="text-ds-display-md font-bold">{city.temperature}</div>
        <div className="font-semibold">{city.city}</div>
        <div className="text-ds-caption text-white/60">{city.condition}</div>
      </div>
      <div className="flex items-center justify-between bg-ds-ink px-5 py-2.5 font-ds-text text-ds-caption text-white/75">
        <span className="inline-flex items-center gap-1.5">
          <Icon name="lucide:wind" />
          {city.wind}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Icon name="lucide:compass" />
          {city.direction}
        </span>
      </div>
    </article>
  );
}
