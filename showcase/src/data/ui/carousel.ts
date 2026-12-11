export type CarouselCaption = {
  title: string;
  text: string;
};

/** Aparência dos controles, legendas e indicadores sobre as imagens. */
export type CarouselTheme = "light" | "dark";

export type CarouselCardSpec = {
  title: string;
  /** Semente do gradiente de cada slide, na ordem de exibição. */
  seeds: readonly number[];
  controls: boolean;
  indicators: boolean;
  captions?: readonly CarouselCaption[];
  theme: CarouselTheme;
};

/** Tempo entre slides no modo automático, em milissegundos. */
export const CAROUSEL_AUTOPLAY_MS = 5000;

const LOREM = "Lorem ipsum dolor sit amet, consectetur adipiscing elit.";
const ORDINALS = ["First", "Second", "Third"] as const;

const lightCaptions: readonly CarouselCaption[] = ORDINALS.map((ordinal) => ({
  title: `${ordinal} slide label`,
  text: LOREM,
}));

const darkCaptions: readonly CarouselCaption[] = ORDINALS.map((ordinal) => ({
  title: `${ordinal} slide label`,
  text: `Some representative placeholder content for the ${ordinal.toLowerCase()} slide.`,
}));


export const CAROUSEL_CARDS: readonly CarouselCardSpec[] = [
  { title: "Slides Only", seeds: [0, 1, 2], controls: false, indicators: false, theme: "light" },
  { title: "With Controls", seeds: [3, 0, 1], controls: true, indicators: false, theme: "light" },
  { title: "With Indicators", seeds: [2, 1, 0], controls: true, indicators: true, theme: "light" },
  { title: "With Captions", seeds: [0, 2, 1], controls: true, indicators: false, captions: lightCaptions, theme: "light" },
  { title: "Individual Interval", seeds: [3, 1, 0], controls: true, indicators: false, theme: "light" },
  { title: "Dark Variant", seeds: [4, 5, 0], controls: true, indicators: true, captions: darkCaptions, theme: "dark" },
];
