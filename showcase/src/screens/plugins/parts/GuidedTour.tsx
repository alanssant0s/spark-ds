import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Icon } from "@/components/Icon";
import type { TourStep } from "@/data/plugins/tour";
import { ToneButton } from "./ToneButton";

type GuidedTourProps = {
  steps: TourStep[];
  open: boolean;
  onClose: () => void;
};

type Box = { top: number; left: number; width: number; height: number };

const SPOTLIGHT_PADDING = 8;
const POPOVER_WIDTH = 352;
const POPOVER_GAP = 14;
const VIEWPORT_MARGIN = 12;
/** Altura mínima reservada para decidir se o popover cabe abaixo do alvo. */
const POPOVER_MIN_ROOM = 220;

const measure = (element: Element): Box => {
  const { top, left, width, height } = element.getBoundingClientRect();
  return { top, left, width, height };
};

const clamp = (value: number, min: number, max: number): number => Math.min(max, Math.max(min, value));

/**
 * Tour guiado: escurece a página, destaca o elemento do passo e mostra um popover
 * com Anterior/Próximo/Concluir. Setas navegam e Esc fecha.
 */
export function GuidedTour({ steps, open, onClose }: GuidedTourProps) {
  const [index, setIndex] = useState(0);
  const [box, setBox] = useState<Box | null>(null);
  const nextRef = useRef<HTMLButtonElement>(null);
  const step = steps[index];
  const isLast = index === steps.length - 1;

  useEffect(() => {
    if (open) setIndex(0);
  }, [open]);

  const locate = useCallback(() => {
    const target = step?.targetId ? document.querySelector(`[data-tour-id="${step.targetId}"]`) : null;
    setBox(target ? measure(target) : null);
  }, [step]);

  useLayoutEffect(() => {
    if (!open) return;
    const target = step?.targetId ? document.querySelector(`[data-tour-id="${step.targetId}"]`) : null;
    target?.scrollIntoView({ block: "center", inline: "nearest" });
    locate();
    window.addEventListener("resize", locate);
    window.addEventListener("scroll", locate, true);
    return () => {
      window.removeEventListener("resize", locate);
      window.removeEventListener("scroll", locate, true);
    };
  }, [open, step, locate]);

  useEffect(() => {
    if (open) nextRef.current?.focus();
  }, [open, index]);

  const goNext = useCallback(() => (isLast ? onClose() : setIndex((value) => value + 1)), [isLast, onClose]);
  const goPrev = useCallback(() => setIndex((value) => Math.max(0, value - 1)), []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") goNext();
      if (event.key === "ArrowLeft") goPrev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, goNext, goPrev, onClose]);

  if (!open || !step) return null;

  const viewportHeight = window.innerHeight;
  const viewportWidth = window.innerWidth;
  const placeBelow = box ? viewportHeight - (box.top + box.height) > POPOVER_MIN_ROOM : true;
  const popoverStyle = box
    ? {
        left: clamp(
          box.left + box.width / 2 - POPOVER_WIDTH / 2,
          VIEWPORT_MARGIN,
          Math.max(VIEWPORT_MARGIN, viewportWidth - POPOVER_WIDTH - VIEWPORT_MARGIN),
        ),
        ...(placeBelow
          ? { top: box.top + box.height + SPOTLIGHT_PADDING + POPOVER_GAP }
          : { bottom: viewportHeight - box.top + SPOTLIGHT_PADDING + POPOVER_GAP }),
      }
    : { left: "50%", top: "50%", transform: "translate(-50%, -50%)" };

  return createPortal(
    <div className="fixed inset-0 z-[340]" data-ds-floating="">
      <button
        type="button"
        aria-label="Close tour"
        tabIndex={-1}
        onClick={onClose}
        className={
          box
            ? "absolute inset-0 cursor-default"
            : "absolute inset-0 cursor-default bg-[color-mix(in_srgb,var(--color-ds-ink)_70%,transparent)]"
        }
      />
      {box ? (
        <div
          aria-hidden
          className="pointer-events-none absolute rounded-ds-md shadow-[0_0_0_100vmax_color-mix(in_srgb,var(--color-ds-ink)_70%,transparent)] transition-all duration-200"
          style={{
            top: box.top - SPOTLIGHT_PADDING,
            left: box.left - SPOTLIGHT_PADDING,
            width: box.width + SPOTLIGHT_PADDING * 2,
            height: box.height + SPOTLIGHT_PADDING * 2,
          }}
        />
      ) : null}
      <div
        role="dialog"
        aria-modal
        aria-label={step.title}
        className="absolute rounded-ds-lg border border-ds-hairline bg-ds-canvas p-5 shadow-ds-product"
        style={{ width: POPOVER_WIDTH, maxWidth: `calc(100vw - ${VIEWPORT_MARGIN * 2}px)`, ...popoverStyle }}
      >
        <div className="mb-2 flex items-start justify-between gap-3">
          <h4 className="font-ds-text text-ds-body font-semibold text-ds-ink">{step.title}</h4>
          <button
            type="button"
            aria-label="Close tour"
            onClick={onClose}
            className="flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-ds-xs text-ds-ink-muted-80 hover:bg-ds-surface-pearl"
          >
            <Icon name="tabler:x" />
          </button>
        </div>
        <div className="text-ds-caption text-ds-ink">
          {step.body.map((paragraph) => (
            <p key={paragraph.text} className={paragraph.muted ? "mb-3 text-ds-ink-muted-48" : "mb-3"}>
              {paragraph.text}
            </p>
          ))}
        </div>
        <div className="flex items-center justify-between gap-3">
          <span className="text-ds-fine-print text-ds-ink-muted-48" aria-live="polite">
            {index + 1} / {steps.length}
          </span>
          <div className="flex gap-2">
            {index > 0 ? (
              <ToneButton tone="light" size="sm" onClick={goPrev}>
                Previous
              </ToneButton>
            ) : null}
            <button
              ref={nextRef}
              type="button"
              onClick={goNext}
              className="inline-flex h-8 cursor-pointer items-center justify-center rounded-ds-sm bg-ds-primary px-3 font-ds-text text-ds-caption font-medium text-ds-on-primary hover:bg-ds-primary-focus focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ds-primary-focus"
            >
              {isLast ? "Finish" : "Next"}
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
