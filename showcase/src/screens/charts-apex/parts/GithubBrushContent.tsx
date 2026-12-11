import { LumenMark } from "@ds";
import type { ChartSpec } from "@/data/charts-apex/types";
import { ChartView } from "./ChartView";

type GithubBrushProps = {
  /** Gráfico de seleção (brush), exibido no topo. */
  brush: ChartSpec;
  /** Gráfico principal, que segue a seleção. */
  main: ChartSpec;
};

/**
 * "Selection - Github Style". O gráfico principal vem primeiro no DOM para existir quando o
 * brush procurar o alvo; `order-*` mantém a ordem visual do original (brush, marca, principal).
 */
export function GithubBrushContent({ brush, main }: GithubBrushProps) {
  return (
    <div className="flex flex-col">
      <div className="order-3">
        <ChartView spec={main} />
      </div>
      <div className="order-1">
        <ChartView spec={brush} />
      </div>
      <div className="order-2 flex items-center justify-center gap-2 pb-1 pt-2">
        <LumenMark className="size-8" />
        <span className="font-ds-text text-ds-body font-bold text-ds-ink-muted-48">Spark</span>
      </div>
    </div>
  );
}
