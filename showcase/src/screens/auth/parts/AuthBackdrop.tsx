import { useId } from "react";
import { cn } from "@ds";

/** Opacidade do conjunto de cápsulas (no Paces é 0.2 sobre um gradiente saturado). */
const ART_OPACITY = 0.26;
const DOT_SPACING = 16;
const DOT_RADIUS = 1.3;
const DOT_OPACITY = 0.7;
const CAPSULE_WIDTH = 56;
const ART_DEFAULT_WIDTH = "w-150";

type CapsuleLine = { x1: number; y1: number; x2: number; y2: number };

/** Cápsulas diagonais do `auth-card-bg.svg`, redesenhadas em um viewBox de 600×560. */
const CAPSULES: readonly CapsuleLine[] = [
  { x1: 292, y1: 64, x2: 410, y2: 276 },
  { x1: 378, y1: -26, x2: 526, y2: 228 },
];

const BUBBLE = { cx: 449, cy: 339, r: 28 } as const;

type GradientStop = { offset: string; colorVar: string; opacity?: number };

/** Horizontal: teal (esquerda) → rosa (direita). */
const HORIZONTAL_STOPS: readonly GradientStop[] = [
  { offset: "0%", colorVar: "--color-ds-info" },
  { offset: "100%", colorVar: "--color-ds-danger" },
];

/** Vertical: some no topo e deixa as pontas inferiores lavanda. */
const VERTICAL_STOPS: readonly GradientStop[] = [
  { offset: "15%", colorVar: "--color-ds-secondary", opacity: 0 },
  { offset: "75%", colorVar: "--color-ds-secondary", opacity: 1 },
];

type ArtGradientProps = {
  id: string;
  stops: readonly GradientStop[];
  vertical?: boolean;
};

function ArtGradient({ id, stops, vertical = false }: ArtGradientProps) {
  return (
    <linearGradient
      id={id}
      gradientUnits="userSpaceOnUse"
      x1={vertical ? 0 : 280}
      y1={0}
      x2={vertical ? 0 : 560}
      y2={vertical ? 340 : 0}
    >
      {stops.map((stop) => (
        <stop
          key={`${stop.offset}-${stop.colorVar}`}
          offset={stop.offset}
          style={{ stopColor: `var(${stop.colorVar})`, stopOpacity: stop.opacity ?? 1 }}
        />
      ))}
    </linearGradient>
  );
}

/** Cápsulas + bolha pintadas com `paint` (gradiente ou padrão de pontos). */
function ArtShapes({ paint, opacity = 1 }: { paint: string; opacity?: number }) {
  return (
    <g opacity={opacity}>
      <g stroke={paint} strokeWidth={CAPSULE_WIDTH} strokeLinecap="round">
        {CAPSULES.map((capsule) => (
          <line key={`${capsule.x1}-${capsule.y1}`} {...capsule} />
        ))}
      </g>
      <circle {...BUBBLE} fill={paint} />
    </g>
  );
}

type AuthBackdropArtProps = {
  className?: string;
};

/** Ilustração decorativa (cápsulas com pontilhado) usada nos cantos das telas de auth. */
export function AuthBackdropArt({ className }: AuthBackdropArtProps) {
  const uid = useId();
  const horizontalId = `${uid}-h`;
  const verticalId = `${uid}-v`;
  const dotsId = `${uid}-dots`;

  return (
    <svg
      viewBox="0 0 600 560"
      fill="none"
      aria-hidden
      className={cn("h-auto max-w-none", className ?? ART_DEFAULT_WIDTH)}
    >
      <defs>
        <ArtGradient id={horizontalId} stops={HORIZONTAL_STOPS} />
        <ArtGradient id={verticalId} stops={VERTICAL_STOPS} vertical />
        <pattern id={dotsId} width={DOT_SPACING} height={DOT_SPACING} patternUnits="userSpaceOnUse">
          <circle cx={DOT_SPACING / 2} cy={DOT_SPACING / 2} r={DOT_RADIUS} fill="white" />
        </pattern>
      </defs>
      <g opacity={ART_OPACITY}>
        <ArtShapes paint={`url(#${horizontalId})`} />
        <ArtShapes paint={`url(#${verticalId})`} />
        <ArtShapes paint={`url(#${dotsId})`} opacity={DOT_OPACITY} />
      </g>
    </svg>
  );
}

type AuthBackdropProps = {
  /** `both` = cantos superior direito e inferior esquerdo (basic/card); `corner` = só topo direito (split). */
  placement?: "both" | "corner";
  cornerClassName?: string;
};

/** Camada absoluta com a arte nos cantos. Deve ficar dentro de um contêiner `relative overflow-hidden`. */
export function AuthBackdrop({ placement = "both", cornerClassName }: AuthBackdropProps) {
  return (
    <>
      <div className="pointer-events-none absolute right-0 top-0">
        <AuthBackdropArt className={cornerClassName} />
      </div>
      {placement === "both" ? (
        <div className="pointer-events-none absolute bottom-0 left-0 rotate-180">
          <AuthBackdropArt />
        </div>
      ) : null}
    </>
  );
}
