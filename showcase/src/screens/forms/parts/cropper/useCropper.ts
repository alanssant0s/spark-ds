import { useCallback, useEffect, useRef, useState } from "react";
import {
  ASPECT_OPTIONS,
  DEFAULT_CROP,
  DEMO_IMAGE_SRC,
  NUDGE_FRACTION,
  OUTPUT_MAX_WIDTH_PX,
  ROTATE_STEP_DEGREES,
  ZOOM_LIMITS,
  ZOOM_STEP,
} from "@/data/forms/cropper";
import { clamp } from "../slider/sliderMath";
import { applyAspect, moveRect, renderCrop, type CropRect, type Size } from "./cropMath";

const FALLBACK_STAGE: Size = { w: 1, h: 1 };

/** Estado e ações do cortador: imagem, zoom, rotação, proporção e caixa de corte. */
export function useCropper() {
  const [source, setSource] = useState(DEMO_IMAGE_SRC);
  const [natural, setNatural] = useState<Size | null>(null);
  const [stage, setStage] = useState<Size>(FALLBACK_STAGE);
  const [zoom, setZoom] = useState(1);
  const [rotation, setRotation] = useState(0);
  const [aspectId, setAspectId] = useState(ASPECT_OPTIONS[0].id);
  const [crop, setCrop] = useState<CropRect>({ ...DEFAULT_CROP });
  const [output, setOutput] = useState<string | null>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const uploadedUrl = useRef<string | null>(null);

  const aspect = ASPECT_OPTIONS.find((option) => option.id === aspectId)?.ratio ?? null;

  const fit = natural ? Math.min(stage.w / natural.w, stage.h / natural.h) : 1;
  const display: Size = natural ? { w: natural.w * fit, h: natural.h * fit } : stage;

  const reset = useCallback(() => {
    setZoom(1);
    setRotation(0);
    setAspectId(ASPECT_OPTIONS[0].id);
    setCrop({ ...DEFAULT_CROP });
    setOutput(null);
  }, []);

  useEffect(
    () => () => {
      if (uploadedUrl.current) URL.revokeObjectURL(uploadedUrl.current);
    },
    [],
  );

  const releaseUpload = () => {
    if (uploadedUrl.current) URL.revokeObjectURL(uploadedUrl.current);
    uploadedUrl.current = null;
  };

  const draw = useCallback(
    (canvas: HTMLCanvasElement, outputWidth: number) => {
      const image = imageRef.current;
      if (!image || !natural) return;
      renderCrop(canvas, { image, stage, display, zoom, rotation, crop, outputWidth });
    },
    [natural, stage, display, zoom, rotation, crop],
  );

  return {
    source,
    stage,
    setStage,
    display,
    zoom,
    rotation,
    crop,
    setCrop,
    aspect,
    aspectId,
    output,
    imageRef,
    draw,
    onImageLoad: (image: HTMLImageElement) => setNatural({ w: image.naturalWidth, h: image.naturalHeight }),
    zoomBy: (factor: number) => setZoom((current) => clamp(current * factor, ZOOM_LIMITS.min, ZOOM_LIMITS.max)),
    zoomIn: () => setZoom((current) => clamp(current * ZOOM_STEP, ZOOM_LIMITS.min, ZOOM_LIMITS.max)),
    zoomOut: () => setZoom((current) => clamp(current / ZOOM_STEP, ZOOM_LIMITS.min, ZOOM_LIMITS.max)),
    rotateBy: (sign: 1 | -1) => setRotation((current) => current + sign * ROTATE_STEP_DEGREES),
    reset,
    nudge: (dx: -1 | 0 | 1, dy: -1 | 0 | 1) =>
      setCrop((current) => moveRect(current, dx * NUDGE_FRACTION, dy * NUDGE_FRACTION)),
    setAspect: (id: string) => {
      const ratio = ASPECT_OPTIONS.find((option) => option.id === id)?.ratio ?? null;
      setAspectId(id);
      setCrop((current) => applyAspect(current, ratio, stage));
    },
    loadDemo: () => {
      releaseUpload();
      setNatural(null);
      setSource(DEMO_IMAGE_SRC);
      reset();
    },
    loadFile: (file: File) => {
      releaseUpload();
      uploadedUrl.current = URL.createObjectURL(file);
      setNatural(null);
      setSource(uploadedUrl.current);
      reset();
    },
    cropAndPreview: () => {
      const canvas = document.createElement("canvas");
      draw(canvas, Math.min(crop.w * stage.w * (natural ? natural.w / display.w : 1), OUTPUT_MAX_WIDTH_PX));
      setOutput(canvas.toDataURL("image/png"));
    },
  };
}
