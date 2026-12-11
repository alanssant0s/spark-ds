import { clamp } from "../slider/sliderMath";

/** Retângulo de corte em frações (0–1) do palco, independente do tamanho em pixels. */
export type CropRect = { x: number; y: number; w: number; h: number };
export type Size = { w: number; h: number };
export type HandleDirection = { dx: -1 | 0 | 1; dy: -1 | 0 | 1 };

export const MIN_CROP_FRACTION = 0.08;
const FULL = 1;
const HALF = 0.5;
const DEGREES_PER_HALF_TURN = 180;

export const HANDLE_DIRECTIONS: readonly HandleDirection[] = [
  { dx: -1, dy: -1 },
  { dx: 0, dy: -1 },
  { dx: 1, dy: -1 },
  { dx: 1, dy: 0 },
  { dx: 1, dy: 1 },
  { dx: 0, dy: 1 },
  { dx: -1, dy: 1 },
  { dx: -1, dy: 0 },
];

export function moveRect(rect: CropRect, dx: number, dy: number): CropRect {
  return { ...rect, x: clamp(rect.x + dx, 0, FULL - rect.w), y: clamp(rect.y + dy, 0, FULL - rect.h) };
}

const inside = (rect: CropRect): boolean =>
  rect.x >= 0 && rect.y >= 0 && rect.x + rect.w <= FULL + Number.EPSILON && rect.y + rect.h <= FULL + Number.EPSILON;

/**
 * Redimensiona arrastando uma alça. Com `aspect` (largura/altura em pixels) a
 * proporção é mantida; se o resultado sair do palco, mantém o retângulo anterior.
 */
export function resizeRect(
  start: CropRect,
  direction: HandleDirection,
  dx: number,
  dy: number,
  aspect: number | null,
  stage: Size,
): CropRect {
  let left = start.x;
  let right = start.x + start.w;
  let top = start.y;
  let bottom = start.y + start.h;
  if (direction.dx < 0) left = clamp(left + dx, 0, right - MIN_CROP_FRACTION);
  if (direction.dx > 0) right = clamp(right + dx, left + MIN_CROP_FRACTION, FULL);
  if (direction.dy < 0) top = clamp(top + dy, 0, bottom - MIN_CROP_FRACTION);
  if (direction.dy > 0) bottom = clamp(bottom + dy, top + MIN_CROP_FRACTION, FULL);

  if (aspect !== null) {
    if (direction.dx !== 0) {
      const height = ((right - left) * stage.w) / aspect / stage.h;
      if (direction.dy < 0) top = bottom - height;
      else if (direction.dy > 0) bottom = top + height;
      else {
        const middle = (top + bottom) * HALF;
        top = middle - height * HALF;
        bottom = middle + height * HALF;
      }
    } else {
      const width = ((bottom - top) * stage.h * aspect) / stage.w;
      const middle = (left + right) * HALF;
      left = middle - width * HALF;
      right = middle + width * HALF;
    }
  }

  const next = { x: left, y: top, w: right - left, h: bottom - top };
  return inside(next) && next.w >= MIN_CROP_FRACTION && next.h >= MIN_CROP_FRACTION ? next : start;
}

/** Ajusta o retângulo atual a uma nova proporção, mantendo o centro. */
export function applyAspect(rect: CropRect, aspect: number | null, stage: Size): CropRect {
  if (aspect === null) return rect;
  let w = rect.w;
  let h = (w * stage.w) / aspect / stage.h;
  if (h > FULL) {
    h = FULL;
    w = (h * stage.h * aspect) / stage.w;
  }
  if (w > FULL) {
    w = FULL;
    h = (w * stage.w) / aspect / stage.h;
  }
  const centerX = rect.x + rect.w * HALF;
  const centerY = rect.y + rect.h * HALF;
  return {
    x: clamp(centerX - w * HALF, 0, FULL - w),
    y: clamp(centerY - h * HALF, 0, FULL - h),
    w,
    h,
  };
}

export type RenderParams = {
  image: CanvasImageSource;
  stage: Size;
  /** Tamanho em que a imagem aparece no palco antes do zoom. */
  display: Size;
  zoom: number;
  rotation: number;
  crop: CropRect;
  /** Largura do canvas de saída (a altura segue a proporção do corte). */
  outputWidth: number;
};

/** Desenha no canvas exatamente o que a caixa de corte enquadra no palco. */
export function renderCrop(canvas: HTMLCanvasElement, params: RenderParams): void {
  const { image, stage, display, zoom, rotation, crop, outputWidth } = params;
  const cropWidth = crop.w * stage.w;
  const cropHeight = crop.h * stage.h;
  const factor = outputWidth / cropWidth;
  canvas.width = Math.max(1, Math.round(outputWidth));
  canvas.height = Math.max(1, Math.round(cropHeight * factor));
  const context = canvas.getContext("2d");
  if (!context) return;
  context.scale(factor, factor);
  context.translate(-crop.x * stage.w, -crop.y * stage.h);
  context.translate(stage.w * HALF, stage.h * HALF);
  context.rotate((rotation * Math.PI) / DEGREES_PER_HALF_TURN);
  context.scale(zoom, zoom);
  context.drawImage(image, -display.w * HALF, -display.h * HALF, display.w, display.h);
}
