import { Card } from "@ds";
import { cn } from "@ds/lib/cn";
import { LEAD_COUNTERS } from "@/data/crm/kpis";
import { TONE_TEXT } from "./tone";

/** Separa "469.20 k" em número e sufixo para renderizar o número isolado, como no Paces. */
function splitUnit(value: string): { amount: string; unit: string } {
  const [amount = "", ...rest] = value.split(" ");
  return { amount, unit: rest.join(" ") };
}

/** Faixa de seis contadores centralizados no topo de Leads. */
export function LeadCounters() {
  return (
    <div className="mb-1.25 grid grid-cols-1 gap-1.25 md:grid-cols-3 lg:grid-cols-6">
      {LEAD_COUNTERS.map((counter) => {
        const { amount, unit } = splitUnit(counter.value);
        const toneClass = counter.tone === "neutral" ? null : TONE_TEXT[counter.tone];
        return (
          <Card key={counter.label}>
            <div className="text-center">
              <p className={cn("mb-1.25", toneClass ?? "text-ds-ink-muted-48")}>{counter.label}</p>
              <h4 className={cn("text-lg", toneClass)}>
                <span>{amount}</span>
                {unit ? ` ${unit}` : null}
              </h4>
            </div>
          </Card>
        );
      })}
    </div>
  );
}
