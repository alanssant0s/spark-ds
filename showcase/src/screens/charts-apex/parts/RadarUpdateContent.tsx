import { useState } from "react";
import { Button } from "@ds";
import { RADAR_UPDATES } from "@/data/charts-apex/chartUpdates";
import type { ChartSpec } from "@/data/charts-apex/types";
import { ChartView } from "./ChartView";
import { ToolbarButtons } from "./ToolbarButtons";

/** "Radar – Multiple Series": o botão "Update" avança pelos conjuntos fixos de valores. */
export function RadarUpdateContent({ spec }: { spec: ChartSpec }) {
  const [step, setStep] = useState(0);
  // Passo 0 = série original; a partir do primeiro clique, os conjuntos de `RADAR_UPDATES`.
  const series = step === 0 ? undefined : RADAR_UPDATES[(step - 1) % RADAR_UPDATES.length]?.map((entry) => ({ ...entry }));

  return (
    <>
      <ChartView spec={spec} series={series} />
      <ToolbarButtons centered>
        <Button size="sm" onClick={() => setStep(step + 1)}>Update</Button>
      </ToolbarButtons>
    </>
  );
}
