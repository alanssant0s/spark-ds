import { useDeferredValue, useMemo, useState } from "react";
import { Card, Pagination, SearchInput, cn } from "@ds";
import { Icon } from "@/components/Icon";
import { useClientPagination } from "@/lib/useClientPagination";
import { useCopyToClipboard } from "./useCopyToClipboard";

/** Ícones por página: mantém o DOM leve mesmo com milhares de ícones no conjunto. */
export const ICON_PAGE_SIZE = 200;

export type IconCatalogProps = {
  /** Prefixo Iconify do conjunto (`tabler`, `lucide`, `ri`, `solar`). */
  prefix: string;
  /** Nomes sem prefixo, já filtrados e ordenados. */
  names: readonly string[];
};

/** Catálogo pesquisável e paginado; clicar em um ícone copia `prefixo:nome`. */
export function IconCatalog({ prefix, names }: IconCatalogProps) {
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);
  const { copied, copy } = useCopyToClipboard();

  const filtered = useMemo(() => {
    const needle = deferredQuery.trim().toLowerCase();
    return needle ? names.filter((name) => name.includes(needle)) : [...names];
  }, [names, deferredQuery]);

  const { page, setPage, totalPages, pageRows, total } = useClientPagination(filtered, ICON_PAGE_SIZE);
  const from = total === 0 ? 0 : (page - 1) * ICON_PAGE_SIZE + 1;
  const to = (page - 1) * ICON_PAGE_SIZE + pageRows.length;

  return (
    <Card
      flush
      title="Browse all icons"
      description={`Click an icon to copy its name (${prefix}:icon-name).`}
      actions={
        <div className="w-57.5">
          <SearchInput
            size="md"
            placeholder="Search icons..."
            aria-label={`Search ${prefix} icons`}
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setPage(1);
            }}
          />
        </div>
      }
      footer={
        <Pagination
          variant="pager"
          page={page}
          totalPages={totalPages}
          onPageChange={setPage}
          summary={`Showing ${from} to ${to} of ${total.toLocaleString("en-US")} icons`}
        />
      }
    >
      <p role="status" aria-live="polite" className="sr-only">
        {copied ? `Copied ${copied}` : ""}
      </p>
      {pageRows.length === 0 ? (
        <p className="px-5 py-10 text-center font-ds-text text-ds-body text-ds-ink-muted-48">
          No icons match &quot;{query}&quot;.
        </p>
      ) : (
        <ul className="m-0 grid list-none grid-cols-3 gap-3 p-5 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-8 2xl:grid-cols-10">
          {pageRows.map((name) => {
            const fullName = `${prefix}:${name}`;
            const isCopied = copied === fullName;
            return (
              <li key={name} className="min-w-0">
                <button
                  type="button"
                  title={fullName}
                  aria-label={`Copy ${fullName}`}
                  onClick={() => void copy(fullName)}
                  className={cn(
                    "flex h-20 w-full cursor-pointer flex-col items-center justify-center gap-2 rounded-ds-sm border border-dashed bg-transparent px-1 font-ds-text text-ds-fine-print text-ds-ink transition-colors hover:border-ds-primary hover:bg-ds-primary-soft hover:text-ds-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ds-primary-focus",
                    isCopied ? "border-ds-success text-ds-success" : "border-ds-hairline",
                  )}
                >
                  <Icon name={isCopied ? "tabler:check" : fullName} className="text-2xl" />
                  <span className="block w-full truncate text-center font-semibold">{isCopied ? "Copied!" : name}</span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </Card>
  );
}
