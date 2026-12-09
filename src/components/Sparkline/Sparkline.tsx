import { cn } from "../../lib/cn";

export type SparklineProps = {
  values: number[];
  className?: string;
  tone?: "primary" | "success" | "danger" | "muted";
};

const toneClass: Record<NonNullable<SparklineProps["tone"]>, string> = {
  primary: "text-ds-primary",
  success: "text-[#28c840]",
  danger: "text-[#cc3d3d]",
  muted: "text-ds-ink-muted-48",
};

export function Sparkline({ values, className, tone = "primary" }: SparklineProps) {
  if (values.length < 2) return null;

  const width = 120;
  const height = 36;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min || 1;

  const points = values
    .map((value, index) => {
      const x = (index / (values.length - 1)) * width;
      const y = height - ((value - min) / range) * (height - 4) - 2;
      return `${x},${y}`;
    })
    .join(" ");

  const area = `0,${height} ${points} ${width},${height}`;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className={cn("h-9 w-full", toneClass[tone], className)}
      aria-hidden
    >
      <polyline fill="currentColor" fillOpacity={0.12} stroke="none" points={area} />
      <polyline
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={points}
      />
    </svg>
  );
}
