import { useMemo } from "react";

export type ChartPalette = {
  primary: string;
  secondary: string;
  success: string;
  info: string;
  warning: string;
  danger: string;
  ink: string;
  mutedText: string;
  hairline: string;
  fontFamily: string;
  /** Fonte dos títulos/legendas (Google Sans no Paces). */
  secondaryFontFamily: string;
  /** Ordem padrão das séries: primary, success, secondary, info, warning, danger. */
  series: string[];
};

const FALLBACK = "#000000";

function token(styles: CSSStyleDeclaration, name: string): string {
  return styles.getPropertyValue(name).trim() || FALLBACK;
}

/** Lê as cores `ds-*` do `<html>` para os gráficos, sem hex solto no código. */
export function useDocumentPalette(): ChartPalette {
  return useMemo(() => {
    const styles = getComputedStyle(document.documentElement);
    const primary = token(styles, "--color-ds-primary");
    const secondary = token(styles, "--color-ds-secondary");
    const success = token(styles, "--color-ds-success");
    const info = token(styles, "--color-ds-info");
    const warning = token(styles, "--color-ds-warning");
    const danger = token(styles, "--color-ds-danger");
    return {
      primary,
      secondary,
      success,
      info,
      warning,
      danger,
      ink: token(styles, "--color-ds-ink"),
      mutedText: styles.getPropertyValue("--color-ds-body-muted").trim() || token(styles, "--color-ds-ink-muted-48"),
      hairline: token(styles, "--color-ds-hairline"),
      fontFamily: token(styles, "--font-ds-text"),
      secondaryFontFamily: styles.getPropertyValue("--font-ds-secondary").trim() || token(styles, "--font-ds-text"),
      series: [primary, success, secondary, info, warning, danger],
    };
  }, []);
}
