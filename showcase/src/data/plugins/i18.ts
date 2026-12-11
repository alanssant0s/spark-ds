export type LanguageCode = "en" | "hi" | "it" | "es" | "ru";

export type TranslationKey = "demo-text" | "dashboards" | "dashboard-one" | "dashboard-two";

export type Dictionary = Record<TranslationKey, string>;

export type Language = {
  code: LanguageCode;
  label: string;
  /** Código do conjunto Iconify `flag` (variante 4x3), ex.: `us`. */
  flag: string;
};

export const DEFAULT_LANGUAGE: LanguageCode = "en";

export const LANGUAGES: Language[] = [
  { code: "en", label: "English", flag: "us" },
  { code: "hi", label: "Hindi", flag: "in" },
  { code: "it", label: "Italian", flag: "it" },
  { code: "es", label: "Spanish", flag: "es" },
  { code: "ru", label: "Russian", flag: "ru" },
];

export const DICTIONARIES: Record<LanguageCode, Dictionary> = {
  en: {
    "demo-text": "Demo Text",
    dashboards: "Dashboards",
    "dashboard-one": "Dashboard v.1",
    "dashboard-two": "Dashboard v.2",
  },
  hi: {
    "demo-text": "डेमो टेक्स्ट",
    dashboards: "डैशबोर्ड",
    "dashboard-one": "डैशबोर्ड v.1",
    "dashboard-two": "डैशबोर्ड v.2",
  },
  it: {
    "demo-text": "Testo demo",
    dashboards: "Dashboard",
    "dashboard-one": "Dashboard v.1",
    "dashboard-two": "Dashboard v.2",
  },
  es: {
    "demo-text": "Texto de demostración",
    dashboards: "Paneles",
    "dashboard-one": "Panel v.1",
    "dashboard-two": "Panel v.2",
  },
  ru: {
    "demo-text": "Демонстрационный текст",
    dashboards: "Панели",
    "dashboard-one": "Панель v.1",
    "dashboard-two": "Панель v.2",
  },
};

/** Idiomas mostrados como `en.json`, `es.json`, `ru.json` no Passo 1. */
export const STEP_ONE_LANGUAGES: LanguageCode[] = ["en", "es", "ru"];

export const STEP_ONE_KEYS: TranslationKey[] = ["dashboards", "dashboard-one", "dashboard-two"];

export const STEP_TWO_SNIPPET = `<div>
    <span data-lang="dashboards"> Dashboards </span>
    <span data-lang="dashboard-one"> Dashboard v.1 </span>
    <span data-lang="dashboard-two"> Dashboard v.2 </span>
</div>`;

export const STEP_THREE_HTML = `<a class="btn btn-light" data-translator-lang="en"> Set EN language</a>

<a class="btn btn-light" data-translator-lang="es"> Set ES language</a>`;

export const STEP_THREE_JS = `let selectedLanguage = "en";`;
