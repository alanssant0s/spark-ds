import { Icon } from "@/components/Icon";
import { cn } from "@ds";

export type RowActionKind = "view" | "edit" | "delete" | "approve" | "reject";

type ActionDef = { icon: string; label: string; className: string };

const OUTLINE = "border border-ds-hairline bg-transparent text-ds-ink hover:border-ds-ink-muted-48";
const SOLID_BASE = "border border-transparent text-ds-on-primary";

const ACTIONS: Record<RowActionKind, ActionDef> = {
  view: { icon: "tabler:eye", label: "View", className: OUTLINE },
  edit: { icon: "tabler:edit", label: "Edit", className: OUTLINE },
  delete: { icon: "tabler:trash", label: "Delete", className: OUTLINE },
  approve: { icon: "tabler:check", label: "Approve", className: `${SOLID_BASE} bg-ds-success` },
  reject: { icon: "tabler:x", label: "Reject", className: `${SOLID_BASE} bg-ds-danger` },
};

/** Botões de ação da linha (quadrados com borda; aprovar/rejeitar são círculos cheios). */
export function RowActions({ actions, subject }: { actions: RowActionKind[]; subject: string }) {
  return (
    <div className="flex justify-center gap-1.5">
      {actions.map((kind) => {
        const action = ACTIONS[kind];
        const round = kind === "approve" || kind === "reject";
        return (
          <button
            key={kind}
            type="button"
            aria-label={`${action.label} ${subject}`}
            className={cn(
              "inline-flex size-8 shrink-0 cursor-pointer items-center justify-center p-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ds-primary-focus",
              round ? "rounded-full" : "rounded-ds-md",
              action.className,
            )}
          >
            <Icon name={action.icon} className="size-4" />
          </button>
        );
      })}
    </div>
  );
}
