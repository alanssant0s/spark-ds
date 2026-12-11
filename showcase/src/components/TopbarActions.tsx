import { useCallback, useEffect, useState, type ReactNode } from "react";
import { ChevronDownGlyph, DropdownMenu, type DropdownItem, type DsTheme } from "@ds";
import { Icon } from "./Icon";

/** Botão redondo só de ícone (22px), igual aos `.topbar-link` do Spark. */
function TopbarIconButton({
  icon,
  label,
  onClick,
  wide = false,
}: {
  icon: string;
  label: string;
  onClick?: () => void;
  /** 34px de largura (sol e apps no Spark); os demais têm 32px. */
  wide?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={`relative inline-flex ${wide ? "w-8.5" : "w-8"} h-8 shrink-0 cursor-pointer items-center justify-center rounded-ds-pill border-0 bg-transparent text-ds-ink-muted-80 transition-colors hover:bg-ds-surface-pearl hover:text-ds-ink`}
    >
      <Icon name={icon} className="size-[22px]" />
    </button>
  );
}

/** Link de texto com seta que abre um menu ("Mega Menu", "Apps"). */
function TopbarMenuLink({ label, items }: { label: string; items: DropdownItem[] }) {
  return (
    <DropdownMenu
      variant="menu"
      align="left"
      items={items}
      trigger={
        <button
          type="button"
          className="inline-flex cursor-pointer items-center gap-2 rounded-ds-xs border-0 bg-transparent px-2.5 py-1.75 font-ds-text text-ds-body font-medium text-ds-ink-muted-80 transition-colors hover:text-ds-ink"
        >
          {label}
          <ChevronDownGlyph className="size-3.5" />
        </button>
      }
    />
  );
}

type Navigate = (slug: string) => void;

const menuIcon = (name: string): ReactNode => <Icon name={name} className="size-4" />;

function pageItems(navigate: Navigate, pages: Array<[label: string, slug: string, icon: string]>): DropdownItem[] {
  return pages.map(([label, slug, icon]) => ({
    id: slug,
    label,
    icon: menuIcon(icon),
    onSelect: () => navigate(slug),
  }));
}

const MEGA_MENU_PAGES: Array<[string, string, string]> = [
  ["Dashboards", "index", "tabler:layout-dashboard"],
  ["Base UI", "ui-accordions", "tabler:components"],
  ["Forms", "form-elements", "tabler:forms"],
  ["Tables", "tables-datatables-basic", "tabler:table"],
  ["Charts", "charts-apex-line", "tabler:chart-histogram"],
];

const APP_PAGES: Array<[string, string, string]> = [
  ["Calendar", "apps-calendar", "tabler:calendar"],
  ["Chat", "apps-chat", "tabler:message-circle"],
  ["Email", "apps-email-inbox", "tabler:mail"],
  ["File Manager", "apps-file-manager", "tabler:folder"],
  ["Kanban", "apps-projects-kanban", "tabler:layout-kanban"],
];

const LANGUAGES: Array<{ code: string; name: string; iso: string }> = [
  { code: "EN", name: "English", iso: "us" },
  { code: "DE", name: "Deutsch", iso: "de" },
  { code: "IT", name: "Italiano", iso: "it" },
  { code: "ES", name: "Español", iso: "es" },
  { code: "RU", name: "Русский", iso: "ru" },
];

/** Bandeira circular (SVGs em `public/images/flags`). */
function Flag({ iso, className }: { iso: string; className?: string }) {
  return (
    <img
      src={`${import.meta.env.BASE_URL}images/flags/${iso}.svg`}
      alt=""
      aria-hidden
      className={`rounded-full object-cover ${className ?? "size-4.5"}`}
    />
  );
}

/** Links de texto do topbar logo após a busca. */
export function TopbarNav({ navigate }: { navigate: Navigate }) {
  return (
    <div className="hidden items-center gap-2.5 md:flex">
      <TopbarMenuLink label="Mega Menu" items={pageItems(navigate, MEGA_MENU_PAGES)} />
      <TopbarMenuLink label="Apps" items={pageItems(navigate, APP_PAGES)} />
    </div>
  );
}

/** Ações antes do sino: tema claro/escuro e atalho para apps. */
export function TopbarLeading({
  theme,
  onToggleTheme,
  navigate,
}: {
  theme: DsTheme;
  onToggleTheme: () => void;
  navigate: Navigate;
}) {
  const isDark = theme === "dark";
  return (
    <>
      <TopbarIconButton
        icon={isDark ? "tabler:moon" : "tabler:sun"}
        label={isDark ? "Usar tema claro" : "Usar tema escuro"}
        onClick={onToggleTheme}
        wide
      />
      <DropdownMenu
        variant="menu"
        items={pageItems(navigate, APP_PAGES)}
        trigger={<TopbarIconButton icon="tabler:apps" label="Apps" wide />}
      />
    </>
  );
}

/** Tela cheia: alterna e acompanha o estado real do navegador. */
function useFullscreen() {
  const [active, setActive] = useState(() => Boolean(document.fullscreenElement));
  useEffect(() => {
    const sync = () => setActive(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", sync);
    return () => document.removeEventListener("fullscreenchange", sync);
  }, []);
  const toggle = useCallback(() => {
    void (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen());
  }, []);
  return { active, toggle };
}

/** Modo monocromático: aplica `grayscale` no documento. */
function useMonochrome() {
  const [active, setActive] = useState(false);
  useEffect(() => {
    document.documentElement.style.filter = active ? "grayscale(1)" : "";
    return () => {
      document.documentElement.style.filter = "";
    };
  }, [active]);
  return { active, toggle: () => setActive((value) => !value) };
}

/** Ações entre o sino e o menu da conta: tela cheia, monocromático e idioma. */
export function TopbarTrailing() {
  const fullscreen = useFullscreen();
  const monochrome = useMonochrome();
  const [language, setLanguage] = useState(LANGUAGES[0]);

  const languageItems: DropdownItem[] = LANGUAGES.map((entry) => ({
    id: entry.code,
    label: entry.name,
    icon: <Flag iso={entry.iso} className="size-4.5" />,
    onSelect: () => setLanguage(entry),
  }));

  return (
    <>
      <span className="hidden md:inline-flex">
        <TopbarIconButton
          icon={fullscreen.active ? "tabler:minimize" : "tabler:maximize"}
          label="Tela cheia"
          onClick={fullscreen.toggle}
        />
      </span>
      <span className="hidden xl:inline-flex">
        <TopbarIconButton
          icon="tabler:palette"
          label={monochrome.active ? "Desativar modo monocromático" : "Ativar modo monocromático"}
          onClick={monochrome.toggle}
        />
      </span>
      <DropdownMenu
        variant="menu"
        items={languageItems}
        trigger={
          <button
            type="button"
            aria-label="Idioma"
            className="inline-flex cursor-pointer items-center gap-3 border-0 bg-transparent px-1.5 font-ds-text text-ds-body font-bold text-ds-ink-muted-80 transition-colors hover:text-ds-ink"
          >
            <Flag iso={language.iso} />
            {language.code}
          </button>
        }
      />
    </>
  );
}

/** Itens do menu da conta, na ordem e com os ícones do Spark. */
export function buildUserMenu(navigate: Navigate): { title: ReactNode; items: DropdownItem[] } {
  const item = (id: string, label: string, icon: string, slug?: string, extra?: Partial<DropdownItem>): DropdownItem => ({
    id,
    label,
    icon: menuIcon(icon),
    onSelect: () => (slug ? navigate(slug) : undefined),
    ...extra,
  });
  return {
    title: "Welcome back 👋!",
    items: [
      item("profile", "Profile", "tabler:user-circle", "apps-users-profile"),
      item("notifications", "Notifications", "tabler:bell-ringing"),
      item("settings", "Account Settings", "tabler:settings-2"),
      item("support", "Support Center", "tabler:headset"),
      item("lock", "Lock Screen", "tabler:lock", "auth-lock-screen", { dividerBefore: true }),
      item("logout", "Log Out", "tabler:logout", "auth-sign-in"),
    ],
  };
}
