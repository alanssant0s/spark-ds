import type { ReactNode } from "react";
import { cn } from "@ds/lib/cn";
import type { ListEntry, QuoteAlign, QuoteData } from "@/data/ui2/typography";

export const BODY = "font-ds-text text-ds-body text-ds-ink";
export const MUTED = "font-ds-text text-ds-body text-ds-ink-muted-48";

const alignClass: Record<QuoteAlign, string> = {
  start: "text-start",
  center: "text-center",
  end: "text-end",
};

type NestedListProps = {
  items: readonly ListEntry[];
  as: "ul" | "ol";
};

/** Lista (com ou sem número) e um nível de sublista, como nos exemplos "Unordered/Ordered". */
export function NestedList({ items, as: Tag }: NestedListProps) {
  const marker = Tag === "ol" ? "list-decimal" : "list-disc";
  return (
    <Tag className={cn("list-inside space-y-1", marker, BODY)}>
      {items.map(({ text, children }) => (
        <li key={text}>
          {text}
          {children ? (
            <Tag className={cn("ms-10 list-inside", marker, Tag === "ol" && "space-y-1")}>
              {children.map((child) => (
                <li key={child}>{child}</li>
              ))}
            </Tag>
          ) : null}
        </li>
      ))}
    </Tag>
  );
}

type QuoteProps = QuoteData & {
  /** Fonte (`<cite>`) em itálico. */
  citeItalic?: boolean;
  className?: string;
};

/** Citação com autor e fonte; o alinhamento vem dos dados. */
export function Quote({ quote, author, source, align = "start", citeItalic = false, className }: QuoteProps) {
  return (
    <figure className={cn("m-0", alignClass[align], className)}>
      <blockquote className="m-0">
        <p className="mb-1 font-ds-text text-lg text-ds-ink">{`"${quote}"`}</p>
      </blockquote>
      <figcaption className={MUTED}>
        {author} <cite className={citeItalic ? "italic" : "not-italic"}>{source}</cite>
      </figcaption>
    </figure>
  );
}

/** Linha de texto simples do cartão "Inline Text Elements". */
export function InlineLine({ children }: { children: ReactNode }) {
  return <p className="font-ds-text text-ds-body font-light text-ds-ink">{children}</p>;
}
