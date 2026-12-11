import { Card, TextField } from "@ds";
import { Icon } from "@/components/Icon";
import { FORUM_CATEGORIES, FORUM_POPULAR_QUESTIONS, FORUM_POPULAR_TAGS } from "@/data/comms/forum";
import { SectionTitle } from "../parts/SectionTitle";
import { toneButtonClass } from "../parts/ToneButton";

const SECTION_CLASS = "border-b border-dashed border-ds-hairline px-5 py-5";

function LinkList({ items }: { items: readonly string[] }) {
  return (
    <ul className="text-ds-caption">
      {items.map((item, index) => (
        <li key={item} className={["py-3", index < items.length - 1 ? "border-b border-ds-hairline" : ""].join(" ")}>
          <a href="#apps-forum-view" className="transition-colors hover:text-ds-primary">
            {item}
          </a>
        </li>
      ))}
    </ul>
  );
}

/** Coluna lateral do fórum: pergunta nova, busca, categorias, perguntas e tags populares. */
export function ForumSidebar() {
  return (
    <div className="flex flex-col gap-5">
      <a href="#apps-forum-post" className={toneButtonClass({ tone: "primary", size: "lg", block: true })}>
        Ask Question
      </a>
      <Card flush>
        <div className={SECTION_CLASS}>
          <SectionTitle>Search</SectionTitle>
          <TextField
            type="search"
            aria-label="Search issues"
            placeholder="Search issues..."
            leading={<Icon name="tabler:search" className="size-4" />}
          />
        </div>
        <div className={SECTION_CLASS}>
          <SectionTitle>Category:</SectionTitle>
          <LinkList items={FORUM_CATEGORIES} />
        </div>
        <div className={SECTION_CLASS}>
          <SectionTitle>Popular Questions:</SectionTitle>
          <LinkList items={FORUM_POPULAR_QUESTIONS} />
        </div>
        <div className="px-5 py-5">
          <SectionTitle>Popular Tags:</SectionTitle>
          <div className="flex flex-wrap items-center gap-1.5">
            {FORUM_POPULAR_TAGS.map((tag) => (
              <a
                key={tag}
                href="#apps-forum-view"
                className="inline-flex h-8 items-center rounded-ds-sm bg-ds-canvas-parchment px-3 text-ds-fine-print font-medium text-ds-ink transition-colors hover:text-ds-primary"
              >
                {tag}
              </a>
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
}
