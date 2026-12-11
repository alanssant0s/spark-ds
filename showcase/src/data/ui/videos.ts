/** Vídeo de demonstração usado em todos os exemplos de proporção. */
export const DEMO_VIDEO_URL = "https://www.youtube.com/embed/zpOULjyy-n8?rel=0";

export type VideoRatioSpec = {
  label: string;
  /** Classe completa de proporção (`aspect-*`) para o Tailwind enxergar. */
  aspectClass: string;
};

/** Duas colunas: 21:9 e 1:1 à esquerda; 16:9 e 4:3 à direita. */
export const VIDEO_COLUMNS: readonly (readonly VideoRatioSpec[])[] = [
  [
    { label: "21:9", aspectClass: "aspect-21/9" },
    { label: "1:1", aspectClass: "aspect-square" },
  ],
  [
    { label: "16:9", aspectClass: "aspect-video" },
    { label: "4:3", aspectClass: "aspect-4/3" },
  ],
];
