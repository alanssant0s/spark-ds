import { type FormEvent } from "react";
import { TextField } from "@ds";
import { Icon } from "@/components/Icon";
import { POPULAR_SEARCHES } from "@/data/pages/searchResults";

export type SearchHeroProps = {
  draft: string;
  onDraftChange: (value: string) => void;
  onSubmit: () => void;
  onPickPopular: (term: string) => void;
};

/** Caixa de busca com botão "Discover" e atalhos de buscas populares. */
export function SearchHero({ draft, onDraftChange, onSubmit, onPickPopular }: SearchHeroProps) {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit();
  };

  return (
    <div className="mx-auto py-6 text-center md:w-3/4 xl:w-1/2">
      <form role="search" onSubmit={handleSubmit} className="mb-5 flex items-stretch">
        <TextField
          aria-label="Search AI platforms"
          type="search"
          placeholder="Search AI platforms..."
          value={draft}
          onChange={(event) => onDraftChange(event.target.value)}
          leading={<Icon name="tabler:search" className="text-lg" />}
          controlClassName="h-11.75 rounded-e-none rounded-s-full text-base font-semibold"
        />
        <button
          type="submit"
          className="-ms-px h-11.75 shrink-0 cursor-pointer rounded-e-full rounded-s-none border-0 bg-ds-secondary px-6 text-base font-medium text-ds-on-primary transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ds-primary-focus"
        >
          Discover
        </button>
      </form>
      <div className="flex flex-wrap items-center justify-center gap-1.25">
        <h5 className="text-sm text-ds-ink-muted-48">Popular Searches :</h5>
        {POPULAR_SEARCHES.map((term) => (
          <button
            key={term}
            type="button"
            onClick={() => onPickPopular(term)}
            className="inline-flex cursor-pointer items-center rounded-full border-0 bg-ds-primary/15 px-3 py-1 text-xs font-bold text-ds-primary transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ds-primary-focus"
          >
            {term}
          </button>
        ))}
      </div>
    </div>
  );
}
