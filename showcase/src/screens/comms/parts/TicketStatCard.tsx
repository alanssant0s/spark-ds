import { Card } from "@ds";
import { Icon } from "@/components/Icon";
import type { TicketStat } from "@/data/comms/tickets";
import { TEXT_2XS_CLASS } from "./typography";
import { TONE_TEXT_CLASS } from "./UserAvatar";

/** Card de métrica da lista de tickets: ícone em círculo, valor, variação com seta e rótulo. */
export function TicketStatCard({ stat }: { stat: TicketStat }) {
  return (
    <Card>
      <div className="flex items-start gap-5">
        <span className="flex size-11 shrink-0 items-center justify-center rounded-ds-full bg-ds-primary/15">
          <Icon name={stat.icon} className="text-xl text-ds-primary" />
        </span>
        <div className="grow">
          <div className="mb-2.5 flex items-center justify-between">
            <h3 className="text-lg">
              {stat.value}
              {stat.unit ? (
                <>
                  {" "}
                  <small className={TEXT_2XS_CLASS}>{stat.unit}</small>
                </>
              ) : null}
            </h3>
            <div>
              {stat.delta}
              {stat.deltaArrow ? (
                <>
                  {" "}
                  <Icon name={stat.deltaArrow.direction === "up" ? "tabler:arrow-up" : "tabler:arrow-down"} className={TONE_TEXT_CLASS[stat.deltaArrow.tone]} />
                </>
              ) : null}
            </div>
          </div>
          <p className="text-sm text-ds-ink-muted-48">
            <span>{stat.label}</span>
          </p>
        </div>
      </div>
    </Card>
  );
}
