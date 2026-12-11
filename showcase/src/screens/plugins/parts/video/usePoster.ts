import { useEffect, useState } from "react";
import { POSTER_SIZE } from "@/data/plugins/videoPlayer";

const FALLBACK_COLOR = "gray";

const tokenColor = (name: string): string =>
  getComputedStyle(document.documentElement).getPropertyValue(name).trim() || FALLBACK_COLOR;

/** Fatores (0-1) do cenário desenhado no poster, relativos à tela. */
const SUN = { x: 0.72, y: 0.38, radius: 0.1 } as const;
const RIDGES = [
  { base: 0.78, peaks: [0, 0.22, 0.4, 0.62, 0.85, 1], heights: [0.62, 0.5, 0.66, 0.48, 0.6, 0.55], alpha: 0.45 },
  { base: 0.9, peaks: [0, 0.3, 0.55, 0.8, 1], heights: [0.78, 0.68, 0.8, 0.7, 0.76], alpha: 0.85 },
] as const;

/**
 * Gera o poster do vídeo em um `<canvas>` local (sem imagem externa) usando as
 * cores de marca atuais, e devolve como data URL.
 */
export function usePoster(): string | undefined {
  const [poster, setPoster] = useState<string>();

  useEffect(() => {
    const canvas = document.createElement("canvas");
    const { width, height } = POSTER_SIZE;
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext("2d");
    if (!context) return;

    const gradient = context.createLinearGradient(0, 0, width, height);
    gradient.addColorStop(0, tokenColor("--color-ds-ink"));
    gradient.addColorStop(1, tokenColor("--color-ds-secondary"));
    context.fillStyle = gradient;
    context.fillRect(0, 0, width, height);

    context.fillStyle = tokenColor("--color-ds-warning");
    context.beginPath();
    context.arc(width * SUN.x, height * SUN.y, height * SUN.radius, 0, Math.PI * 2);
    context.fill();

    context.fillStyle = tokenColor("--color-ds-primary");
    RIDGES.forEach((ridge) => {
      context.globalAlpha = ridge.alpha;
      context.beginPath();
      context.moveTo(0, height);
      ridge.peaks.forEach((x, index) => context.lineTo(width * x, height * ridge.heights[index]));
      context.lineTo(width, height);
      context.closePath();
      context.fill();
    });
    context.globalAlpha = 1;

    setPoster(canvas.toDataURL("image/png"));
  }, []);

  return poster;
}
