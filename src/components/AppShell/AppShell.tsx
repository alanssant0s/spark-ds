import { useEffect, useMemo, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { cn } from "../../lib/cn";
import {
  CloseGlyph,
  MenuGlyph,
  SideChevronGlyph,
  SidebarCollapseGlyph,
  SidebarExpandGlyph,
} from "../../lib/icons";
import { useBodyScrollLock } from "../../lib/useBodyScrollLock";
import type { DsBrand } from "../../theme/brands";
import type { DsNavLayout, DsTheme } from "../../theme/types";
import { Text } from "../Text";
import { Avatar } from "../Avatar";
import { Breadcrumb, type BreadcrumbItem } from "../Breadcrumb";
import {
  CommandSearch,
  type CommandSearchItem,
} from "../CommandSearch";
import { DropdownMenu, type DropdownItem } from "../DropdownMenu";
import { BrandLockup, LumenMark } from "../LumenLogo";
import {
  NotificationsMenu,
  type NotificationPreviewItem,
} from "../NotificationsMenu";

const SIDEBAR_COLLAPSED_KEY = "lumen-ds-sidebar-collapsed";
const SIDEBAR_WIDTH_EXPANDED = 248;
/** Legis VerticalNav `collapsedWidth={71}` */
const SIDEBAR_WIDTH_COLLAPSED = 71;

export type AppNavItem = {
  id: string;
  label: string;
  active?: boolean;
  onSelect?: () => void;
  icon?: ReactNode;
  section?: string;
  children?: AppNavItem[];
};

export type AppShellProps = {
  title?: string;
  navItems: AppNavItem[];
  userName?: string;
  /**
   * Logo do produto (substitui o BrandLockup Lumen).
   * Use no consumer (ex.: AdSpark) para não herdar a marca do DS.
   */
  logo?: ReactNode;
  /** Versão compacta da logo (sidebar colapsada). Default: `logo`. */
  collapsedLogo?: ReactNode;
  /** Clique na logo → home da aplicação. */
  onLogoClick?: () => void;
  onLogout?: () => void;
  onOpenProfile?: () => void;
  onOpenSettings?: () => void;
  onOpenNotifications?: () => void;
  notifications?: NotificationPreviewItem[];
  breadcrumb?: BreadcrumbItem[];
  /** Extra command-palette entries beyond the nav tree. */
  searchItems?: CommandSearchItem[];
  searchPlaceholder?: string;
  /** Conteúdo à esquerda da busca (ex.: toolbar da página). */
  topbarStart?: ReactNode;
  topbarExtra?: ReactNode;
  children: ReactNode;
  className?: string;
  notificationCount?: number;
  stickyTopOffsetPx?: number;
  theme?: DsTheme;
  navLayout?: DsNavLayout;
  /** Visual language — mirrors document `data-ds-brand`. */
  brand?: DsBrand;
  /** Sidebar colapsada (ícones + popout). Só layout vertical. */
  defaultSidebarCollapsed?: boolean;
  /** Card “Plano Pro” no rodapé da sidebar (showcase). Default: false. */
  showPlanCard?: boolean;
};

function flattenNavForSearch(
  items: AppNavItem[],
  parentLabel?: string,
): CommandSearchItem[] {
  const results: CommandSearchItem[] = [];
  for (const item of items) {
    const pathLabel = parentLabel ? `${parentLabel} › ${item.label}` : item.label;
    if (item.children?.length) {
      results.push(...flattenNavForSearch(item.children, item.label));
    } else if (item.onSelect) {
      results.push({
        id: `nav-${item.id}`,
        label: item.label,
        description: parentLabel ? pathLabel : item.section,
        section: item.section ?? parentLabel ?? "Navegação",
        icon: item.icon,
        onSelect: item.onSelect,
      });
    }
  }
  return results;
}

function groupNav(navItems: AppNavItem[]) {
  return navItems.reduce<Record<string, AppNavItem[]>>((acc, item) => {
    const key = item.section ?? "Principal";
    acc[key] = acc[key] ? [...acc[key], item] : [item];
    return acc;
  }, {});
}

function itemOrChildActive(item: AppNavItem): boolean {
  if (item.active) return true;
  return Boolean(item.children?.some((child) => itemOrChildActive(child)));
}

/** Wraps leaf `onSelect` so the mobile drawer can close after navigation. */
function withNavClose(items: AppNavItem[], onClose: () => void): AppNavItem[] {
  return items.map((item) => ({
    ...item,
    onSelect: item.onSelect
      ? () => {
          item.onSelect?.();
          if (!item.children?.length) onClose();
        }
      : undefined,
    children: item.children ? withNavClose(item.children, onClose) : undefined,
  }));
}

function BrandMark({
  logo,
  onLogoClick,
  size = 28,
}: {
  logo?: ReactNode;
  onLogoClick?: () => void;
  size?: number;
}) {
  if (logo) {
    if (onLogoClick) {
      return (
        <button
          type="button"
          onClick={onLogoClick}
          className="inline-flex cursor-pointer items-center rounded-ds-md border-0 bg-transparent p-0 text-inherit transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ds-primary-focus"
          aria-label="Ir para o início"
        >
          {logo}
        </button>
      );
    }
    return <span className="inline-flex items-center">{logo}</span>;
  }

  return <BrandLockup size={size} onClick={onLogoClick} />;
}

function navItemsToDropdown(items: AppNavItem[]): DropdownItem[] {
  return items.flatMap((child) => {
    if (child.children?.length) {
      return child.children.map((nested) => ({
        id: nested.id,
        label: `${child.label} · ${nested.label}`,
        onSelect: () => nested.onSelect?.(),
      }));
    }
    return [
      {
        id: child.id,
        label: child.label,
        onSelect: () => child.onSelect?.(),
      },
    ];
  });
}

function NavLeaf({
  item,
  compact = false,
  nested = false,
  collapsed = false,
}: {
  item: AppNavItem;
  compact?: boolean;
  nested?: boolean;
  collapsed?: boolean;
}) {
  if (collapsed) {
    return (
      <button
        type="button"
        onClick={item.onSelect}
        title={item.label}
        aria-label={item.label}
        className={cn(
          "group mx-auto flex size-10 cursor-pointer items-center justify-center rounded-ds-md border-0 transition-colors",
          item.active
            ? "bg-[var(--ds-nav-active-bg,var(--color-ds-primary))] text-[var(--ds-nav-active-fg,var(--color-ds-on-primary))]"
            : "bg-transparent text-ds-ink-muted-80 hover:bg-ds-surface-pearl hover:text-ds-ink",
        )}
      >
        <span className="inline-flex size-5 items-center justify-center" aria-hidden>
          {item.icon ?? (
            <span className="size-1.5 rounded-full bg-current opacity-70" />
          )}
        </span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={item.onSelect}
      className={cn(
        "group flex cursor-pointer items-center border-0 text-left transition-all duration-200",
        compact
          ? "inline-flex w-auto shrink-0 gap-2 rounded-ds-pill px-3.5 py-2"
          : cn("w-full gap-3 rounded-ds-md px-3 py-2.5", nested && "pl-10"),
        item.active
          ? cn(
              "bg-[var(--ds-nav-active-bg,var(--color-ds-primary))] text-[var(--ds-nav-active-fg,var(--color-ds-on-primary))]",
              !compact &&
                "shadow-[0_8px_24px_color-mix(in_srgb,var(--color-ds-primary)_22%,transparent)]",
            )
          : "bg-transparent text-ds-ink-muted-80 hover:bg-ds-surface-pearl hover:text-ds-ink",
      )}
    >
      {item.icon ? (
        <span
          className={cn(
            "inline-flex size-5 shrink-0 items-center justify-center",
            item.active ? "opacity-100" : "opacity-70 group-hover:opacity-100",
          )}
          aria-hidden
        >
          {item.icon}
        </span>
      ) : null}
      <span className="font-ds-text text-ds-caption font-medium tracking-[-0.224px] whitespace-nowrap">
        {item.label}
      </span>
    </button>
  );
}

/** Expandido: accordion inline. */
function NavBranch({ item }: { item: AppNavItem }) {
  const childActive = itemOrChildActive(item);
  const [open, setOpen] = useState(childActive);

  useEffect(() => {
    if (childActive) setOpen(true);
  }, [childActive]);

  return (
    <div>
      <button
        type="button"
        onClick={() => {
          setOpen((value) => !value);
          item.onSelect?.();
        }}
        className={cn(
          "group flex w-full cursor-pointer items-center gap-3 rounded-ds-md border-0 px-3 py-2.5 text-left transition-all duration-200",
          childActive && !item.children?.some((c) => c.active)
            ? "bg-ds-surface-pearl text-ds-ink"
            : "bg-transparent text-ds-ink-muted-80 hover:bg-ds-surface-pearl hover:text-ds-ink",
        )}
        aria-expanded={open}
      >
        {item.icon ? (
          <span className="inline-flex size-5 shrink-0 items-center justify-center opacity-70" aria-hidden>
            {item.icon}
          </span>
        ) : null}
        <span className="flex-1 font-ds-text text-ds-caption font-medium tracking-[-0.224px]">
          {item.label}
        </span>
        <SideChevronGlyph open={open} />
      </button>
      {open && item.children ? (
        <div className="mt-0.5 flex flex-col gap-0.5">
          {item.children.map((child) =>
            child.children?.length ? (
              <NavBranch key={child.id} item={child} />
            ) : (
              <NavLeaf key={child.id} item={child} nested />
            ),
          )}
        </div>
      ) : null}
    </div>
  );
}

/** Colapsado: só menu suspenso (sem filhos inline). */
function NavCollapsedBranch({ item }: { item: AppNavItem }) {
  const active = itemOrChildActive(item);
  return (
    <DropdownMenu
      side="right"
      align="left"
      header={item.label}
      className="w-full justify-center"
      trigger={
        <button
          type="button"
          title={item.label}
          aria-label={item.label}
          aria-haspopup="menu"
          className={cn(
            "flex size-10 cursor-pointer items-center justify-center rounded-ds-md border-0 transition-colors",
            active
              ? "bg-[var(--ds-nav-active-bg,var(--color-ds-primary))] text-[var(--ds-nav-active-fg,var(--color-ds-on-primary))]"
              : "bg-transparent text-ds-ink-muted-80 hover:bg-ds-surface-pearl hover:text-ds-ink",
          )}
        >
          <span className="inline-flex size-5 items-center justify-center" aria-hidden>
            {item.icon ?? (
              <span className="size-1.5 rounded-full bg-current opacity-70" />
            )}
          </span>
        </button>
      }
      items={navItemsToDropdown(item.children ?? [])}
    />
  );
}

function NavItem({
  item,
  compact = false,
  collapsed = false,
}: {
  item: AppNavItem;
  compact?: boolean;
  collapsed?: boolean;
}) {
  if (collapsed) {
    if (item.children?.length) {
      return <NavCollapsedBranch item={item} />;
    }
    return <NavLeaf item={item} collapsed />;
  }

  if (item.children?.length && !compact) {
    return <NavBranch item={item} />;
  }

  if (item.children?.length && compact) {
    return (
      <DropdownMenu
        side="bottom"
        align="left"
        header={item.label}
        className="shrink-0"
        trigger={
          <button
            type="button"
            aria-haspopup="menu"
            className={cn(
              "inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-ds-pill px-3.5 py-2 font-ds-text text-ds-caption font-medium transition-colors",
              itemOrChildActive(item)
                ? "bg-[var(--ds-nav-active-bg,var(--color-ds-primary))] text-[var(--ds-nav-active-fg,var(--color-ds-on-primary))]"
                : "text-ds-ink-muted-80 hover:bg-ds-surface-pearl hover:text-ds-ink",
            )}
          >
            {item.icon}
            {item.label}
            <SideChevronGlyph open={false} />
          </button>
        }
        items={navItemsToDropdown(item.children)}
      />
    );
  }

  return <NavLeaf item={item} compact={compact} />;
}

function SidebarNav({
  sections,
  showPlanCard = false,
  logo,
  collapsedLogo,
  onLogoClick,
  collapsed,
  onToggleCollapsed,
}: {
  sections: Record<string, AppNavItem[]>;
  showPlanCard?: boolean;
  logo?: ReactNode;
  collapsedLogo?: ReactNode;
  onLogoClick?: () => void;
  collapsed: boolean;
  onToggleCollapsed: () => void;
}) {
  return (
    <div className="flex h-full min-h-0 flex-col">
      <div
        className={cn(
          "flex shrink-0",
          collapsed
            ? "flex-col items-center gap-2 px-2 py-3"
            : "h-14 items-center justify-between gap-2 px-3",
        )}
      >
        {collapsed ? (
          <>
            <button
              type="button"
              onClick={onLogoClick}
              className="inline-flex size-8 cursor-pointer items-center justify-center rounded-ds-md border-0 bg-transparent p-0"
              aria-label="Ir para o início"
            >
              {collapsedLogo ?? logo ?? <LumenMark width={32} height={32} />}
            </button>
            <button
              type="button"
              onClick={onToggleCollapsed}
              title="Abrir menu"
              aria-label="Abrir menu"
              className="inline-flex size-8 cursor-pointer items-center justify-center rounded-ds-md border-0 bg-ds-surface-pearl p-0 text-ds-ink-muted-80 transition-colors hover:text-ds-ink"
            >
              <SidebarExpandGlyph className="size-[18px]" />
            </button>
          </>
        ) : (
          <>
            <div className="flex h-8 min-w-0 flex-1 items-center">
              <BrandMark logo={logo} onLogoClick={onLogoClick} size={32} />
            </div>
            <button
              type="button"
              onClick={onToggleCollapsed}
              title="Ocultar menu"
              aria-label="Ocultar menu"
              className="inline-flex size-8 shrink-0 cursor-pointer items-center justify-center self-center rounded-ds-md border-0 bg-ds-surface-pearl p-0 text-ds-ink-muted-80 transition-colors hover:text-ds-ink"
            >
              <SidebarCollapseGlyph className="size-[18px]" />
            </button>
          </>
        )}
      </div>
      <nav
        className={cn(
          "flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain",
          collapsed ? "gap-1 p-2" : "gap-5 p-3",
        )}
      >
        {Object.entries(sections).map(([section, items]) => (
          <div key={section}>
            {!collapsed ? (
              <Text
                variant="micro-legal"
                tone="muted-48"
                className="mb-2 block px-3 tracking-[0.12em] uppercase"
              >
                {section}
              </Text>
            ) : null}
            <div className={cn("flex flex-col", collapsed ? "gap-1" : "gap-0.5")}>
              {items.map((item) => (
                <NavItem key={item.id} item={item} collapsed={collapsed} />
              ))}
            </div>
          </div>
        ))}
      </nav>
      {showPlanCard && !collapsed ? (
        <div className="shrink-0 p-4">
          <div className="rounded-ds-lg bg-ds-surface-pearl/80 p-3">
            <Text variant="caption-strong" as="p">
              Plano Pro
            </Text>
            <Text variant="fine-print" tone="muted-80" className="mt-1 block">
              Showcase mock · tokens Apple
            </Text>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function MobileNavDrawer({
  open,
  onClose,
  sections,
  stickyTopOffsetPx,
  logo,
  showPlanCard: _showPlanCard = false,
  onLogoClick,
  accentStyle,
}: {
  open: boolean;
  onClose: () => void;
  sections: Record<string, AppNavItem[]>;
  stickyTopOffsetPx: number;
  logo?: ReactNode;
  showPlanCard?: boolean;
  onLogoClick?: () => void;
  accentStyle?: { backgroundColor: string; backgroundImage: string };
}) {
  void _showPlanCard;
  useBodyScrollLock(open);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open || typeof document === "undefined") return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[280] md:hidden"
      style={{ top: stickyTopOffsetPx }}
      data-ds-mobile-nav
    >
      <button
        type="button"
        aria-label="Fechar menu"
        className="absolute inset-0 bg-ds-surface-black/40 backdrop-blur-[2px]"
        onClick={onClose}
      />
      <aside
        id="ds-mobile-nav"
        role="dialog"
        aria-modal
        aria-label="Navegação"
        className={cn(
          "ds-shell-chrome absolute inset-y-0 left-0 flex w-[min(288px,88vw)] flex-col border-r border-ds-hairline shadow-[0_8px_40px_rgba(0,0,0,0.18)]",
          !accentStyle && "bg-ds-canvas",
        )}
        style={accentStyle}
      >
        <div className="flex h-14 shrink-0 items-center justify-between gap-2 border-b border-ds-hairline px-4">
          <BrandMark
            logo={logo}
            onLogoClick={
              onLogoClick
                ? () => {
                    onLogoClick();
                    onClose();
                  }
                : undefined
            }
          />
          <button
            type="button"
            onClick={onClose}
            className="inline-flex size-11 cursor-pointer items-center justify-center rounded-ds-md text-ds-ink-muted-80 transition-colors hover:bg-ds-surface-pearl hover:text-ds-ink"
            aria-label="Fechar menu"
          >
            <CloseGlyph className="size-4" />
          </button>
        </div>
        <nav className="flex flex-1 flex-col gap-5 overflow-y-auto p-3">
          {Object.entries(sections).map(([section, items]) => (
            <div key={section}>
              <Text
                variant="micro-legal"
                tone="muted-48"
                className="mb-2 block px-3 tracking-[0.12em] uppercase"
              >
                {section}
              </Text>
              <div className="flex flex-col gap-0.5">
                {items.map((item) => (
                  <NavItem key={item.id} item={item} />
                ))}
              </div>
            </div>
          ))}
        </nav>
      </aside>
    </div>,
    document.body,
  );
}

function readSidebarCollapsed(fallback: boolean): boolean {
  if (typeof window === "undefined") return fallback;
  try {
    const stored = window.localStorage.getItem(SIDEBAR_COLLAPSED_KEY);
    if (stored === "1") return true;
    if (stored === "0") return false;
  } catch {
    /* ignore */
  }
  return fallback;
}

export function AppShell({
  title: _title = "Lumen DS",
  navItems,
  userName = "Ana Silva",
  logo,
  collapsedLogo,
  onLogoClick,
  onLogout,
  onOpenProfile,
  onOpenSettings,
  onOpenNotifications,
  notifications = [],
  breadcrumb,
  searchItems = [],
  searchPlaceholder = "Buscar…",
  topbarStart,
  topbarExtra,
  children,
  className,
  notificationCount,
  stickyTopOffsetPx = 0,
  theme = "light",
  navLayout = "vertical",
  brand = "apple",
  defaultSidebarCollapsed = false,
  showPlanCard = false,
}: AppShellProps) {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(() =>
    readSidebarCollapsed(defaultSidebarCollapsed),
  );

  const toggleSidebarCollapsed = () => {
    setSidebarCollapsed((value) => {
      const next = !value;
      try {
        window.localStorage.setItem(SIDEBAR_COLLAPSED_KEY, next ? "1" : "0");
      } catch {
        /* ignore */
      }
      return next;
    });
  };

  const sections = groupNav(navItems);
  const mobileSections = useMemo(
    () => groupNav(withNavClose(navItems, () => setMobileNavOpen(false))),
    [navItems],
  );

  const commandItems = useMemo(() => {
    const fromNav = flattenNavForSearch(navItems);
    const seen = new Set(fromNav.map((item) => item.id));
    const extras = searchItems.filter((item) => !seen.has(item.id));
    return [...fromNav, ...extras];
  }, [navItems, searchItems]);

  const shellMinHeight =
    stickyTopOffsetPx > 0 ? `calc(100vh - ${stickyTopOffsetPx}px)` : "100vh";
  const isTopNav =
    navLayout === "horizontal" || navLayout === "horizontal-single";
  const isHorizontalSingle = navLayout === "horizontal-single";
  /**
   * Dark: chrome preto sólido.
   * Semi-dark: chrome com tint do accent — sidebar (vertical) ou topbar (horizontal);
   * conteúdo + topbar vertical ficam claros.
   */
  const topbarIsDark =
    theme === "dark" || (theme === "semi-dark" && isTopNav);
  /** Semi-dark: accent flat + filtro preto por cima. */
  const accentChromeStyle =
    theme === "semi-dark"
      ? {
          backgroundColor: "var(--color-ds-primary)",
          backgroundImage: "linear-gradient(rgb(0 0 0 / 0.48), rgb(0 0 0 / 0.48))",
          boxShadow: "none",
        }
      : undefined;
  const topbarSurfaceClass =
    theme === "dark"
      ? "bg-ds-canvas-parchment"
      : theme === "semi-dark" && isTopNav
        ? undefined
        : "bg-ds-canvas/80";
  const sidebarSurfaceClass =
    theme === "semi-dark"
      ? undefined
      : theme === "dark"
        ? "bg-ds-canvas-parchment"
        : "bg-ds-canvas/80";

  useEffect(() => {
    const onResize = () => {
      if (window.matchMedia("(min-width: 768px)").matches) {
        setMobileNavOpen(false);
      }
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const userMenuItems: DropdownItem[] = [
    ...(onOpenProfile
      ? [
          {
            id: "profile",
            label: "Perfil",
            onSelect: () => onOpenProfile(),
          } satisfies DropdownItem,
        ]
      : []),
    ...(onOpenSettings
      ? [
          {
            id: "settings",
            label: "Configurações",
            onSelect: () => onOpenSettings(),
          } satisfies DropdownItem,
        ]
      : []),
    {
      id: "logout",
      label: "Sair",
      danger: true,
      onSelect: () => onLogout?.(),
    },
  ];

  const menuButton = !isTopNav ? (
    <button
      type="button"
      onClick={() => setMobileNavOpen(true)}
      className="inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-ds-md border-0 bg-transparent text-ds-ink transition-colors hover:bg-ds-surface-pearl md:hidden"
      aria-label="Abrir menu"
      aria-expanded={mobileNavOpen}
      aria-controls="ds-mobile-nav"
    >
      <MenuGlyph className="size-5" />
    </button>
  ) : null;

  const closeMobileNav = () => setMobileNavOpen(false);

  const topActions = (
    <div className="ml-auto flex shrink-0 items-center gap-2">
      {topbarExtra}
      {onOpenNotifications || notifications.length > 0 ? (
        <NotificationsMenu
          items={notifications}
          unreadCount={notificationCount}
          onViewAll={onOpenNotifications}
        />
      ) : null}
      <DropdownMenu
        trigger={
          <button
            type="button"
            className="inline-flex h-10 shrink-0 cursor-pointer items-center gap-2 rounded-ds-pill border border-ds-hairline bg-ds-surface-pearl px-2.5 text-ds-ink transition-colors hover:opacity-90"
            aria-label={`Conta de ${userName}`}
          >
            <Avatar name={userName} size="sm" />
            <Text variant="caption" className="hidden text-ds-ink sm:inline">
              {userName}
            </Text>
          </button>
        }
        items={userMenuItems}
      />
    </div>
  );

  return (
    <div
      className={cn("ds-shell-root", className)}
      data-ds-theme={theme}
      data-ds-nav={navLayout}
      data-ds-brand={brand}
      style={{ minHeight: shellMinHeight }}
    >
      <div
        className={cn(
          "flex",
          isTopNav ? "min-h-[inherit] flex-col" : "min-h-[inherit]",
        )}
      >
        {!isTopNav ? (
          <aside
            className={cn(
              "ds-shell-chrome sticky z-20 hidden shrink-0 self-start border-r border-ds-hairline transition-[width] duration-200 ease-out md:flex md:flex-col",
              sidebarSurfaceClass,
              theme === "dark" && "backdrop-blur-xl",
            )}
            style={{
              top: stickyTopOffsetPx,
              height:
                stickyTopOffsetPx > 0
                  ? `calc(100vh - ${stickyTopOffsetPx}px)`
                  : "100vh",
              width: sidebarCollapsed
                ? SIDEBAR_WIDTH_COLLAPSED
                : SIDEBAR_WIDTH_EXPANDED,
              ...accentChromeStyle,
            }}
          >
            <SidebarNav
              sections={sections}
              logo={logo}
              collapsedLogo={collapsedLogo}
              showPlanCard={showPlanCard}
              onLogoClick={onLogoClick}
              collapsed={sidebarCollapsed}
              onToggleCollapsed={toggleSidebarCollapsed}
            />
          </aside>
        ) : null}

        <div className="flex min-w-0 flex-1 flex-col">
          <header
            className={cn(
              "sticky z-30 shrink-0 border-b border-ds-hairline",
              topbarIsDark && "ds-shell-chrome",
              topbarSurfaceClass,
              theme !== "semi-dark" && "backdrop-blur-xl backdrop-saturate-150",
              isHorizontalSingle
                ? "flex h-14 items-center gap-2 px-3 sm:gap-3 sm:px-4 md:gap-4 md:px-6"
                : isTopNav
                  ? "flex flex-col"
                  : "flex h-14 items-center gap-2 px-3 sm:gap-3 sm:px-4 md:gap-4 md:px-6",
            )}
            style={{
              top: stickyTopOffsetPx,
              ...(topbarIsDark && theme === "semi-dark"
                ? accentChromeStyle
                : undefined),
            }}
          >
            {isHorizontalSingle ? (
              <>
                <BrandMark logo={logo} onLogoClick={onLogoClick} />
                <nav
                  className="flex min-w-0 flex-1 items-center gap-2 overflow-x-auto [scrollbar-width:none] md:gap-2.5 [&::-webkit-scrollbar]:hidden"
                  aria-label="Navegação principal"
                >
                  {navItems.map((item) => (
                    <NavItem key={item.id} item={item} compact />
                  ))}
                </nav>
                <div className="hidden shrink-0 lg:block">
                  <CommandSearch
                    items={commandItems}
                    placeholder={searchPlaceholder}
                    className="max-w-[14rem] border border-ds-hairline bg-ds-canvas/40"
                  />
                </div>
                {topActions}
              </>
            ) : isTopNav ? (
              <>
                <div className="flex h-14 items-center gap-3 px-4 md:gap-4 md:px-6">
                  <BrandMark logo={logo} onLogoClick={onLogoClick} />
                  <div className="hidden min-w-0 flex-1 md:block md:pl-2">
                    <CommandSearch
                      items={commandItems}
                      placeholder={searchPlaceholder}
                    />
                  </div>
                  {topActions}
                </div>
                <nav
                  className="flex gap-2 overflow-x-auto border-t border-ds-hairline px-4 py-2.5 [scrollbar-width:none] md:gap-2.5 md:px-6 [&::-webkit-scrollbar]:hidden"
                  aria-label="Navegação principal"
                >
                  {navItems.map((item) => (
                    <NavItem key={item.id} item={item} compact />
                  ))}
                </nav>
              </>
            ) : (
              <>
                {menuButton}
                {topbarStart ? (
                  <div className="flex min-w-0 flex-1 items-center gap-2">
                    <div className="min-w-0 flex-1">{topbarStart}</div>
                    <div className="hidden shrink-0 sm:block sm:max-w-[16rem] sm:flex-1">
                      <CommandSearch
                        items={commandItems}
                        placeholder={searchPlaceholder}
                      />
                    </div>
                  </div>
                ) : (
                  <div className="min-w-0 flex-1">
                    <CommandSearch
                      items={commandItems}
                      placeholder={searchPlaceholder}
                    />
                  </div>
                )}
                {topActions}
              </>
            )}
          </header>
          <main
            className={cn(
              "ds-shell-main flex-1 overflow-auto",
              // Top mais baixo que as laterais: o PageHeader/breadcrumb já abrem a página.
              "px-4 pb-4 pt-3 md:px-6 md:pb-6 md:pt-3.5 lg:px-8 lg:pb-8 lg:pt-4",
            )}
          >
            {breadcrumb && breadcrumb.length > 0 ? (
              <Breadcrumb items={breadcrumb} className="mb-3" />
            ) : null}
            {children}
          </main>
        </div>
      </div>

      {!isTopNav ? (
        <MobileNavDrawer
          open={mobileNavOpen}
          onClose={closeMobileNav}
          sections={mobileSections}
          logo={logo}
          showPlanCard={showPlanCard}
          stickyTopOffsetPx={stickyTopOffsetPx}
          onLogoClick={onLogoClick}
          accentStyle={accentChromeStyle}
        />
      ) : null}
    </div>
  );
}
