import { useEffect, useMemo, useState, type CSSProperties, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { cn } from "../../lib/cn";
import {
  ChevronDownGlyph,
  CloseGlyph,
  MenuGlyph,
  NavArrowGlyph,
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
/** Paces `--sidenav-width` / `--sidenav-width-sm`. O toggle continua o mesmo. */
const SIDEBAR_WIDTH_EXPANDED = 245;
const SIDEBAR_WIDTH_COLLAPSED = 75;
/** Paces `--sidenav-width-md` (tamanho "compact"). */
const SIDEBAR_WIDTH_COMPACT = 200;

/**
 * Variações de layout do shell (espelham os `data-*` do Paces). Cada uma vira um
 * atributo `data-ds-*` no root; as cores ficam em `brands.css`.
 */
export type AppShellVariant = {
  sidebarColor?: "dark" | "light" | "gray" | "gradient" | "image";
  topbarColor?: "light" | "gray" | "dark" | "gradient";
  /** `compact` estreita a sidebar; `on-hover` fica em trilho e abre ao passar o mouse; `offcanvas` esconde no desktop. */
  sidebarSize?: "default" | "compact" | "on-hover" | "offcanvas";
  /** `boxed` limita a largura do layout e centraliza. */
  width?: "fluid" | "boxed";
  /** `scrollable` faz sidebar e topbar rolarem com a página. */
  position?: "fixed" | "scrollable";
  /** `false` esconde os ícones da sidebar. */
  sidebarIcons?: boolean;
  /** Linha vertical à esquerda dos submenus. */
  sidebarLines?: boolean;
};

export type AppNavBadge = {
  label: string;
  tone?: "danger" | "success" | "primary";
};

export type AppNavItem = {
  id: string;
  label: string;
  active?: boolean;
  onSelect?: () => void;
  icon?: ReactNode;
  section?: string;
  /** Selo à direita do rótulo (ex.: "New"). */
  badge?: AppNavBadge;
  children?: AppNavItem[];
};

export type AppShellProps = {
  title?: string;
  navItems: AppNavItem[];
  userName?: string;
  /** Cargo exibido sob o nome no topbar. */
  userRole?: string;
  /** Foto do usuário (cai para iniciais). */
  userAvatarSrc?: string;
  /** Menu da conta; sem isso, usa Perfil/Configurações/Sair. */
  userMenu?: { title?: ReactNode; items: DropdownItem[] };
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
  /** Links/menus logo após a busca (ex.: "Mega Menu", "Apps"). */
  topbarNav?: ReactNode;
  /** Ações entre as notificações e o menu da conta (tela cheia, idioma…). */
  topbarTrailing?: ReactNode;
  /** Rodapé da área de conteúdo, fora do padding do `main` (largura total, abaixo da página). */
  footer?: ReactNode;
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
  /** Variações de layout (cores, largura, tamanho da sidebar). */
  variant?: AppShellVariant;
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

/** Recuo do texto de itens de submenu; `depth` 1 = primeiro submenu. */
function navIndentStyle(depth: number): CSSProperties | undefined {
  if (depth < 1) return undefined;
  return {
    paddingLeft: `calc(var(--ds-nav-indent, 2.5rem) + var(--ds-nav-indent-step, 0rem) * ${depth - 1})`,
  };
}

const NAV_BADGE_TONE: Record<NonNullable<AppNavBadge["tone"]>, string> = {
  danger: "bg-ds-danger",
  success: "bg-ds-success",
  primary: "bg-ds-primary",
};

function NavBadge({ badge }: { badge: AppNavBadge }) {
  return (
    <span
      className={cn(
        "ml-auto rounded-ds-xs px-1.5 py-px font-ds-secondary text-[0.65625rem] leading-normal font-bold text-ds-on-primary",
        NAV_BADGE_TONE[badge.tone ?? "danger"],
      )}
    >
      {badge.label}
    </span>
  );
}

function NavLeaf({
  item,
  compact = false,
  depth = 0,
  collapsed = false,
}: {
  item: AppNavItem;
  compact?: boolean;
  /** 0 = item de topo; 1+ = submenu (sem ícone, recuado). */
  depth?: number;
  collapsed?: boolean;
}) {
  const nested = depth > 0;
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
            : "bg-transparent text-ds-ink-muted-80 hover:bg-ds-surface-pearl hover:text-[var(--ds-nav-hover-fg,var(--color-ds-ink))]",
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
          : cn("w-full gap-3 rounded-ds-md px-2.5", nested ? "py-1.75 pr-2.5" : "py-2.5"),
        item.active
          ? cn(
              nested
                ? "bg-[var(--ds-nav-sub-active-bg,var(--ds-nav-active-bg,var(--color-ds-primary)))]"
                : "bg-[var(--ds-nav-active-bg,var(--color-ds-primary))]",
              nested
                ? "text-[var(--ds-nav-sub-active-fg,var(--ds-nav-active-fg,var(--color-ds-on-primary)))]"
                : "text-[var(--ds-nav-active-fg,var(--color-ds-on-primary))]",
              !compact &&
                !nested &&
                "shadow-[0_8px_24px_color-mix(in_srgb,var(--color-ds-primary)_22%,transparent)]",
            )
          : "bg-transparent text-ds-ink-muted-80 hover:bg-ds-surface-pearl hover:text-[var(--ds-nav-hover-fg,var(--color-ds-ink))]",
      )}
      style={compact ? undefined : navIndentStyle(depth)}
    >
      {item.icon ? (
        <span
          data-ds-nav-icon
          className={cn(
            "inline-flex size-4.5 shrink-0 items-center justify-center",
            // Sidebar vertical (Paces): o ícone usa a mesma cor do texto, sem esmaecer.
            compact && !item.active && "opacity-70 group-hover:opacity-100",
          )}
          aria-hidden
        >
          {item.icon}
        </span>
      ) : null}
      <span
        className={cn(
          "font-ds-secondary leading-tight whitespace-nowrap",
          nested ? "text-ds-nav-sub font-normal" : "text-ds-nav-link font-medium",
        )}
      >
        {item.label}
      </span>
      {item.badge ? <NavBadge badge={item.badge} /> : null}
    </button>
  );
}

/** Título de seção da sidebar ("MAIN", "APPS"). */
function NavSectionTitle({ children }: { children: ReactNode }) {
  return (
    <span className="mb-1 block px-3 py-2.5 font-ds-secondary text-ds-nav-section font-bold tracking-[0.1em] text-ds-ink-muted-48 uppercase">
      {children}
    </span>
  );
}

/** Expandido: accordion inline. */
function NavBranch({ item, depth = 0 }: { item: AppNavItem; depth?: number }) {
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
          "group flex w-full cursor-pointer items-center gap-3 rounded-ds-md border-0 px-2.5 text-left transition-all duration-200",
          depth > 0 ? "py-1.75" : "py-2.5",
          childActive
            ? "bg-[var(--ds-nav-active-bg,var(--color-ds-surface-pearl))] text-ds-ink"
            : "bg-transparent text-ds-ink-muted-80 hover:bg-ds-surface-pearl hover:text-[var(--ds-nav-hover-fg,var(--color-ds-ink))]",
        )}
        style={navIndentStyle(depth)}
        aria-expanded={open}
      >
        {item.icon ? (
          <span
            data-ds-nav-icon
            className="inline-flex size-4.5 shrink-0 items-center justify-center"
            aria-hidden
          >
            {item.icon}
          </span>
        ) : null}
        <span
          className={cn(
            "flex-1 font-ds-secondary leading-tight",
            depth > 0 ? "text-ds-nav-sub font-normal" : "text-ds-nav-link font-medium",
          )}
        >
          {item.label}
        </span>
        {/* No Paces o selo substitui a seta (`.menu-arrow` só aparece sem badge). */}
        {item.badge ? <NavBadge badge={item.badge} /> : <NavArrowGlyph open={open} className="ml-auto" />}
      </button>
      {open && item.children ? (
        <div data-ds-nav-sub className="mt-1 flex flex-col gap-1.25">
          {item.children.map((child) =>
            child.children?.length ? (
              <NavBranch key={child.id} item={child} depth={depth + 1} />
            ) : (
              <NavLeaf key={child.id} item={child} depth={depth + 1} />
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
              : "bg-transparent text-ds-ink-muted-80 hover:bg-ds-surface-pearl hover:text-[var(--ds-nav-hover-fg,var(--color-ds-ink))]",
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
  hideToggle = false,
}: {
  sections: Record<string, AppNavItem[]>;
  showPlanCard?: boolean;
  logo?: ReactNode;
  collapsedLogo?: ReactNode;
  onLogoClick?: () => void;
  collapsed: boolean;
  onToggleCollapsed: () => void;
  /** Esconde o botão de ocultar/abrir (modo on-hover controla sozinho). */
  hideToggle?: boolean;
}) {
  return (
    <div className="flex h-full min-h-0 flex-col">
      <div
        className={cn(
          "flex shrink-0",
          collapsed
            ? "flex-col items-center gap-2 px-2 py-3"
            : "h-[var(--ds-topbar-height,3.5rem)] items-center justify-between gap-2 px-3",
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
            {hideToggle ? null : <button
              type="button"
              onClick={onToggleCollapsed}
              title="Abrir menu"
              aria-label="Abrir menu"
              className="inline-flex size-8 cursor-pointer items-center justify-center rounded-ds-md border-0 bg-ds-surface-pearl p-0 text-ds-ink-muted-80 transition-colors hover:text-ds-ink"
            >
              <SidebarExpandGlyph className="size-[18px]" />
            </button>}
          </>
        ) : (
          <>
            <div className="flex h-8 min-w-0 flex-1 items-center">
              <BrandMark logo={logo} onLogoClick={onLogoClick} size={32} />
            </div>
            {hideToggle ? null : <button
              type="button"
              onClick={onToggleCollapsed}
              title="Ocultar menu"
              aria-label="Ocultar menu"
              className="inline-flex size-8 shrink-0 cursor-pointer items-center justify-center self-center rounded-ds-md border-0 bg-ds-surface-pearl p-0 text-ds-ink-muted-80 transition-colors hover:text-ds-ink"
            >
              <SidebarCollapseGlyph className="size-[18px]" />
            </button>}
          </>
        )}
      </div>
      <nav
        className={cn(
          "ds-sidenav-scroll flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain",
          collapsed ? "gap-1 p-2" : "gap-1.25 px-2.5 pb-4",
        )}
      >
        {Object.entries(sections).map(([section, items]) => (
          <div key={section}>
            {!collapsed ? (
              <NavSectionTitle>{section}</NavSectionTitle>
            ) : null}
            <div className="flex flex-col gap-1.25">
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
  allowDesktop = false,
}: {
  open: boolean;
  onClose: () => void;
  sections: Record<string, AppNavItem[]>;
  stickyTopOffsetPx: number;
  logo?: ReactNode;
  showPlanCard?: boolean;
  onLogoClick?: () => void;
  accentStyle?: { backgroundColor: string; backgroundImage: string };
  /** Mostra o drawer também em telas largas (sidebar offcanvas). */
  allowDesktop?: boolean;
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
      className={cn("fixed inset-0 z-[280]", !allowDesktop && "md:hidden")}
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
          "ds-shell-chrome ds-sidenav absolute inset-y-0 left-0 flex w-[min(245px,88vw)] flex-col border-r border-ds-hairline shadow-[0_8px_40px_rgba(0,0,0,0.18)]",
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
        <nav className="flex flex-1 flex-col gap-5 overflow-y-auto px-2.5 py-3">
          {Object.entries(sections).map(([section, items]) => (
            <div key={section}>
              <NavSectionTitle>{section}</NavSectionTitle>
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
  title: _title = "Spark DS",
  navItems,
  userName = "Ana Silva",
  userRole,
  userAvatarSrc,
  userMenu,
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
  topbarNav,
  topbarTrailing,
  footer,
  children,
  className,
  notificationCount,
  stickyTopOffsetPx = 0,
  theme = "light",
  navLayout = "vertical",
  brand = "paces",
  defaultSidebarCollapsed = false,
  showPlanCard = false,
  variant,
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

  const sidebarSize = variant?.sidebarSize ?? "default";
  const isOnHover = sidebarSize === "on-hover";
  const isOffcanvas = sidebarSize === "offcanvas";
  const [sidebarHovered, setSidebarHovered] = useState(false);
  /** On-hover é um trilho que abre sobre o conteúdo; ignora o estado salvo. */
  const sidebarIsCollapsed = isOnHover ? !sidebarHovered : sidebarCollapsed;
  const sidebarFlowWidth =
    isOnHover || sidebarCollapsed
      ? SIDEBAR_WIDTH_COLLAPSED
      : sidebarSize === "compact"
        ? SIDEBAR_WIDTH_COMPACT
        : SIDEBAR_WIDTH_EXPANDED;
  const sidebarVisualWidth = isOnHover && sidebarHovered ? SIDEBAR_WIDTH_EXPANDED : sidebarFlowWidth;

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
  const pacesLightSidebar =
    brand === "paces" && theme !== "dark" && theme !== "semi-dark";
  const sidebarSurfaceClass = pacesLightSidebar
    ? undefined
    : theme === "semi-dark"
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
      className={cn(
        "inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-ds-md border-0 bg-transparent text-ds-ink transition-colors hover:bg-ds-surface-pearl",
        !isOffcanvas && "md:hidden",
      )}
      aria-label="Abrir menu"
      aria-expanded={mobileNavOpen}
      aria-controls="ds-mobile-nav"
    >
      <MenuGlyph className="size-5" />
    </button>
  ) : null;

  const closeMobileNav = () => setMobileNavOpen(false);

  const topActions = (
    <div className="ml-auto flex shrink-0 items-center gap-2.5">
      {topbarExtra}
      {onOpenNotifications || notifications.length > 0 ? (
        <NotificationsMenu
          items={notifications}
          unreadCount={notificationCount}
          onViewAll={onOpenNotifications}
        />
      ) : null}
      {topbarTrailing}
      <span aria-hidden className="h-[18px] w-px shrink-0 bg-ds-hairline" />
      <DropdownMenu
        variant="menu"
        header={userMenu?.title}
        trigger={
          <button
            type="button"
            className="inline-flex shrink-0 cursor-pointer items-center gap-3 border-0 bg-transparent px-3 py-1 text-ds-ink-muted-80 transition-colors hover:text-ds-ink"
            aria-label={`Conta de ${userName}`}
          >
            <Avatar name={userName} src={userAvatarSrc} size="sm" />
            <span className="hidden items-center gap-1.5 lg:flex">
              <span className="flex flex-col items-start text-left">
                <span className="font-ds-secondary text-ds-caption font-medium leading-snug">
                  {userName}
                </span>
                {userRole ? (
                  <span className="mb-0.5 font-ds-text text-ds-fine-print leading-none">
                    {userRole}
                  </span>
                ) : null}
              </span>
              <ChevronDownGlyph className="ms-1 size-3.5" />
            </span>
          </button>
        }
        items={userMenu?.items ?? userMenuItems}
      />
    </div>
  );

  return (
    <div
      className={cn("ds-shell-root", className)}
      data-ds-theme={theme}
      data-ds-nav={navLayout}
      data-ds-brand={brand}
      data-ds-sidebar-color={variant?.sidebarColor}
      data-ds-topbar-color={variant?.topbarColor}
      data-ds-sidebar-size={variant?.sidebarSize}
      data-ds-width={variant?.width}
      data-ds-position={variant?.position}
      data-ds-sidebar-icons={variant?.sidebarIcons === false ? "none" : undefined}
      data-ds-sidebar-lines={variant?.sidebarLines ? "true" : undefined}
      style={{ minHeight: shellMinHeight }}
    >
      <div
        className={cn(
          "flex",
          isTopNav ? "min-h-[inherit] flex-col" : "min-h-[inherit]",
        )}
      >
        {!isTopNav && isOnHover ? (
          <div className="hidden shrink-0 md:block" style={{ width: SIDEBAR_WIDTH_COLLAPSED }} aria-hidden />
        ) : null}
        {!isTopNav && !isOffcanvas ? (
          <aside
            onMouseEnter={isOnHover ? () => setSidebarHovered(true) : undefined}
            onMouseLeave={isOnHover ? () => setSidebarHovered(false) : undefined}
            className={cn(
              "ds-shell-chrome ds-sidenav sticky z-20 hidden shrink-0 self-start border-r border-ds-hairline transition-[width] duration-200 ease-out md:flex md:flex-col",
              sidebarSurfaceClass,
              theme === "dark" && "backdrop-blur-xl",
            )}
            style={{
              top: stickyTopOffsetPx,
              height:
                stickyTopOffsetPx > 0
                  ? `calc(100vh - ${stickyTopOffsetPx}px)`
                  : "100vh",
              width: sidebarVisualWidth,
              ...(isOnHover
                ? { position: "fixed", left: 0, zIndex: 40 }
                : null),
              ...accentChromeStyle,
            }}
          >
            <SidebarNav
              sections={sections}
              logo={logo}
              collapsedLogo={collapsedLogo}
              showPlanCard={showPlanCard}
              onLogoClick={onLogoClick}
              collapsed={sidebarIsCollapsed}
              onToggleCollapsed={toggleSidebarCollapsed}
              hideToggle={isOnHover}
            />
          </aside>
        ) : null}

        <div className="flex min-w-0 flex-1 flex-col">
          <header
            className={cn(
              "ds-shell-topbar sticky z-30 shrink-0 border-b border-ds-hairline",
              topbarIsDark && "ds-shell-chrome",
              topbarSurfaceClass,
              theme !== "semi-dark" && "backdrop-blur-xl backdrop-saturate-150",
              isHorizontalSingle
                ? "flex h-14 items-center gap-2 px-3 sm:gap-3 sm:px-4 md:gap-4 md:px-6"
                : isTopNav
                  ? "flex flex-col"
                  : "flex h-[var(--ds-topbar-height,3.5rem)] items-center gap-2.5 px-3 md:px-5",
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
                  <>
                    <div className={cn("min-w-0 flex-1", topbarNav ? "max-w-52" : undefined)}>
                      <CommandSearch
                        items={commandItems}
                        placeholder={searchPlaceholder}
                        className="h-9.25 w-full rounded-ds-pill border border-ds-hairline px-3.5 [&_kbd]:hidden"
                      />
                    </div>
                    {topbarNav}
                  </>
                )}
                {topActions}
              </>
            )}
          </header>
          <main
            className={cn(
              // `overflow-x-clip` não cria um segundo scroll (hidden + y-auto criava); a página rola no documento.
              "ds-shell-main min-w-0 flex-1 overflow-x-clip",
              // Paces: `padding: 0 20px 20px`; o cabeçalho da página (60px) abre o conteúdo.
              "px-5 pb-5",
            )}
          >
            {breadcrumb && breadcrumb.length > 0 ? (
              <Breadcrumb items={breadcrumb} className="mb-3" />
            ) : null}
            {children}
          </main>
          {footer}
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
          allowDesktop={isOffcanvas}
        />
      ) : null}
    </div>
  );
}
