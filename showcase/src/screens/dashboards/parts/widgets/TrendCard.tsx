import { Badge, Card } from "@ds";
import type { TrendCardData, TrendChart } from "@/data/dashboards/widgetsCharts";
import {
  TREND_CHART_HEIGHT,
  buildTrendAreaWarning,
  buildTrendBarsPrimary,
  buildTrendBarsSecondary,
  buildTrendLineDanger,
} from "../../charts/widgetsCharts";
import { SparkChart, type SparkChartBuilder } from "../SparkChart";

type ChartSpec = { type: "bar" | "line" | "area"; build: SparkChartBuilder };

const CHART_SPEC: Record<TrendChart, ChartSpec> = {
  "bars-primary": { type: "bar", build: buildTrendBarsPrimary },
  "line-danger": { type: "line", build: buildTrendLineDanger },
  "bars-secondary": { type: "bar", build: buildTrendBarsSecondary },
  "area-warning": { type: "area", build: buildTrendAreaWarning },
};

/** Cartão de tendência: valor trimestral e miniatura (barras, linha ou área). */
export function TrendCard({ card }: { card: TrendCardData }) {
  const spec = CHART_SPEC[card.chart];
  const figure = (
    <div className="w-1/2">
      <SparkChart type={spec.type} series={[{ name: card.title, data: card.series }]} height={TREND_CHART_HEIGHT} build={spec.build} />
    </div>
  );
  const summary = (
    <div className={card.chartFirst ? "text-end" : undefined}>
      <h3 className="mb-1 font-ds-text text-ds-display-md font-normal text-ds-ink">{card.value}</h3>
      <p className="font-ds-text text-ds-caption text-ds-ink-muted-48">{card.caption}</p>
    </div>
  );
  return (
    <Card className="h-full" title={card.title} actions={<Badge tone={card.badge.tone}>{card.badge.text}</Badge>}>
      <div className="flex items-center justify-between gap-3">
        {card.chartFirst ? figure : summary}
        {card.chartFirst ? summary : figure}
      </div>
    </Card>
  );
}
