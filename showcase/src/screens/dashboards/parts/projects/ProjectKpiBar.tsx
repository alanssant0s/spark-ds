import { useEffect, useState } from "react";
import { Button, Card } from "@ds";
import { cn } from "@ds/lib/cn";
import { PROJECT_KPIS, TRACKER_INITIAL_SECONDS } from "@/data/dashboards/projects";
import { IconCircle } from "../IconCircle";
import { KpiStripCell, STRIP_CELL_CLASS, STRIP_LABEL_CLASS } from "../KpiStripCell";

const SECONDS_PER_HOUR = 3600;
const SECONDS_PER_MINUTE = 60;
const TICK_MS = 1000;
const CLOCK_DIGITS = 2;

const pad = (value: number): string => String(value).padStart(CLOCK_DIGITS, "0");

function formatClock(totalSeconds: number): string {
  const hours = Math.floor(totalSeconds / SECONDS_PER_HOUR);
  const minutes = Math.floor((totalSeconds % SECONDS_PER_HOUR) / SECONDS_PER_MINUTE);
  return `${pad(hours)}:${pad(minutes)}:${pad(totalSeconds % SECONDS_PER_MINUTE)}`;
}

/** Cronômetro "Today's Hours": só avança depois do clique em Start Tracker. */
function TrackerCell() {
  const [seconds, setSeconds] = useState(TRACKER_INITIAL_SECONDS);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return undefined;
    const timer = window.setInterval(() => setSeconds((current) => current + 1), TICK_MS);
    return () => window.clearInterval(timer);
  }, [running]);

  return (
    <div className={STRIP_CELL_CLASS}>
      <h5 className={STRIP_LABEL_CLASS}>Today&apos;s Hours</h5>
      <div className="my-5 flex items-center justify-center gap-2.5">
        <IconCircle icon="tabler:clock" tone="info" size="sm" />
        <h3 className="font-ds-secondary text-xl leading-normal font-bold text-ds-ink">{formatClock(seconds)}</h3>
      </div>
      <Button
        size="sm"
        className={cn("w-full", running ? "bg-ds-danger hover:bg-ds-danger" : "bg-ds-info hover:bg-ds-info")}
        onClick={() => setRunning((current) => !current)}
      >
        {running ? "Stop Tracker" : "Start Tracker"}
      </Button>
    </div>
  );
}

/** Faixa com os quatro indicadores e o cronômetro do dia. */
export function ProjectKpiBar() {
  return (
    <Card flush>
      <div className="grid grid-cols-2 items-center justify-center divide-dashed divide-ds-hairline md:grid-cols-3 xl:grid-cols-5 xl:divide-x">
        {PROJECT_KPIS.map((kpi) => (
          <KpiStripCell key={kpi.id} kpi={kpi} />
        ))}
        <TrackerCell />
      </div>
    </Card>
  );
}
