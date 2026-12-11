import { cn } from "@ds";
import { Icon } from "@/components/Icon";
import type { SitemapNode, SitemapTone } from "@/data/pages/sitemap";

const TONE_CLASS: Record<SitemapTone, string> = {
  default: "text-ds-ink hover:text-ds-primary",
  primary: "text-ds-primary",
  info: "text-ds-info",
  danger: "text-ds-danger",
  dark: "text-ds-ink",
};

/** Régua vertical (e cotovelo) tracejada à esquerda de cada item. */
const GUIDE_CLASS =
  "before:absolute before:start-2 before:top-0 before:border-s before:border-dashed before:border-ds-hairline before:content-[''] after:absolute after:start-2 after:top-3 after:w-4 after:border-t after:border-dashed after:border-ds-hairline after:content-['']";

export type SitemapTreeProps = {
  nodes: readonly SitemapNode[];
  depth?: number;
};

/** Árvore do sitemap com guias tracejadas; o último irmão encerra a régua no cotovelo. */
export function SitemapTree({ nodes, depth = 0 }: SitemapTreeProps) {
  const nested = depth > 0;
  return (
    <ul className={cn("relative m-0 list-none p-0", nested ? "space-y-1 ps-8 pt-2 pb-3" : "mt-5")}>
      {nodes.map((node, index) => {
        const isLast = index === nodes.length - 1;
        return (
          <li
            key={node.label}
            className={cn(
              "relative transition-colors",
              GUIDE_CLASS,
              isLast ? "before:h-3" : "before:bottom-0",
              nested && "hover:text-ds-primary",
            )}
          >
            <a
              href="#"
              className={cn(
                "relative z-10 ps-8 font-ds-text text-ds-body",
                node.icon ? "flex items-center gap-2" : "inline-block",
                nested ? "text-ds-ink-muted-80 hover:text-ds-primary" : cn("font-semibold", TONE_CLASS[node.tone ?? "default"]),
              )}
            >
              {node.icon ? <Icon name={node.icon} className={node.tone ? undefined : "text-ds-ink-muted-48"} /> : null}
              {node.label}
            </a>
            {node.children ? <SitemapTree nodes={node.children} depth={depth + 1} /> : null}
          </li>
        );
      })}
    </ul>
  );
}
