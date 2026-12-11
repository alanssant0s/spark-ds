import { useCallback, useEffect, useState } from "react";
import { cn } from "@ds/lib/cn";
import { Icon } from "@/components/Icon";
import { CAROUSEL_AUTOPLAY_MS, type CarouselCaption, type CarouselTheme } from "../../../data/ui/carousel";
import { PhotoPlaceholder } from "./PhotoPlaceholder";

const FULL_WIDTH_PERCENT = 100;

const controlClass: Record<CarouselTheme, string> = {
  light: "text-ds-on-primary",
  dark: "text-ds-ink",
};

const captionClass: Record<CarouselTheme, string> = {
  light: "text-ds-on-primary",
  dark: "text-ds-ink",
};

const dotClass: Record<CarouselTheme, { active: string; idle: string }> = {
  light: { active: "bg-ds-on-primary", idle: "bg-ds-on-primary/50" },
  dark: { active: "bg-ds-ink", idle: "bg-ds-ink/50" },
};

export type CarouselProps = {
  seeds: readonly number[];
  controls: boolean;
  indicators: boolean;
  captions?: readonly CarouselCaption[];
  theme: CarouselTheme;
  /** Respeita `prefers-reduced-motion`: sem avanço automático quando verdadeiro. */
  autoPlay?: boolean;
};

/** Carrossel do Paces (Preline `hs-carousel`): faixa deslizante, setas, indicadores e legendas. */
export function Carousel({ seeds, controls, indicators, captions, theme, autoPlay = true }: CarouselProps) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = seeds.length;

  const go = useCallback((target: number) => setIndex((target + total) % total), [total]);

  useEffect(() => {
    if (!autoPlay || paused) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;
    const timer = window.setInterval(() => setIndex((current) => (current + 1) % total), CAROUSEL_AUTOPLAY_MS);
    return () => window.clearInterval(timer);
  }, [autoPlay, paused, total]);

  return (
    <div
      className="relative"
      role="group"
      aria-roledescription="carousel"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="relative min-h-116 w-full overflow-hidden">
        <div
          className="absolute inset-0 flex flex-nowrap transition-transform duration-700"
          style={{ transform: `translateX(-${index * FULL_WIDTH_PERCENT}%)` }}
        >
          {seeds.map((seed, slideIndex) => (
            <div
              key={slideIndex}
              role="group"
              aria-roledescription="slide"
              aria-label={`${slideIndex + 1} / ${total}`}
              className="relative min-w-full"
            >
              <PhotoPlaceholder seed={seed} className="size-full" />
              {captions?.[slideIndex] ? (
                <div className={cn("absolute bottom-0 w-full pt-4 pb-4", captionClass[theme])}>
                  <h3 className={cn("mb-2 text-center font-ds-text", theme === "dark" ? "text-lg" : "text-2xl")}>
                    {captions[slideIndex].title}
                  </h3>
                  <p className="mb-4 text-center">{captions[slideIndex].text}</p>
                </div>
              ) : null}
            </div>
          ))}
        </div>
      </div>

      {controls ? (
        <>
          <button
            type="button"
            aria-label="Previous"
            onClick={() => go(index - 1)}
            className={cn("absolute inset-y-0 start-5 inline-flex cursor-pointer items-center justify-center", controlClass[theme])}
          >
            <Icon name="tabler:chevron-left" className="size-8" />
          </button>
          <button
            type="button"
            aria-label="Next"
            onClick={() => go(index + 1)}
            className={cn("absolute inset-y-0 end-5 inline-flex cursor-pointer items-center justify-center", controlClass[theme])}
          >
            <Icon name="tabler:chevron-right" className="size-8" />
          </button>
        </>
      ) : null}

      {indicators ? (
        <div className="absolute inset-x-0 bottom-3 flex justify-center gap-x-2">
          {seeds.map((_, dotIndex) => (
            <button
              key={dotIndex}
              type="button"
              aria-label={`Go to slide ${dotIndex + 1}`}
              aria-current={dotIndex === index}
              onClick={() => go(dotIndex)}
              className={cn(
                "h-0.75 w-7.5 cursor-pointer",
                dotIndex === index ? dotClass[theme].active : dotClass[theme].idle,
              )}
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}
