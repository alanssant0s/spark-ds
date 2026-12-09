import { MoonGlyph, SunGlyph, type DsTheme } from "@innova/design-system";

const THEME_LABEL: Record<DsTheme, string> = {
  light: "Claro",
  "semi-dark": "Semi-escuro",
  dark: "Escuro",
};

type ThemeToggleProps = {
  theme: DsTheme;
  /** Alterna dark ↔ tema diurno (light ou semi-dark). */
  onToggleDark: () => void;
};

/** Só sol/lua — inclusive no semi-dark. Fica na topbar, ao lado do sino. */
export function ThemeToggle({ theme, onToggleDark }: ThemeToggleProps) {
  const isDark = theme === "dark";
  const nextHint = isDark ? "voltar ao tema anterior" : "ativar escuro";

  return (
    <button
      type="button"
      onClick={onToggleDark}
      className="inline-flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-ds-pill border border-ds-hairline bg-ds-surface-pearl text-ds-ink transition-colors hover:opacity-90"
      aria-label={`Tema: ${THEME_LABEL[theme]}. ${nextHint}`}
      title={`Tema: ${THEME_LABEL[theme]}`}
    >
      {isDark ? (
        <MoonGlyph className="size-5" />
      ) : (
        <SunGlyph className="size-5" />
      )}
    </button>
  );
}
