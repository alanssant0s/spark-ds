export type PaginationSummaryProps = {
  page: number;
  pageSize: number;
  total: number;
  /** Plural exibido depois do total (`Deals`, `Proposals`...). */
  noun: string;
};

/** "Showing **1** to **8** of **11** Deals": números em semibold, resto em `ink-muted-48` (`text-default-400` do Spark). */
export function PaginationSummary({ page, pageSize, total, noun }: PaginationSummaryProps) {
  const from = total === 0 ? 0 : (page - 1) * pageSize + 1;
  const to = Math.min(page * pageSize, total);

  return (
    <div className="font-ds-text text-sm text-ds-ink-muted-48">
      Showing <span className="font-semibold">{from}</span> to <span className="font-semibold">{to}</span> of{" "}
      <span className="font-semibold">{total}</span> {noun}
    </div>
  );
}
