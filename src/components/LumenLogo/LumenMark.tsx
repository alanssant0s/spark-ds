import { useId, type SVGProps } from "react";

/** Brand colors, taken from the Paces theme the Spark shell is built on. */
const SPARK_AMBER = "#f9bf59";
const SPARK_PINK = "#f7577e";

/** Lightning bolt, centered in the 64x64 viewBox. */
const SPARK_BOLT_PATH = "M37 9 17 36h13l-3 19 20-28H34Z";
/** Same-color stroke rounds the bolt corners. */
const SPARK_BOLT_STROKE_WIDTH = 3;

const SPARK_TILE_SIZE = 64;
const SPARK_TILE_RADIUS = 16;

/**
 * The tile adapts to the surface it sits on via `--ds-logo-tile`
 * (see globals.css): solid dark on light surfaces, translucent white on dark ones.
 */
const SPARK_TILE_FILL = "var(--ds-logo-tile, #1e1f27)";

export type LumenMarkProps = SVGProps<SVGSVGElement> & {
  /** `brand` = surface-aware tile + gradient bolt; `mono` = bolt in currentColor */
  variant?: "brand" | "mono";
};

export type SparkMarkProps = LumenMarkProps;

export function LumenMark({
  variant = "brand",
  className,
  ...props
}: LumenMarkProps) {
  const gradientId = `spark-bolt-${useId().replace(/:/g, "")}`;
  const mono = variant === "mono";
  const boltPaint = mono ? "currentColor" : `url(#${gradientId})`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      fill="none"
      role="img"
      aria-label="Spark DS"
      className={className}
      {...props}
    >
      {mono ? null : (
        <>
          <defs>
            <linearGradient id={gradientId} x1="0.2" y1="0" x2="0.8" y2="1">
              <stop offset="0" stopColor={SPARK_AMBER} />
              <stop offset="1" stopColor={SPARK_PINK} />
            </linearGradient>
          </defs>
          <rect
            width={SPARK_TILE_SIZE}
            height={SPARK_TILE_SIZE}
            rx={SPARK_TILE_RADIUS}
            style={{ fill: SPARK_TILE_FILL }}
          />
        </>
      )}
      <path
        d={SPARK_BOLT_PATH}
        fill={boltPaint}
        stroke={boltPaint}
        strokeWidth={SPARK_BOLT_STROKE_WIDTH}
        strokeLinejoin="round"
      />
    </svg>
  );
}

export const SparkMark = LumenMark;
