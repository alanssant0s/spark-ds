import type { ReactNode } from "react";
import { Breadcrumb } from "@ds";
import type { BreadcrumbPlacement } from "@/appearance/options";
import { Icon } from "./Icon";

export type PageFrameProps = {
  title: string;
  /** Trilha depois de "Spark", ex.: `["HRM", "Attendance"]`. */
  breadcrumb: string[];
  /** Breadcrumb à direita do título (padrão) ou numa linha acima dele. */
  breadcrumbPlacement?: BreadcrumbPlacement;
  children: ReactNode;
};

/** Moldura de toda página dentro do shell: título e breadcrumb (à direita ou acima). */
export function PageFrame({ title, breadcrumb, breadcrumbPlacement = "end", children }: PageFrameProps) {
  const crumbs = [{ label: "Spark" }, ...breadcrumb.map((label) => ({ label }))];
  const isAbove = breadcrumbPlacement === "above";
  // Acima do título o breadcrumb vira apoio (menor) e o título ganha destaque.
  const trail = (
    <Breadcrumb
      items={crumbs}
      size={isAbove ? "fine" : "body"}
      tone="paces"
      separator={isAbove ? "/" : <Icon name="tabler:chevron-right" className="size-3.5" />}
    />
  );

  return (
    <div className="flex min-h-full flex-col">
      {isAbove ? (
        <header className="flex flex-col gap-1.5 pt-4 pb-6">
          {trail}
          <h4 className="m-0 font-ds-secondary text-xl leading-7 font-bold text-ds-ink">{title}</h4>
        </header>
      ) : (
        <header className="flex min-h-15 flex-col justify-center gap-2 py-2 sm:flex-row sm:items-center sm:justify-between">
          <h4 className="m-0 font-ds-secondary text-base leading-6 font-bold text-ds-ink">{title}</h4>
          {trail}
        </header>
      )}

      <div className="flex-1">{children}</div>
    </div>
  );
}
