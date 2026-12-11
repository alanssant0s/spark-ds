import type { ReactNode } from "react";
import { cn } from "../../lib/cn";

export type ListGroupItem = {
  id: string;
  content: ReactNode;
  /** Conteúdo à direita (badge, contador, ação). */
  trailing?: ReactNode;
  active?: boolean;
  disabled?: boolean;
  onSelect?: () => void;
};

export type ListGroupProps = {
  items: ListGroupItem[];
  /** Sem borda externa nem cantos arredondados. */
  flush?: boolean;
  numbered?: boolean;
  className?: string;
};

/** Lista com divisores. Itens com `onSelect` viram botões. */
export function ListGroup({ items, flush = false, numbered = false, className }: ListGroupProps) {
  const Tag = numbered ? "ol" : "ul";
  return (
    <Tag
      className={cn(
        "m-0 list-none overflow-hidden p-0",
        !flush && "rounded-ds-md border border-ds-hairline",
        className,
      )}
    >
      {items.map((item, index) => {
        const rowClass = cn(
          "flex w-full items-center justify-between gap-3 border-0 px-4 py-2.5 text-left font-ds-text text-ds-body transition-colors",
          index > 0 && "border-t border-solid border-ds-hairline",
          item.active
            ? "bg-ds-primary text-ds-on-primary"
            : "bg-ds-canvas text-ds-ink-muted-80",
          item.disabled && "cursor-not-allowed opacity-50",
          item.onSelect && !item.disabled && !item.active && "cursor-pointer hover:bg-ds-surface-pearl hover:text-ds-ink",
        );
        const label = (
          <>
            <span className="min-w-0 flex-1">
              {numbered ? <span className="mr-2 text-ds-ink-muted-48">{index + 1}.</span> : null}
              {item.content}
            </span>
            {item.trailing}
          </>
        );
        return (
          <li key={item.id} aria-current={item.active ? "true" : undefined}>
            {item.onSelect ? (
              <button type="button" disabled={item.disabled} onClick={item.onSelect} className={rowClass}>
                {label}
              </button>
            ) : (
              <div className={rowClass}>{label}</div>
            )}
          </li>
        );
      })}
    </Tag>
  );
}
