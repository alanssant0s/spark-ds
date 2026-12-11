import type { DsNavLayout } from "@ds";
import type { BreadcrumbPlacement } from "@/appearance/options";

/** Fundos fixos das miniaturas: ilustram a opção, então não seguem o tema atual. */
export const THUMB_FILL = {
  light: "bg-white",
  gray: "bg-ds-surface-chip-translucent",
  dark: "bg-ds-surface-tile-1",
  gradient: "bg-linear-to-br from-ds-primary to-ds-surface-tile-1",
  image:
    "bg-linear-to-b from-ds-surface-tile-2 via-ds-primary/60 to-ds-surface-tile-3",
} as const;

export type ThumbFill = keyof typeof THUMB_FILL;

type MiniShellProps = {
  navLayout?: DsNavLayout;
  sidebar?: ThumbFill;
  topbar?: ThumbFill;
  /** Largura da sidebar: `compact` estreita, `rail` só trilho, `hidden` some. */
  sidebarSize?: "default" | "compact" | "rail" | "hidden";
  boxed?: boolean;
  scrollable?: boolean;
  /** Onde o breadcrumb aparece em relação ao título da página. */
  breadcrumb?: BreadcrumbPlacement;
};

const SIDEBAR_WIDTH = {
  default: "w-[28%]",
  compact: "w-[18%]",
  rail: "w-[9%]",
  hidden: "hidden",
} as const;

/** Miniatura de um layout do shell (sidebar, topbar e conteúdo) para as opções do customizer. */
export function MiniShell({
  navLayout = "vertical",
  sidebar = "dark",
  topbar = "light",
  sidebarSize = "default",
  boxed = false,
  scrollable = false,
  breadcrumb = "end",
}: MiniShellProps) {
  const isTopNav = navLayout !== "vertical";
  const topbarBar = (
    <span
      className={`h-2 w-full shrink-0 border-b border-ds-hairline ${THUMB_FILL[topbar]}`}
    />
  );

  return (
    <span className="flex h-14 w-full justify-center overflow-hidden rounded-ds-xs border border-ds-hairline bg-ds-canvas-parchment">
      <span className={`flex h-full ${boxed ? "w-[72%]" : "w-full"}`}>
        {isTopNav ? (
          <span className="flex h-full w-full flex-col">
            {topbarBar}
            {navLayout === "horizontal" ? (
              <span
                className={`h-1.5 w-full shrink-0 ${THUMB_FILL[sidebar]}`}
              />
            ) : null}
            <ContentBlocks breadcrumb={breadcrumb} />
          </span>
        ) : (
          <>
            <span
              className={`h-full shrink-0 ${SIDEBAR_WIDTH[sidebarSize]} ${THUMB_FILL[sidebar]} ${scrollable ? "opacity-60" : ""}`}
            />
            <span className="flex h-full min-w-0 flex-1 flex-col">
              {topbarBar}
              <ContentBlocks breadcrumb={breadcrumb} />
            </span>
          </>
        )}
      </span>
    </span>
  );
}

function ContentBlocks({ breadcrumb }: { breadcrumb: BreadcrumbPlacement }) {
  const title = (
    <span className="h-1.5 w-1/3 rounded-full bg-ds-ink-muted-48/60" />
  );
  const crumb = <span className="h-1 w-1/4 rounded-full bg-ds-primary/60" />;
  return (
    <span className="flex flex-1 flex-col gap-1 p-1">
      {breadcrumb === "above" ? (
        <span className="flex flex-col gap-0.5">
          {crumb}
          {title}
        </span>
      ) : (
        <span className="flex items-center justify-between">
          {title}
          {crumb}
        </span>
      )}
      <span className="flex flex-1 gap-1">
        <span className="flex-1 rounded-[2px] bg-ds-hairline/70" />
        <span className="flex-1 rounded-[2px] bg-ds-hairline/70" />
      </span>
    </span>
  );
}
