import type { ApexChartEventOpts, ApexOptions } from "apexcharts";
import { useMemo, useState } from "react";
import { Card, Select } from "@ds";
import {
  DYNAMIC_MODELS,
  dynamicQuarterSpec,
  dynamicYearSpec,
  yearResultsFor,
  type DynamicModel,
} from "@/data/charts-apex/columnDynamic";
import { role } from "@/data/charts-apex/types";
import { ChartView } from "./ChartView";

const DEFAULT_MODEL: DynamicModel = "iphone5";

function isDynamicModel(value: string): value is DynamicModel {
  return DYNAMIC_MODELS.some((model) => model.value === value);
}

type DynamicChartsProps = { model: DynamicModel };

/** Par de gráficos: barras anuais clicáveis e colunas trimestrais do que foi selecionado. */
function DynamicCharts({ model }: DynamicChartsProps) {
  const results = useMemo(() => yearResultsFor(model), [model]);
  const [selected, setSelected] = useState<number[]>([]);

  const yearSeries = useMemo(
    () => [{ data: results.map((result) => ({ x: result.year, y: result.total })) }],
    [results],
  );
  const yearOptions = useMemo<ApexOptions>(
    () => ({
      colors: results.map((result) => role(result.role)),
      chart: {
        events: {
          dataPointSelection: (_event: MouseEvent, _chart?: unknown, config?: ApexChartEventOpts) => {
            const selectedPoints: number[][] = config?.w.globals.selectedDataPoints ?? [];
            setSelected([...(selectedPoints[0] ?? [])]);
          },
        },
      },
    }),
    [results],
  );

  const picked = selected.flatMap((index) => {
    const result = results[index];
    return result ? [result] : [];
  });
  const quarterSeries = picked.length
    ? picked.map((result) => ({ name: result.year, data: result.quarters }))
    : [{ data: [] }];
  const quarterOptions = useMemo<ApexOptions>(
    () => ({ colors: picked.map((result) => role(result.role)) }),
    // `picked` é derivado de `results` e `selected`.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [results, selected],
  );

  return (
    <div dir="ltr" className="grid grid-cols-1 gap-5 md:grid-cols-2">
      <ChartView spec={dynamicYearSpec} series={yearSeries} options={yearOptions} />
      <ChartView spec={dynamicQuarterSpec} series={quarterSeries} options={quarterOptions} />
    </div>
  );
}

/** "Dynamic Loaded Chart": o seletor de modelo troca os dados dos dois gráficos. */
export function DynamicColumnCard() {
  const [model, setModel] = useState<DynamicModel>(DEFAULT_MODEL);

  return (
    <Card
      title="Dynamic Loaded Chart"
      actions={
        <Select
          size="sm"
          aria-label="Model"
          value={model}
          options={DYNAMIC_MODELS.map(({ value, label }) => ({ value, label }))}
          onValueChange={(value) => {
            if (isDynamicModel(value)) setModel(value);
          }}
        />
      }
    >
      <DynamicCharts key={model} model={model} />
    </Card>
  );
}
