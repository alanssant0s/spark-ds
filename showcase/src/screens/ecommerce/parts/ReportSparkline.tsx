import { useMemo } from "react";
import { ApexChart } from "@/components/charts/ApexChart";
import type { ChartPalette } from "@/components/charts/useDocumentPalette";
import { seededSeries } from "@/data/ecommerce/sparkline";

export type SparklineKind = "bar" | "line";

const SPARKLINE_HEIGHT = 30;
const SPARKLINE_LINE_WIDTH = 2;
const SPARKLINE_BAR_RADIUS = 2;

/** Miniatura sem eixos: barras ou linha, com série estável derivada do identificador. */
export function ReportSparkline({ seed, kind }: { seed: string; kind: SparklineKind }) {
  const series = useMemo(() => [{ data: seededSeries(seed) }], [seed]);
  const options = useMemo(
    () => ({
      chart: { sparkline: { enabled: true } },
      stroke: { width: kind === "line" ? SPARKLINE_LINE_WIDTH : 0, curve: "smooth" as const },
      plotOptions: { bar: { columnWidth: "50%", borderRadius: SPARKLINE_BAR_RADIUS } },
      tooltip: { enabled: false },
    }),
    [kind],
  );
  const buildOptions = useMemo(() => (palette: ChartPalette) => ({ colors: [palette.primary] }), []);

  return (
    <div className="w-24" aria-hidden>
      <ApexChart type={kind === "bar" ? "bar" : "line"} series={series} options={options} buildOptions={buildOptions} height={SPARKLINE_HEIGHT} />
    </div>
  );
}
