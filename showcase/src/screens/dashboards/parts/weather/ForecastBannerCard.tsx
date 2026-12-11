import { Icon } from "@/components/Icon";
import type { ForecastBanner } from "@/data/dashboards/weather";
import { GRADIENT_BG } from "../tones";

/** Banner colorido com o clima atual à esquerda e os próximos quatro dias à direita. */
export function ForecastBannerCard({ banner }: { banner: ForecastBanner }) {
  return (
    <section
      className={`grid grid-cols-1 items-center gap-5 rounded-ds-lg p-5 text-white md:grid-cols-3 ${GRADIENT_BG[banner.tone]}`}
    >
      <div className="flex items-center justify-center gap-5">
        <div className="flex flex-col items-center">
          <Icon name={banner.icon} className="text-5xl" />
          <h2 className="m-0 mt-1.5 font-ds-secondary text-2xl leading-normal font-medium">{banner.temperature}</h2>
        </div>
        <div className="font-ds-text text-ds-caption">
          <p className="m-0">{banner.condition}</p>
          <p className="m-0 mt-1 text-ds-fine-print">{banner.details}</p>
        </div>
      </div>
      <ul className="m-0 grid list-none grid-cols-4 gap-5 p-0 text-center md:col-span-2">
        {banner.days.map((day) => (
          <li key={day.id} className="flex flex-col items-center gap-1.5">
            <h6 className="m-0 font-ds-secondary text-[11px] leading-normal font-medium text-white/50">{day.label}</h6>
            <Icon name={day.icon} className="size-8" />
            <p className="m-0 font-ds-text">{day.temperature}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
