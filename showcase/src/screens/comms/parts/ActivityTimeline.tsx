import type { TicketActivity } from "@/data/comms/tickets";

const DOT_CLASS: Record<TicketActivity["tone"], string> = {
  primary: "bg-ds-primary",
  secondary: "bg-ds-secondary",
  info: "bg-ds-info",
  success: "bg-ds-success",
  warning: "bg-ds-warning",
  danger: "bg-ds-danger",
  dark: "bg-ds-surface-black",
};

/** Linha do tempo com horário à esquerda, marcador e conector tracejado. */
export function ActivityTimeline({ items }: { items: readonly TicketActivity[] }) {
  return (
    <ol>
      {items.map((item, index) => {
        const isFirst = index === 0;
        const isLast = index === items.length - 1;
        return (
          <li key={item.id} className="flex gap-x-5">
            <div className="w-15 shrink-0 text-end text-ds-ink-muted-48 md:w-25">{item.when}</div>
            <div className="relative -ms-px flex flex-col items-center">
              {isLast ? null : (
                <span aria-hidden className={["absolute bottom-0 w-px border-e border-dashed border-ds-hairline", isFirst ? "top-3" : "top-0"].join(" ")} />
              )}
              <span aria-hidden className={["relative z-10 mt-1 size-3.25 rounded-full", DOT_CLASS[item.tone]].join(" ")} />
            </div>
            <div className="min-w-0 flex-1 pb-7.5">
              <h5 className="mb-1.25 text-ds-body text-ds-ink">{item.title}</h5>
              <p className="mb-1.25 text-ds-ink-muted-48">{item.description}</p>
              <span className="font-semibold text-ds-primary">By {item.author}</span>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
