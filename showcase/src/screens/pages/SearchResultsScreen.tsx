import { Fragment, useMemo, useState } from "react";
import { Card } from "@ds";
import { Icon } from "@/components/Icon";
import {
  FEATURED_BLOCK_AFTER,
  FEATURED_CREATORS,
  INITIAL_QUERY,
  PAGINATION_PAGES,
  PRICING_OPTIONS,
  RELATED_SEARCHES,
  SEARCH_RESULTS,
  TOOL_TYPE_OPTIONS,
  TOTAL_RESULTS,
  type PricingTier,
  type ToolType,
} from "@/data/pages/searchResults";
import { IconSelect } from "./parts/IconSelect";
import { PillPagination } from "./parts/PillPagination";
import { PortraitPlaceholder } from "./parts/PortraitPlaceholder";
import { SearchHero } from "./parts/SearchHero";
import { SearchResultItem } from "./parts/SearchResultItem";
import { filterSearchResults } from "./parts/searchFilter";
import { toneAt } from "./parts/tones";

const TOTAL_PAGES = PAGINATION_PAGES.filter((item) => item !== "ellipsis").length;

export default function SearchResultsScreen() {
  const [draft, setDraft] = useState(INITIAL_QUERY);
  const [query, setQuery] = useState(INITIAL_QUERY);
  const [toolType, setToolType] = useState<ToolType | "">("");
  const [pricing, setPricing] = useState<PricingTier | "">("");
  const [page, setPage] = useState(1);

  const results = useMemo(() => filterSearchResults(SEARCH_RESULTS, { query, toolType, pricing }), [query, toolType, pricing]);
  // Com todos os resultados da amostra visíveis, o cabeçalho mostra o total do Spark.
  const foundCount = results.length === SEARCH_RESULTS.length ? TOTAL_RESULTS : results.length;

  const submitSearch = () => {
    setQuery(draft.trim());
    setPage(1);
  };
  const pickPopular = (term: string) => {
    setDraft(term);
    setQuery(term);
    setPage(1);
  };

  return (
    <>
      <SearchHero draft={draft} onDraftChange={setDraft} onSubmit={submitSearch} onPickPopular={pickPopular} />

      <Card flush>
        <header className="flex flex-wrap items-center justify-between gap-3 border-b border-dashed border-ds-hairline px-5 py-3.75">
          <h4 className="text-lg italic text-ds-ink-muted-48" role="status">
            Found{" "}
            <span className="rounded-ds-xs bg-ds-danger/15 px-1.25 py-[1.5px] text-[0.75em] font-bold text-ds-danger">{foundCount}</span>{" "}
            results for <span className="font-medium text-ds-surface-tile-3">{`"${query}"`}</span>
          </h4>
          <div className="flex flex-wrap items-center gap-3">
            <span className="me-3 font-semibold">Filter By:</span>
            <IconSelect
              icon="tabler:cpu"
              size="md"
              aria-label="Tool type"
              className="w-46"
              options={[...TOOL_TYPE_OPTIONS]}
              value={toolType}
              onValueChange={(value) => setToolType(value as ToolType | "")}
            />
            <IconSelect
              icon="tabler:wallet"
              size="md"
              aria-label="Pricing"
              className="w-35"
              options={[...PRICING_OPTIONS]}
              value={pricing}
              onValueChange={(value) => setPricing(value as PricingTier | "")}
            />
          </div>
        </header>

        {results.length === 0 ? (
          <p className="px-7.5 py-10 text-center font-ds-text text-ds-body text-ds-ink-muted-48">
            No results found. Try a different search or clear the filters.
          </p>
        ) : (
          results.map((result, index) => (
            <Fragment key={result.id}>
              {index === FEATURED_BLOCK_AFTER ? <FeaturedCreators /> : null}
              <SearchResultItem result={result} />
            </Fragment>
          ))
        )}

        <section className="px-7.5 py-5">
          <h4 className="mb-5 font-ds-secondary text-ds-card-title font-medium">People also search for:</h4>
          <div className="flex flex-wrap items-center gap-3">
            {RELATED_SEARCHES.map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => pickPopular(term)}
                className="inline-flex cursor-pointer items-center gap-2 rounded-ds-xs border-0 bg-ds-surface-pearl/50 px-4 py-2 text-ds-card-title font-medium text-ds-ink transition-colors hover:bg-ds-surface-pearl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ds-primary-focus"
              >
                {term}
                <Icon name="tabler:search" />
              </button>
            ))}
          </div>
        </section>

        <footer className="border-t border-dashed border-ds-hairline px-5 py-3.75">
          <PillPagination pages={PAGINATION_PAGES} page={page} totalPages={TOTAL_PAGES} onPageChange={setPage} />
        </footer>
      </Card>
    </>
  );
}

function FeaturedCreators() {
  return (
    <section className="border-b border-dashed border-ds-hairline px-7.5 py-5">
      <h4 className="mb-5 font-ds-secondary text-ds-card-title font-medium">Featured AI Creators:</h4>
      <div className="flex items-center gap-3">
        {FEATURED_CREATORS.map((name, index) => (
          <PortraitPlaceholder key={name} name={name} tone={toneAt(index)} className="size-12 text-ds-body" />
        ))}
      </div>
    </section>
  );
}
