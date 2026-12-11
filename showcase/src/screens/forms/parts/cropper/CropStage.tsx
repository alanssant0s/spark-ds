import { useEffect, useRef, type KeyboardEvent, type PointerEvent } from "react";
import { cn } from "@ds/lib/cn";
import { STAGE_HEIGHT_CLASS } from "@/data/forms/cropper";
import { HANDLE_DIRECTIONS, moveRect, resizeRect, type CropRect, type HandleDirection } from "./cropMath";
import type { useCropper } from "./useCropper";

type DragState = {
  direction: HandleDirection | null;
  startX: number;
  startY: number;
  startCrop: CropRect;
};

const HANDLE_POSITION: Record<string, string> = {
  "-1,-1": "left-0 top-0 cursor-nwse-resize",
  "0,-1": "left-1/2 top-0 cursor-ns-resize",
  "1,-1": "left-full top-0 cursor-nesw-resize",
  "1,0": "left-full top-1/2 cursor-ew-resize",
  "1,1": "left-full top-full cursor-nwse-resize",
  "0,1": "left-1/2 top-full cursor-ns-resize",
  "-1,1": "left-0 top-full cursor-nesw-resize",
  "-1,0": "left-0 top-1/2 cursor-ew-resize",
};

const ARROW_DELTA: Record<string, [-1 | 0 | 1, -1 | 0 | 1]> = {
  ArrowLeft: [-1, 0],
  ArrowRight: [1, 0],
  ArrowUp: [0, -1],
  ArrowDown: [0, 1],
};

/** Palco: imagem com zoom/rotação e caixa de corte arrastável com oito alças. */
export function CropStage({ cropper }: { cropper: ReturnType<typeof useCropper> }) {
  const { stage, setStage, display, zoom, rotation, crop, setCrop, aspect, source, imageRef } = cropper;
  const stageRef = useRef<HTMLDivElement>(null);
  const drag = useRef<DragState | null>(null);

  useEffect(() => {
    const element = stageRef.current;
    if (!element) return;
    const measure = () => setStage({ w: element.clientWidth, h: element.clientHeight });
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, [setStage]);

  const begin = (event: PointerEvent, direction: HandleDirection | null) => {
    event.stopPropagation();
    stageRef.current?.setPointerCapture(event.pointerId);
    drag.current = { direction, startX: event.clientX, startY: event.clientY, startCrop: crop };
  };

  const onMove = (event: PointerEvent) => {
    const state = drag.current;
    if (!state) return;
    const dx = (event.clientX - state.startX) / stage.w;
    const dy = (event.clientY - state.startY) / stage.h;
    setCrop(
      state.direction
        ? resizeRect(state.startCrop, state.direction, dx, dy, aspect, stage)
        : moveRect(state.startCrop, dx, dy),
    );
  };

  const onKeyDown = (event: KeyboardEvent) => {
    const delta = ARROW_DELTA[event.key];
    if (!delta) return;
    event.preventDefault();
    cropper.nudge(delta[0], delta[1]);
  };

  return (
    <div
      ref={stageRef}
      onPointerMove={onMove}
      onPointerUp={() => (drag.current = null)}
      onPointerCancel={() => (drag.current = null)}
      className={cn(
        "relative w-full touch-none select-none overflow-hidden rounded-ds-xs border border-solid border-ds-hairline bg-ds-canvas",
        STAGE_HEIGHT_CLASS,
      )}
    >
      <img
        ref={imageRef}
        src={source}
        alt="Image to crop"
        draggable={false}
        onLoad={(event) => cropper.onImageLoad(event.currentTarget)}
        style={{
          width: display.w,
          height: display.h,
          transform: `translate(-50%, -50%) rotate(${rotation}deg) scale(${zoom})`,
        }}
        className="pointer-events-none absolute left-1/2 top-1/2 max-w-none"
      />
      <div
        role="group"
        tabIndex={0}
        aria-label="Crop area. Drag to move, use the arrow keys to nudge."
        onPointerDown={(event) => begin(event, null)}
        onKeyDown={onKeyDown}
        style={{
          left: `${crop.x * 100}%`,
          top: `${crop.y * 100}%`,
          width: `${crop.w * 100}%`,
          height: `${crop.h * 100}%`,
        }}
        className="absolute cursor-move border border-solid border-ds-primary shadow-[0_0_0_100vmax_color-mix(in_srgb,var(--color-ds-ink)_45%,transparent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ds-primary-focus"
      >
        <span className="pointer-events-none absolute inset-0 grid grid-cols-3 grid-rows-3" aria-hidden="true">
          {Array.from({ length: 9 }, (_, index) => (
            <span key={index} className="border border-dashed border-white/40 first:border-t-0" />
          ))}
        </span>
        {HANDLE_DIRECTIONS.map((direction) => {
          const key = `${direction.dx},${direction.dy}`;
          return (
            <span
              key={key}
              onPointerDown={(event) => begin(event, direction)}
              className={cn(
                "absolute size-2 -translate-x-1/2 -translate-y-1/2 bg-ds-primary",
                HANDLE_POSITION[key],
              )}
            />
          );
        })}
      </div>
    </div>
  );
}
