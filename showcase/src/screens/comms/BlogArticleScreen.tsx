import { Card } from "@ds";
import { Icon } from "@/components/Icon";
import { BLOG_ARTICLE } from "@/data/comms/blog";
import { ArticleFeedback } from "./blog/ArticleFeedback";
import { BlogSidebar } from "./blog/BlogSidebar";
import { CoverPlaceholder } from "./parts/CoverPlaceholder";
import { ToneBadge } from "./parts/ToneBadge";
import { UserAvatar } from "./parts/UserAvatar";
import type { AvatarTone } from "@/data/comms/people";

type ShareTarget = { id: string; label: string; icon: string; tone: AvatarTone };

const SHARE_TARGETS: ShareTarget[] = [
  { id: "facebook", label: "Share on Facebook", icon: "tabler:brand-facebook", tone: "primary" },
  { id: "x", label: "Share on X", icon: "tabler:brand-x", tone: "info" },
  { id: "instagram", label: "Share on Instagram", icon: "tabler:brand-instagram", tone: "danger" },
  { id: "dribbble", label: "Share on Dribbble", icon: "tabler:brand-dribbble", tone: "success" },
  { id: "behance", label: "Share on Behance", icon: "tabler:brand-behance", tone: "secondary" },
  { id: "youtube", label: "Share on YouTube", icon: "tabler:brand-youtube", tone: "danger" },
];

const SHARE_BG: Record<AvatarTone, string> = {
  primary: "bg-ds-primary",
  secondary: "bg-ds-secondary",
  info: "bg-ds-info",
  success: "bg-ds-success",
  warning: "bg-ds-warning",
  danger: "bg-ds-danger",
  dark: "bg-ds-surface-black",
};

export default function BlogArticleScreen() {
  const article = BLOG_ARTICLE;
  const [before, highlight, after] = article.highlightedParagraph;

  return (
    <Card bodyClassName="lg:p-15">
      <div className="grid grid-cols-1 gap-15 2xl:grid-cols-3">
        <div className="2xl:col-span-2">
          <h1 className="font-ds-display text-ds-display-md">{article.title}</h1>
          <div className="mt-5 inline-flex flex-wrap items-center gap-x-4 gap-y-2 text-ds-caption">
            <ToneBadge tone="dark">{article.category}</ToneBadge>
            <span className="flex items-center gap-1.25 text-ds-ink-muted-48">
              <Icon name="tabler:calendar" /> {article.date}
            </span>
            <span className="flex items-center gap-1.25 text-ds-ink-muted-48">
              <Icon name="tabler:message-circle" /> {article.comments}
            </span>
            <span className="flex items-center gap-1.25 text-ds-ink-muted-48">
              <Icon name="tabler:eye" /> {article.views}
            </span>
          </div>

          <div className="mt-7.5 aspect-video overflow-hidden rounded-ds-sm">
            <CoverPlaceholder tone="info" label={article.title} />
          </div>

          <div className="mt-7.5 text-ds-body">
            {article.paragraphs.map((paragraph) => (
              <p key={paragraph} className="mb-4">
                {paragraph}
              </p>
            ))}
            <p>
              {before}
              <span className="bg-ds-warning/10 p-0.75">{highlight}</span>
              {after}
            </p>
          </div>

          <ArticleFeedback yes={article.helpful.yes} total={article.helpful.total} />

          <div className="my-7.5 flex flex-wrap items-center gap-7.5 rounded-ds-sm border border-dashed border-ds-hairline p-6 md:flex-nowrap md:p-7.5">
            <div className="shrink-0 text-center">
              <div className="mb-3 flex justify-center">
                <UserAvatar name={article.author.name} size="lg" />
              </div>
              <a href="#apps-blog-list" className="text-ds-caption font-bold text-ds-primary">
                {article.author.name}
              </a>
              <br />
              <span className="mt-1.5 text-ds-fine-print font-semibold text-ds-ink-muted-48">{article.author.role}</span>
            </div>
            <div>
              <p className="mb-3 text-ds-caption font-medium text-ds-ink-muted-48">{article.author.bio}</p>
              <a href="#apps-blog-list" className="text-ds-caption font-semibold text-ds-primary">
                Author’s Profile
              </a>
            </div>
          </div>

          <div className="my-5 text-center md:my-7.5">
            <h5 className="mb-5 text-ds-caption font-bold uppercase">Share This:</h5>
            <div className="mb-2.5 mt-7.5 flex flex-wrap items-center justify-start gap-2.5 md:justify-center">
              {SHARE_TARGETS.map((target) => (
                <a
                  key={target.id}
                  href="#apps-blog-article"
                  aria-label={target.label}
                  className={["inline-flex size-9 items-center justify-center rounded-ds-full text-ds-body-strong text-ds-on-primary hover:brightness-95", SHARE_BG[target.tone]].join(" ")}
                >
                  <Icon name={target.icon} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <BlogSidebar variant="article" />
      </div>
    </Card>
  );
}
