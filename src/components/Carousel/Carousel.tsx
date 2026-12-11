import { useEffect, useState, type ReactNode } from "react";
import { cn } from "../../lib/cn";

export type CarouselProps = {
  slides: ReactNode[];
  /** Rótulo acessível de cada slide, usado nos indicadores. */
  slideLabels?: string[];
  controls?: boolean;
  indicators?: boolean;
  /** Troca automática em ms. Omitido = manual. */
  autoPlayMs?: number;
  className?: string;
};

/** Carrossel simples com setas, indicadores e troca automática opcional. */
export function Carousel({
  slides,
  slideLabels,
  controls = true,
  indicators = true,
  autoPlayMs,
  className,
}: CarouselProps) {
  const [index, setIndex] = useState(0);
  const total = slides.length;
  const go = (next: number) => setIndex((next + total) % total);

  useEffect(() => {
    if (!autoPlayMs || total < 2) return;
    const timer = window.setInterval(() => setIndex((current) => (current + 1) % total), autoPlayMs);
    return () => window.clearInterval(timer);
  }, [autoPlayMs, total]);

  return (
    <div className={cn("relative overflow-hidden rounded-ds-md", className)} aria-roledescription="carousel">
      <div
        className="flex transition-transform duration-500"
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {slides.map((slide, slideIndex) => (
          <div
            key={slideIndex}
            className="w-full shrink-0"
            role="group"
            aria-roledescription="slide"
            aria-label={`${slideIndex + 1} de ${total}`}
            aria-hidden={slideIndex !== index}
          >
            {slide}
          </div>
        ))}
      </div>
      {controls && total > 1 ? (
        <>
          <button
            type="button"
            aria-label="Slide anterior"
            onClick={() => go(index - 1)}
            className="absolute top-1/2 left-2 inline-flex size-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border-0 bg-black/30 text-white transition-colors hover:bg-black/50 focus-visible:outline-2 focus-visible:outline-white"
          >
            ‹
          </button>
          <button
            type="button"
            aria-label="Próximo slide"
            onClick={() => go(index + 1)}
            className="absolute top-1/2 right-2 inline-flex size-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border-0 bg-black/30 text-white transition-colors hover:bg-black/50 focus-visible:outline-2 focus-visible:outline-white"
          >
            ›
          </button>
        </>
      ) : null}
      {indicators && total > 1 ? (
        <div className="absolute inset-x-0 bottom-2 flex justify-center gap-1.5">
          {slides.map((_, slideIndex) => (
            <button
              key={slideIndex}
              type="button"
              aria-label={slideLabels?.[slideIndex] ?? `Ir para o slide ${slideIndex + 1}`}
              aria-current={slideIndex === index}
              onClick={() => setIndex(slideIndex)}
              className={cn(
                "h-1.5 w-6 cursor-pointer rounded-full border-0 transition-opacity",
                slideIndex === index ? "bg-white opacity-100" : "bg-white opacity-50 hover:opacity-80",
              )}
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}
