import type { BrandName } from "@/data/dashboards/types";

export type { BrandName };

const BROWSER_BRANDS: ReadonlySet<BrandName> = new Set<BrandName>(["chrome", "firefox", "safari", "opera", "edge", "brave", "tor", "other"]);

/** Navegadores sem logotipo próprio usam o globo do Paces. */
const BROWSER_FILE: Partial<Record<BrandName, string>> = { other: "globe" };

function brandSrc(name: BrandName): string {
  if (BROWSER_BRANDS.has(name)) return `${import.meta.env.BASE_URL}images/browsers/${BROWSER_FILE[name] ?? name}.svg`;
  return `${import.meta.env.BASE_URL}images/logos/${name}.svg`;
}

export type BrandIconProps = {
  name: BrandName;
  /** Altura do logotipo (24px para redes, 26px para navegadores no Paces). */
  className?: string;
};

/** Logotipo colorido de rede social ou navegador, igual ao `<img>` do Paces. */
export function BrandIcon({ name, className = "h-6" }: BrandIconProps) {
  return <img src={brandSrc(name)} alt="" className={`me-1.25 max-w-fit ${className}`} />;
}
