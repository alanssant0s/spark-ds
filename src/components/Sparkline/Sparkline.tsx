import { cn } from "../../lib/cn";

export type SparklineProps = {
  values: number[];
  className?: string;
  tone?: "primary" | "success" | "danger" | "muted";
};

const stroke: Record<NonNullable<SparklineProps["tone"]>, string> = {
  primary: "#0066cc",
  success: "#28c840",
  danger: "#cc3d3d",
  muted: "#7a7a7a",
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
      className={cn("h-9 w-full", className)}
      aria-hidden
    >
      <polyline
        fill={`${stroke[tone]}22`}
        stroke="none"
        points={area}
      />
      <polyline
        fill="none"
        stroke={stroke[tone]}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={points}
      />
    </svg>
  );
}
