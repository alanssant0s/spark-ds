import { Icon } from "@/components/Icon";
import { cn } from "@ds/lib/cn";

export type ProjectsView = "grid" | "list";

const VIEWS: readonly { id: ProjectsView; href: string; icon: string; label: string }[] = [
  { id: "grid", href: "#apps-projects-grid", icon: "tabler:category", label: "Grid view" },
  { id: "list", href: "#apps-projects-list", icon: "tabler:list-check", label: "List view" },
];

/** Alternador grid/lista dos projetos: navega entre as duas rotas. */
export function ViewToggle({ active }: { active: ProjectsView }) {
  return (
    <nav aria-label="Projects layout" className="flex items-center gap-1">
      {VIEWS.map((view) => (
        <a
          key={view.id}
          href={view.href}
          aria-label={view.label}
          aria-current={view.id === active ? "page" : undefined}
          className={cn(
            "inline-flex size-9.25 items-center justify-center rounded-ds-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ds-primary-focus",
            view.id === active
              ? "bg-ds-primary text-ds-on-primary"
              : "bg-ds-primary/15 text-ds-primary hover:bg-ds-primary hover:text-ds-on-primary",
          )}
        >
          <Icon name={view.icon} className="size-4.5" />
        </a>
      ))}
    </nav>
  );
}
