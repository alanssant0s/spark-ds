import type { FlagCode } from "./flags";
import type { Tone } from "./types";

/** Previsão diária da faixa superior. `highlighted` = cartão destacado (fundo secundário). */
export type DailyForecast = {
  id: string;
  day: string;
  icon: string;
  tone: Tone;
  temperature: string;
  condition: string;
  wind: string;
  humidity: string;
  highlighted?: boolean;
};

export const DAILY_FORECASTS: DailyForecast[] = [
  { id: "today", day: "Today", icon: "tabler:cloud-rain", tone: "primary", temperature: "32°", condition: "Partly Cloudy", wind: "15km/h", humidity: "37%" },
  { id: "saturday", day: "Saturday", icon: "tabler:cloud", tone: "warning", temperature: "30°", condition: "Cloudy", wind: "10km/h", humidity: "40%" },
  { id: "sunday", day: "Sunday", icon: "tabler:cloud-storm", tone: "danger", temperature: "28°", condition: "Stormy", wind: "22km/h", humidity: "60%", highlighted: true },
  { id: "monday", day: "Monday", icon: "tabler:sun", tone: "info", temperature: "33°", condition: "Sunny", wind: "8km/h", humidity: "25%" },
  { id: "tuesday", day: "Tuesday", icon: "tabler:snowflake", tone: "success", temperature: "23°", condition: "Wind & Chill", wind: "20km/h", humidity: "45%" },
];

export type ForecastDay = { id: string; label: string; icon: string; temperature: string };

/** Banner com o clima atual e os próximos quatro dias. */
export type ForecastBanner = {
  id: string;
  tone: Tone;
  icon: string;
  temperature: string;
  condition: string;
  details: string;
  days: ForecastDay[];
};

export const FORECAST_BANNERS: ForecastBanner[] = [
  {
    id: "partly-cloudy",
    tone: "primary",
    icon: "lucide:cloud-rain",
    temperature: "32°",
    condition: "Partly cloudy",
    details: "15km/h - 37%",
    days: [
      { id: "sat", label: "SAT", icon: "tabler:cloud", temperature: "30°" },
      { id: "sun", label: "SUN", icon: "tabler:cloud-storm", temperature: "28°" },
      { id: "mon", label: "MON", icon: "tabler:sun-high", temperature: "33°" },
      { id: "tue", label: "TUE", icon: "tabler:sun-high", temperature: "33°" },
    ],
  },
  {
    id: "sunny",
    tone: "info",
    icon: "lucide:sun",
    temperature: "27°",
    condition: "Sunny",
    details: "12km/h - 42%",
    days: [
      { id: "sat", label: "SAT", icon: "tabler:cloud", temperature: "29°" },
      { id: "sun", label: "SUN", icon: "tabler:rainbow", temperature: "26°" },
      { id: "mon", label: "MON", icon: "tabler:cloud-fog", temperature: "24°" },
      { id: "tue", label: "TUE", icon: "tabler:sun", temperature: "35°" },
    ],
  },
];

export type CityWeather = {
  id: string;
  city: string;
  condition: string;
  temperature: string;
  humidity: string;
  wind: string;
};

export const TOP_CITIES: CityWeather[] = [
  { id: "new-york", city: "New York", condition: "Partly Cloudy", temperature: "28°C", humidity: "45%", wind: "12 km/h" },
  { id: "london", city: "London", condition: "Rainy", temperature: "19°C", humidity: "68%", wind: "20 km/h" },
  { id: "dubai", city: "Dubai", condition: "Sunny", temperature: "38°C", humidity: "20%", wind: "10 km/h" },
  { id: "tokyo", city: "Tokyo", condition: "Thunderstorm", temperature: "25°C", humidity: "70%", wind: "18 km/h" },
  { id: "sydney", city: "Sydney", condition: "Windy", temperature: "22°C", humidity: "55%", wind: "30 km/h" },
  { id: "paris", city: "Paris", condition: "Cloudy", temperature: "21°C", humidity: "50%", wind: "14 km/h" },
  { id: "toronto", city: "Toronto", condition: "Snowy", temperature: "-3°C", humidity: "72%", wind: "25 km/h" },
  { id: "singapore", city: "Singapore", condition: "Humid", temperature: "30°C", humidity: "80%", wind: "10 km/h" },
  { id: "berlin", city: "Berlin", condition: "Foggy", temperature: "16°C", humidity: "65%", wind: "8 km/h" },
  { id: "cape-town", city: "Cape Town", condition: "Clear Sky", temperature: "26°C", humidity: "40%", wind: "12 km/h" },
];

export const CITY_PAGE_SIZE = 5;

export type CountryWeather = {
  id: string;
  name: string;
  flag: FlagCode;
  temperature: string;
  feelsLike: string;
  humidity: string;
  wind: string;
  condition: string;
  conditionIcon: string;
  tone: Tone;
};

export const COUNTRY_WEATHER: CountryWeather[] = [
  { id: "usa", name: "USA", flag: "us", temperature: "28°C", feelsLike: "30°", humidity: "45%", wind: "12 km/h", condition: "Clear Sky", conditionIcon: "tabler:sun", tone: "success" },
  { id: "uk", name: "UK", flag: "gb", temperature: "19°C", feelsLike: "17°", humidity: "68%", wind: "20 km/h", condition: "Rainy", conditionIcon: "tabler:cloud-rain", tone: "info" },
  { id: "uae", name: "UAE", flag: "ae", temperature: "38°C", feelsLike: "41°", humidity: "20%", wind: "10 km/h", condition: "Sunny", conditionIcon: "tabler:sun-high", tone: "warning" },
  { id: "japan", name: "Japan", flag: "jp", temperature: "25°C", feelsLike: "26°", humidity: "70%", wind: "18 km/h", condition: "Stormy", conditionIcon: "tabler:cloud-storm", tone: "danger" },
  { id: "australia", name: "Australia", flag: "au", temperature: "22°C", feelsLike: "21°", humidity: "55%", wind: "30 km/h", condition: "Windy", conditionIcon: "tabler:wind", tone: "primary" },
  { id: "canada", name: "Canada", flag: "ca", temperature: "14°C", feelsLike: "12°", humidity: "52%", wind: "15 km/h", condition: "Cloudy", conditionIcon: "tabler:cloud", tone: "primary" },
  { id: "germany", name: "Germany", flag: "de", temperature: "17°C", feelsLike: "16°", humidity: "60%", wind: "9 km/h", condition: "Drizzle", conditionIcon: "tabler:cloud-rain", tone: "info" },
  { id: "france", name: "France", flag: "fr", temperature: "21°C", feelsLike: "20°", humidity: "48%", wind: "14 km/h", condition: "Partly Sunny", conditionIcon: "tabler:sun-wind", tone: "warning" },
  { id: "brazil", name: "Brazil", flag: "br", temperature: "30°C", feelsLike: "35°", humidity: "75%", wind: "22 km/h", condition: "Thunderstorm", conditionIcon: "tabler:cloud-storm", tone: "danger" },
  { id: "singapore", name: "Singapore", flag: "sg", temperature: "32°C", feelsLike: "39°", humidity: "83%", wind: "11 km/h", condition: "Light Rain", conditionIcon: "tabler:cloud-rain", tone: "success" },
];

export const COUNTRY_WEATHER_MENU = [
  { id: "report", label: "View Full Weather Report" },
  { id: "export", label: "Export Data" },
  { id: "filter", label: "Filter Countries" },
  { id: "remove", label: "Remove Widget", danger: true },
];

export type HourlyForecast = { id: string; label: string; icon: string; temperature: string };

export const CURRENT_CONDITIONS = { date: { month: "OCT", day: "21" }, condition: "Cloudy", temperature: "69°" };

export const HOURLY_FORECAST: HourlyForecast[] = [
  { id: "now", label: "Now", icon: "tabler:cloud", temperature: "72°" },
  { id: "2pm", label: "2pm", icon: "tabler:cloud-bolt", temperature: "74°" },
  { id: "3pm", label: "3pm", icon: "tabler:sun-high", temperature: "76°" },
  { id: "4pm", label: "4pm", icon: "tabler:sun", temperature: "75°" },
  { id: "5pm", label: "5pm", icon: "tabler:cloud-rain", temperature: "71°" },
];

export const FORECAST_RANGES = ["Today", "Week"] as const;

export type CityCondition = {
  id: string;
  temperature: string;
  city: string;
  condition: string;
  wind: string;
  direction: string;
  tone: Tone;
};

export const CITY_CONDITIONS: CityCondition[] = [
  { id: "berlin", temperature: "78°", city: "Berlin", condition: "Cloudy", wind: "12m/s", direction: "NE", tone: "secondary" },
  { id: "paris", temperature: "64°", city: "Paris", condition: "Light Rain", wind: "8m/s", direction: "SW", tone: "info" },
];
