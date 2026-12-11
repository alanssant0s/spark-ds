import { CITY_CONDITIONS, DAILY_FORECASTS, FORECAST_BANNERS } from "@/data/dashboards/weather";
import { CityConditionCard } from "./parts/weather/CityConditionCard";
import { DailyForecastCard } from "./parts/weather/DailyForecastCard";
import { ForecastBannerCard } from "./parts/weather/ForecastBannerCard";
import { HourlyForecastCard } from "./parts/weather/HourlyForecastCard";
import { TopCitiesCard } from "./parts/weather/TopCitiesCard";
import { WeatherByCountryCard } from "./parts/weather/WeatherByCountryCard";

/** Widgets → Weather (`widgets-weather`). */
export default function WidgetsWeatherScreen() {
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-5">
        {DAILY_FORECASTS.map((forecast) => (
          <DailyForecastCard key={forecast.id} forecast={forecast} />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
        {FORECAST_BANNERS.map((banner) => (
          <ForecastBannerCard key={banner.id} banner={banner} />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        <TopCitiesCard />
        <WeatherByCountryCard />
        <div className="flex flex-col gap-5">
          <HourlyForecastCard />
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {CITY_CONDITIONS.map((city) => (
              <CityConditionCard key={city.id} city={city} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
