import type { DropHandlers } from "./useDragAndDrop";
import { Icon } from "@/components/Icon";
import { cn } from "@ds/lib/cn";
import type { ReactNode } from "react";

export type KanbanColumnProps = {
  title: string;
  count: number;
  /** Realça a coluna enquanto um cartão é arrastado sobre ela. */
  isOver: boolean;
  dropHandlers: DropHandlers;
  onAdd: () => void;
  children: ReactNode;
};

/** Altura da lista de cartões: viewport menos topbar, cabeçalhos do card e rodapé (rolagem interna, como no tema). */
const LIST_HEIGHT = "h-[calc(100vh-332px)] min-h-48";

/** Coluna do quadro: cabeçalho com contador e botão "+", e a lista de cartões como alvo de soltura. */
export function KanbanColumn({ title, count, isOver, dropHandlers, onAdd, children }: KanbanColumnProps) {
  return (
    <section
      aria-label={`${title} column`}
      {...dropHandlers}
      className={cn(
        "flex w-84 shrink-0 flex-col border-e border-dashed border-ds-hairline transition-colors",
        isOver && "bg-ds-primary-soft",
      )}
    >
      <header className="flex items-center justify-between px-5 py-2.5">
        <h5 className="text-ds-body text-ds-ink">
          {`${title} (${count})`}
        </h5>
        <button
          type="button"
          aria-label={`Add task to ${title}`}
          onClick={onAdd}
          className="inline-flex size-7.75 items-center justify-center rounded-ds-full bg-ds-primary text-ds-on-primary hover:bg-ds-primary-focus focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ds-primary-focus"
        >
          <Icon name="tabler:plus" className="size-3.5" />
        </button>
      </header>
      <ul className={cn("flex flex-col gap-2.5 overflow-y-auto px-3 pb-3", LIST_HEIGHT)}>{children}</ul>
    </section>
  );
}
