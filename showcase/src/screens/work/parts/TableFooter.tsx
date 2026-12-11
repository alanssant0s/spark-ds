import { cn } from "@ds/lib/cn";
import { TablePager, type TablePagerProps } from "./TablePager";

export type TableFooterProps = TablePagerProps & {
  /**
   * Dentro do `footer` do `Table` do DS, que já traz borda e padding 20/12:
   * completa só os 3px verticais que faltam para os 15px do `card-footer` do tema.
   */
  embedded?: boolean;
  /** Texto "Showing 1 to 8 of 10 issues"; os números saem em negrito, como no tema. */
  summary: string;
};

/** Rodapé de card com tabela: resumo à esquerda e paginação à direita (`card-footer` do Spark). */
const NUMBER_PATTERN = /(\d+)/;

export function TableFooter({ summary, embedded = false, ...pager }: TableFooterProps) {
  return (
    <div className={cn("flex flex-wrap items-center justify-between gap-3", embedded ? "py-0.75" : "border-t border-ds-surface-pearl px-5 py-3.75")}>
      <p className="font-ds-text text-ds-caption text-ds-ink-muted-48">
        {summary.split(NUMBER_PATTERN).map((part, index) =>
          index % 2 === 1 ? (
            <span key={index} className="font-semibold">
              {part}
            </span>
          ) : (
            part
          ),
        )}
      </p>
      <TablePager {...pager} />
    </div>
  );
}
