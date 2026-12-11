import { useState, type ReactNode } from "react";
import { cn } from "@ds/lib/cn";
import { Icon } from "@/components/Icon";
import type { CardSurface } from "../../../../data/ui/cards";
import { CardTitle, PacesCard, PacesCardBody, PacesCardHeader } from "../PacesCard";

export type CardTool = "collapse" | "refresh" | "close" | "code";

const TOOL_ICON: Record<CardTool, string> = {
  collapse: "tabler:chevron-up",
  refresh: "tabler:refresh",
  close: "tabler:x",
  code: "tabler:code",
};

const TOOL_LABEL: Record<CardTool, string> = {
  collapse: "Recolher",
  refresh: "Atualizar",
  close: "Fechar cartão",
  code: "Ver código",
};

/** Duração do giro do ícone ao atualizar. */
const REFRESH_SPIN_MS = 800;

export type ActionToolsCardProps = {
  title: string;
  tools: readonly CardTool[];
  surface?: CardSurface;
  dashed?: boolean;
  /** Trecho exibido ao acionar a ferramenta `code`. */
  code?: string;
  children: ReactNode;
};

/** Cartão com ferramentas no cabeçalho: recolher, atualizar, fechar e mostrar código. */
export function ActionToolsCard({ title, tools, surface = "default", dashed = false, code, children }: ActionToolsCardProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [closed, setClosed] = useState(false);
  const [showCode, setShowCode] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  if (closed) return null;

  const colored = surface !== "default";
  const run: Record<CardTool, () => void> = {
    collapse: () => setCollapsed((current) => !current),
    close: () => setClosed(true),
    code: () => setShowCode((current) => !current),
    refresh: () => {
      setRefreshing(true);
      window.setTimeout(() => setRefreshing(false), REFRESH_SPIN_MS);
    },
  };

  return (
    <PacesCard surface={surface}>
      <PacesCardHeader dashed={dashed || colored}>
        <CardTitle as="h4" className={cn(colored && "text-ds-on-primary")}>
          {title}
        </CardTitle>
        <div className="flex gap-1">
          {tools.map((tool) => (
            <button
              key={tool}
              type="button"
              aria-label={TOOL_LABEL[tool]}
              onClick={run[tool]}
              className={cn(
                "inline-flex size-6 cursor-pointer items-center justify-center rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ds-primary-focus",
                colored
                  ? "bg-white/25 text-white/75 hover:text-ds-on-primary"
                  : "bg-ds-surface-pearl text-ds-ink-muted-80 hover:text-ds-primary",
              )}
            >
              <Icon
                name={TOOL_ICON[tool]}
                className={cn("text-base", tool === "refresh" && refreshing && "animate-spin", tool === "collapse" && collapsed && "rotate-180")}
              />
            </button>
          ))}
        </div>
      </PacesCardHeader>
      {collapsed ? null : <PacesCardBody>{children}</PacesCardBody>}
      {showCode && code ? (
        <pre className="overflow-x-auto border-t border-ds-hairline bg-ds-canvas-parchment p-4 font-mono text-ds-caption text-ds-ink">
          <code>{code}</code>
        </pre>
      ) : null}
    </PacesCard>
  );
}
