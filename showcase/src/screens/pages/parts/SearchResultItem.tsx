import type { ReactNode } from "react";
import { Icon } from "@/components/Icon";
import type { SearchResult } from "@/data/pages/searchResults";
import { InitialsAvatar } from "./InitialsAvatar";

export type SearchResultItemProps = {
  result: SearchResult;
};

function Meta({ icon, children }: { icon: string; children: ReactNode }) {
  return (
    <span className="flex items-center gap-1 text-ds-ink-muted-48">
      <Icon name={icon} />
      {children}
    </span>
  );
}

/** Um resultado: título, URL, resumo com trecho em negrito e metadados. */
export function SearchResultItem({ result }: SearchResultItemProps) {
  return (
    <article className="border-b border-dashed border-ds-hairline px-7.5 py-5">
      <h4 className="mb-1.25 text-base font-medium">
        <a href="#!" className="font-ds-secondary text-ds-card-title font-medium text-ds-ink hover:text-ds-primary">
          {result.title}
        </a>
      </h4>
      <p className="mb-2.5 text-ds-caption text-ds-success">{result.url}</p>
      <p className="mb-2.5 text-ds-caption text-ds-ink-muted-48">
        {result.summary.map((part) =>
          part.highlight ? (
            <strong key={part.text}>{part.text}</strong>
          ) : (
            <span key={part.text}>{part.text}</span>
          ),
        )}
      </p>
      <p className="mb-1.25 flex flex-wrap items-center gap-5 text-ds-caption">
        <span className="flex items-center gap-1.25">
          <InitialsAvatar name={result.author} className="size-6 text-[10px]" />
          <a href="#!" className="font-semibold text-ds-ink-muted-48 hover:text-ds-primary">
            {result.author}
          </a>
        </span>
        <Meta icon="tabler:calendar">{`Published on: ${result.published}`}</Meta>
        <Meta icon="tabler:users">{`Users: ${result.users}`}</Meta>
        <Meta icon="tabler:message-circle">
          <a href="#!" className="hover:text-ds-primary">
            {`Feedback: ${result.feedback}`}
          </a>
        </Meta>
        <Meta icon="tabler:star">{`Rating: ${result.rating}`}</Meta>
      </p>
    </article>
  );
}
