export const CROPPER_COPY = {
  title: "Upload & Crop Image",
  note: "Default demo image is used until user uploads.",
  chooseLabel: "Choose an image",
  useDemo: "Use Demo Image",
  clearInput: "Clear File Input",
  livePreview: "Live Preview",
  croppedOutput: "Cropped Output",
  cropAndPreview: "Crop & Preview",
  download: "Download Cropped",
} as const;

export type AspectOption = { id: string; label: string; ratio: number | null };

export const ASPECT_OPTIONS: readonly AspectOption[] = [
  { id: "free", label: "Free", ratio: null },
  { id: "1:1", label: "1:1", ratio: 1 },
  { id: "16:9", label: "16:9", ratio: 16 / 9 },
  { id: "4:3", label: "4:3", ratio: 4 / 3 },
  { id: "3:4", label: "3:4", ratio: 3 / 4 },
];

export const ZOOM_STEP = 1.1;
export const ZOOM_LIMITS = { min: 0.25, max: 5 } as const;
export const ROTATE_STEP_DEGREES = 45;
export const NUDGE_FRACTION = 0.01;
export const STAGE_HEIGHT_CLASS = "h-115";
/** Caixa de corte inicial (frações do palco). */
export const DEFAULT_CROP = { x: 0.1, y: 0.1, w: 0.8, h: 0.8 } as const;
export const PREVIEW_WIDTH_PX = 160;
export const OUTPUT_MAX_WIDTH_PX = 1600;
export const DOWNLOAD_FILE_NAME = "cropped-image.png";

const DEMO_WIDTH = 1200;
const DEMO_HEIGHT = 750;

/** Imagem de demonstração desenhada em SVG (sem dependências externas). */
const DEMO_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${DEMO_WIDTH} ${DEMO_HEIGHT}">
<defs>
<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2d4663"/><stop offset="0.55" stop-color="#8fb0cb"/><stop offset="1" stop-color="#f1d7a8"/></linearGradient>
<linearGradient id="rock" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#c79f74"/><stop offset="1" stop-color="#6e4b31"/></linearGradient>
</defs>
<rect width="${DEMO_WIDTH}" height="${DEMO_HEIGHT}" fill="url(#sky)"/>
<circle cx="930" cy="190" r="70" fill="#fff4d6" opacity="0.9"/>
<path d="M0 520 L180 330 L330 470 L520 250 L720 480 L900 340 L1200 560 L1200 780 L0 780Z" fill="#5a6f86"/>
<path d="M0 600 L240 420 L430 580 L650 380 L860 590 L1060 440 L1200 540 L1200 780 L0 780Z" fill="url(#rock)"/>
<path d="M0 700 L300 560 L560 690 L820 590 L1200 720 L1200 780 L0 780Z" fill="#3b2a1d"/>
<g fill="#fff" opacity="0.18"><ellipse cx="260" cy="150" rx="120" ry="22"/><ellipse cx="620" cy="110" rx="160" ry="26"/></g>
</svg>`;

export const DEMO_IMAGE_SRC = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(DEMO_SVG)}`;
