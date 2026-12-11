import { useEffect, useState } from "react";
import { Card } from "@ds";
import { Icon } from "@/components/Icon";

const CLOCK_TICK_MS = 1000;
/** Largura da ilustração (110px no Paces). */
const ILLUSTRATION_WIDTH = 110;
const DATE_FORMAT: Intl.DateTimeFormatOptions = { day: "numeric", month: "short", year: "numeric" };

/** Relógio que só começa depois da montagem, para a renderização inicial ser determinística. */
function useClock(): Date | null {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const timer = window.setInterval(() => setNow(new Date()), CLOCK_TICK_MS);
    return () => window.clearInterval(timer);
  }, []);
  return now;
}

export type WelcomeCardProps = {
  greeting?: string;
  name: string;
};

/** Cartão "Good Day, Miguel Alves!" com data e relógio ao vivo. */
export function WelcomeCard({ greeting = "Good Day,", name }: WelcomeCardProps) {
  const now = useClock();
  return (
    <Card className="h-full" flush bodyClassName="flex flex-col">
      <div className="flex items-center justify-between px-5 pt-5 pb-3.25">
        <h3 className="mb-2 overflow-hidden font-ds-secondary text-xl leading-normal font-normal text-[color:var(--color-ds-body)]">
          <span className="text-sm leading-normal font-medium text-ds-ink-muted-48 uppercase">{greeting}</span>
          <br />
          <b className="font-semibold">{name}</b>
        </h3>
        <div className="min-w-0 text-end">
          <img
            src={`${import.meta.env.BASE_URL}images/svg/email-campaign.svg`}
            alt=""
            width={ILLUSTRATION_WIDTH}
            className="hidden xl:block"
          />
        </div>
      </div>
      <div className="flex flex-1 items-center bg-ds-surface-pearl/50 p-2.5">
        <p className="flex w-full items-center justify-between font-ds-text whitespace-nowrap text-[color:var(--color-ds-body)]">
          <span className="flex items-center gap-1.25">
            <Icon name="tabler:calendar" className="size-4" />
            <span className="ms-1">{now ? now.toLocaleDateString("en-US", DATE_FORMAT) : "—"}</span>
          </span>
          <span className="flex items-center gap-1.25">
            <Icon name="tabler:clock" className="size-4" />
            <span className="font-semibold">{now ? now.toLocaleTimeString() : "—"}</span>
          </span>
        </p>
      </div>
    </Card>
  );
}
