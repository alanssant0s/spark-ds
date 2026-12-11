import { useCallback, useEffect, useLayoutEffect, useRef, useState, type RefObject } from "react";
import type { Point, WorldBounds } from "./geo";

const ZOOM_FACTOR = 1.5;
const FALLBACK_SIZE = { width: 600, height: 360 } as const;

export type MapFit = "cover" | "contain";

type ViewportOptions = {
  world: WorldBounds;
  fit: MapFit;
  maxLevel: number;
  initialLevel?: number;
  initialCenter?: Point;
};

export type MapViewport = {
  containerRef: RefObject<HTMLDivElement | null>;
  viewBox: string;
  /** Pixels por unidade de mundo. */
  scale: number;
  origin: Point;
  level: number;
  maxLevel: number;
  zoomIn: () => void;
  zoomOut: () => void;
  panBy: (dxPixels: number, dyPixels: number) => void;
  /** Converte coordenadas de tela (clientX/Y) em coordenadas do mundo. */
  toWorld: (clientX: number, clientY: number) => Point;
};

/**
 * Estado de câmera de um mapa SVG: nível de zoom discreto (+/-), centro com pan,
 * e `viewBox` calculado para que 1 unidade de mundo = `scale` pixels.
 */
export function useMapViewport({ world, fit, maxLevel, initialLevel = 0, initialCenter }: ViewportOptions): MapViewport {
  const containerRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState<{ width: number; height: number }>(FALLBACK_SIZE);
  const [level, setLevel] = useState(initialLevel);
  const [center, setCenter] = useState<Point>(initialCenter ?? { x: world.width / 2, y: world.height / 2 });

  useLayoutEffect(() => {
    const element = containerRef.current;
    if (!element) return;
    const update = () => setSize({ width: element.clientWidth || FALLBACK_SIZE.width, height: element.clientHeight || FALLBACK_SIZE.height });
    update();
    const observer = new ResizeObserver(update);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const widthRatio = size.width / world.width;
  const heightRatio = size.height / world.height;
  const baseScale = fit === "cover" ? Math.max(widthRatio, heightRatio) : Math.min(widthRatio, heightRatio);
  const scale = baseScale * ZOOM_FACTOR ** level;
  const viewWidth = size.width / scale;
  const viewHeight = size.height / scale;

  const clampAxis = useCallback((value: number, view: number, total: number) => {
    if (view >= total) return total / 2;
    return Math.min(total - view / 2, Math.max(view / 2, value));
  }, []);

  const clamped: Point = {
    x: clampAxis(center.x, viewWidth, world.width),
    y: clampAxis(center.y, viewHeight, world.height),
  };
  const origin: Point = { x: clamped.x - viewWidth / 2, y: clamped.y - viewHeight / 2 };

  const centerRef = useRef(clamped);
  useEffect(() => {
    centerRef.current = clamped;
  });

  const panBy = useCallback(
    (dxPixels: number, dyPixels: number) =>
      setCenter({ x: centerRef.current.x + dxPixels / scale, y: centerRef.current.y + dyPixels / scale }),
    [scale],
  );

  const toWorld = useCallback(
    (clientX: number, clientY: number): Point => {
      const rect = containerRef.current?.getBoundingClientRect();
      return {
        x: origin.x + (clientX - (rect?.left ?? 0)) / scale,
        y: origin.y + (clientY - (rect?.top ?? 0)) / scale,
      };
    },
    [origin.x, origin.y, scale],
  );

  return {
    containerRef,
    viewBox: `${origin.x} ${origin.y} ${viewWidth} ${viewHeight}`,
    scale,
    origin,
    level,
    maxLevel,
    zoomIn: () => setLevel((value) => Math.min(maxLevel, value + 1)),
    zoomOut: () => setLevel((value) => Math.max(0, value - 1)),
    panBy,
    toWorld,
  };
}
