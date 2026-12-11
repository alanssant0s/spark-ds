import { useState } from "react";
import { Button } from "@ds";
import {
  DONUT_ADDED_VALUES,
  DONUT_INITIAL,
  DONUT_MIN_SLICES,
  DONUT_RANDOMIZED,
} from "@/data/charts-apex/chartUpdates";
import type { ChartSpec } from "@/data/charts-apex/types";
import { ChartView } from "./ChartView";
import { ToolbarButtons } from "./ToolbarButtons";

/** "Donut Update": RANDOMIZE / ADD / REMOVE / RESET trocam as fatias com valores fixos em rodízio. */
export function DonutUpdateContent({ spec }: { spec: ChartSpec }) {
  const [series, setSeries] = useState<number[]>([...DONUT_INITIAL]);
  const [randomizeStep, setRandomizeStep] = useState(0);
  const [addStep, setAddStep] = useState(0);

  const randomize = () => {
    const next = DONUT_RANDOMIZED[randomizeStep % DONUT_RANDOMIZED.length] ?? DONUT_INITIAL;
    // Mantém a quantidade atual de fatias, preenchendo com os valores do ciclo.
    setSeries(series.map((_, index) => next[index % next.length] ?? 0));
    setRandomizeStep(randomizeStep + 1);
  };
  const add = () => {
    setSeries([...series, DONUT_ADDED_VALUES[addStep % DONUT_ADDED_VALUES.length] ?? 0]);
    setAddStep(addStep + 1);
  };
  const remove = () => {
    if (series.length > DONUT_MIN_SLICES) setSeries(series.slice(0, -1));
  };
  const reset = () => setSeries([...DONUT_INITIAL]);

  return (
    <>
      <ChartView spec={spec} series={series} />
      <ToolbarButtons centered>
        <Button size="sm" onClick={randomize}>RANDOMIZE</Button>
        <Button size="sm" onClick={add}>ADD</Button>
        <Button size="sm" onClick={remove}>REMOVE</Button>
        <Button size="sm" onClick={reset}>RESET</Button>
      </ToolbarButtons>
    </>
  );
}
