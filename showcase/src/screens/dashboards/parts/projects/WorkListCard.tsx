import { useMemo, useState, type ReactNode } from "react";
import { Card, Pagination, Select, TextField } from "@ds";
import { Icon } from "@/components/Icon";
import { ROW_MENU, WORK_LIST_DEFAULT_PAGE_SIZE, WORK_LIST_PAGE_SIZES } from "@/data/dashboards/projects";
import { useClientPagination } from "@/lib/useClientPagination";
import { CardMenu } from "../CardMenu";

const PAGE_SIZE_OPTIONS = WORK_LIST_PAGE_SIZES.map((size) => ({ value: String(size), label: `${size} rows` }));

export type WorkListCardProps<T> = {
  title: string;
  rows: T[];
  rowKey: (row: T) => string;
  /** Texto usado pela busca. */
  searchText: (row: T) => string;
  /** Faixa de resumo ("31 Active projects out of 958"). */
  summary: ReactNode;
  /** Unidade do rodapé: "projects" / "tasks". */
  unit: string;
  renderRow: (row: T) => ReactNode;
};

/** Cartão de lista com busca, linhas por página, faixa de resumo e linhas customizáveis (Ongoing Projects / Tasks). */
export function WorkListCard<T>({ title, rows, rowKey, searchText, summary, unit, renderRow }: WorkListCardProps<T>) {
  const [query, setQuery] = useState("");
  const [pageSize, setPageSize] = useState(WORK_LIST_DEFAULT_PAGE_SIZE);

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return needle ? rows.filter((row) => searchText(row).toLowerCase().includes(needle)) : rows;
  }, [rows, query, searchText]);
  const pagination = useClientPagination(filtered, pageSize);

  return (
    <Card
      className="h-full"
      title={title}
      flush
      actions={
        <>
          <TextField
            size="sm"
            value={query}
            placeholder="Search project..."
            aria-label={`Search ${title}`}
            leading={<Icon name="tabler:search" className="size-4" />}
            className="w-44"
            onChange={(event) => {
              setQuery(event.target.value);
              pagination.setPage(1);
            }}
          />
          <Select
            size="sm"
            aria-label="Rows per page"
            options={PAGE_SIZE_OPTIONS}
            value={String(pageSize)}
            onValueChange={(value) => {
              setPageSize(Number(value));
              pagination.setPage(1);
            }}
            className="w-28"
          />
        </>
      }
    >
      <p className="border-y border-dashed border-ds-hairline bg-ds-canvas-parchment/40 p-2.5 text-center font-ds-text text-ds-caption text-ds-ink">
        {summary}
      </p>
      <ul className="m-0 list-none p-0">
        {pagination.pageRows.map((row) => (
          <li
            key={rowKey(row)}
            className="flex items-center gap-5 overflow-x-auto border-b border-ds-hairline px-5 py-3 whitespace-nowrap"
          >
            {renderRow(row)}
            <div className="ms-auto shrink-0">
              <CardMenu items={ROW_MENU} label={`${title} row options`} />
            </div>
          </li>
        ))}
      </ul>
      <div className="p-2.5">
        <Pagination
          variant="pager"
          page={pagination.page}
          totalPages={pagination.totalPages}
          summary={pagination.summary.replace("records", unit)}
          onPageChange={pagination.setPage}
        />
      </div>
    </Card>
  );
}
