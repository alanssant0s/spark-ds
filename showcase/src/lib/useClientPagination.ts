import { useMemo, useState } from "react";

export type ClientPagination<T> = {
  page: number;
  setPage: (page: number) => void;
  totalPages: number;
  total: number;
  /** Linhas da página atual. */
  pageRows: T[];
  /** Texto "Showing 1 to 10 of 13 records". */
  summary: string;
};

/** Paginação em memória para as tabelas de exemplo. */
export function useClientPagination<T>(rows: T[], pageSize: number): ClientPagination<T> {
  const [requestedPage, setPage] = useState(1);
  const total = rows.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const page = Math.min(requestedPage, totalPages);

  return useMemo(() => {
    const start = (page - 1) * pageSize;
    const pageRows = rows.slice(start, start + pageSize);
    const from = total === 0 ? 0 : start + 1;
    const to = start + pageRows.length;
    return {
      page,
      setPage,
      totalPages,
      total,
      pageRows,
      summary: `Showing ${from} to ${to} of ${total} records`,
    };
  }, [rows, page, pageSize, total, totalPages]);
}
