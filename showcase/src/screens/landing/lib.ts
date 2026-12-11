import { useEffect, type CSSProperties } from "react";
import { getAccent, getAccentCssVars, type DsBrand, type DsTheme } from "@ds";
import { BRAND_FONT_FAMILIES } from "./data";

const FONT_LINK_ID = "landing-brand-fonts";
const FONTS_ORIGIN = "https://fonts.googleapis.com/css2";

/** Rola suavemente até uma seção (o hash da URL é usado pelo roteador, então não há âncoras `#id`). */
export function scrollToSection(id: string): void {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

/** Abre uma rota do showcase (`#slug`). */
export function openRoute(slug: string): void {
  window.location.hash = slug;
}

/** Carrega as fontes das outras marcas enquanto a landing está montada. */
export function useBrandFonts(): void {
  useEffect(() => {
    if (document.getElementById(FONT_LINK_ID)) return;
    const link = document.createElement("link");
    link.id = FONT_LINK_ID;
    link.rel = "stylesheet";
    link.href = `${FONTS_ORIGIN}?${BRAND_FONT_FAMILIES.map((family) => `family=${family}`).join("&")}&display=swap`;
    document.head.appendChild(link);
  }, []);
}

/**
 * Cor de destaque da marca como variáveis CSS inline. O accent normalmente é aplicado no `<html>`;
 * aqui ele é escopado a um wrapper, para marca e tema independentes do resto do showcase.
 */
export function brandAccentStyle(brand: DsBrand, theme: DsTheme): CSSProperties {
  return getAccentCssVars(getAccent("blue", brand), theme) as CSSProperties;
}
