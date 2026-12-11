/** Linha de texto do documento de exemplo, em % da largura útil da página. */
export type PdfLine = number;

export type PdfPage = {
  id: string;
  /** Largura (%) da barra de título. */
  titleWidth: number;
  /** Blocos de parágrafos: cada um é uma lista de larguras de linha. */
  paragraphs: PdfLine[][];
  /** Mostra um bloco de figura entre os parágrafos. */
  hasFigure: boolean;
};

export const PDF_PAGE_WIDTH_PX = 480;
export const PDF_PAGE_ASPECT = 11 / 8.5;
export const PDF_ZOOM_STEP = 25;
export const PDF_ZOOM_MIN = 50;
export const PDF_ZOOM_MAX = 200;
export const PDF_ZOOM_DEFAULT = 100;

export const PDF_PAGES: PdfPage[] = [
  {
    id: "p1",
    titleWidth: 62,
    paragraphs: [
      [100, 96, 100, 88, 52],
      [100, 94, 98, 100, 70],
      [100, 92, 100, 40],
    ],
    hasFigure: true,
  },
  {
    id: "p2",
    titleWidth: 48,
    paragraphs: [
      [100, 100, 90, 96, 100, 36],
      [98, 100, 94, 60],
    ],
    hasFigure: false,
  },
  {
    id: "p3",
    titleWidth: 70,
    paragraphs: [
      [100, 95, 100, 82],
      [100, 100, 88, 100, 100, 44],
      [96, 100, 72],
    ],
    hasFigure: true,
  },
  {
    id: "p4",
    titleWidth: 55,
    paragraphs: [
      [100, 98, 100, 90, 100, 64],
      [94, 100, 100, 38],
    ],
    hasFigure: false,
  },
  {
    id: "p5",
    titleWidth: 40,
    paragraphs: [[100, 92, 100, 100, 58]],
    hasFigure: false,
  },
];
