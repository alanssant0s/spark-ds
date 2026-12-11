import { useState, type FormEvent } from "react";
import { Icon } from "@/components/Icon";
import { TextField } from "@ds";
import { BLOG_CATEGORIES, BLOG_POPULAR_POSTS, BLOG_POPULAR_TAGS } from "@/data/comms/blog";
import { ToneBadge } from "../parts/ToneBadge";
import { SectionTitle } from "../parts/SectionTitle";

export type BlogSidebarProps = {
  /** `list` mostra categorias + "Popular Posts"; `article` mostra "Related post:" (sem categorias). */
  variant: "list" | "article";
};

function PostLinkList({ titles }: { titles: readonly string[] }) {
  return (
    <ul>
      {titles.map((title) => (
        <li key={title} className="border-b border-ds-hairline py-3 pe-5">
          <a href="#apps-blog-article" className="flex items-start gap-3 font-medium text-ds-ink hover:text-ds-primary">
            <Icon name="tabler:article" className="mt-0.5 size-4 shrink-0 text-ds-ink-muted-48" />
            {title}
          </a>
        </li>
      ))}
    </ul>
  );
}

function Newsletter() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (email.trim()) setSent(true);
  };
  return (
    <div className="rounded-ds-sm border border-ds-hairline bg-ds-canvas-parchment/40 p-6 md:p-7.5">
      <SectionTitle>Subscribe to Newsletter</SectionTitle>
      <p className="mb-5 text-ds-caption text-ds-ink-muted-48">Get the latest articles and updates directly to your inbox.</p>
      <form onSubmit={submit}>
        <TextField
          type="email"
          aria-label="Your email address"
          placeholder="Your email address"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          trailing={
            <button type="submit" aria-label="Subscribe" className="inline-flex h-full cursor-pointer items-center justify-center rounded-e-ds-sm bg-ds-surface-black px-3 text-ds-on-primary">
              <Icon name="tabler:send-2" />
            </button>
          }
        />
      </form>
      {sent ? (
        <p role="status" className="mt-3 text-ds-caption text-ds-success">
          Thanks for subscribing (demo only).
        </p>
      ) : null}
    </div>
  );
}

/** Coluna lateral compartilhada entre a lista de posts e a página do artigo. */
export function BlogSidebar({ variant }: BlogSidebarProps) {
  const isList = variant === "list";
  return (
    <div role="complementary" className="flex flex-col gap-12 md:gap-15">
      <div>
        <SectionTitle>Search</SectionTitle>
        <TextField
          aria-label="Search post"
          placeholder="Search post..."
          leading={<Icon name="tabler:search" className="size-4" />}
        />
      </div>

      {isList ? (
        <div>
          <SectionTitle>Categories</SectionTitle>
          <ul>
            {BLOG_CATEGORIES.map((category) => (
              <li key={category.name} className="flex items-center justify-between border-b border-ds-hairline py-3 pe-5">
                <a href="#apps-blog-list" className="flex items-center gap-3 font-medium text-ds-ink hover:text-ds-primary">
                  <Icon name="tabler:folder" className="size-4 text-ds-ink-muted-48" />
                  {category.name}
                </a>
                <ToneBadge tone="light">{category.count}</ToneBadge>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <div>
        <SectionTitle>{isList ? "Popular Posts" : "Related post:"}</SectionTitle>
        <PostLinkList titles={BLOG_POPULAR_POSTS} />
      </div>

      <div>
        <SectionTitle>{isList ? "Popular Tags" : "Popular Tags:"}</SectionTitle>
        <div className="flex flex-wrap gap-1.25">
          {BLOG_POPULAR_TAGS.map((tag) => (
            <a
              key={tag}
              href="#apps-blog-list"
              className="inline-flex h-8 items-center rounded-ds-sm bg-ds-canvas-parchment px-3 text-ds-fine-print font-medium text-ds-ink hover:text-ds-primary"
            >
              {tag}
            </a>
          ))}
        </div>
      </div>

      <Newsletter />
    </div>
  );
}
