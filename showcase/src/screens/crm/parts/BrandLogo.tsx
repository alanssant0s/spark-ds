import { cn } from "@ds/lib/cn";
import { BRANDS } from "@/data/crm/brands";
import type { BrandKey } from "@/data/crm/types";
import { PlainLink } from "./PlainLink";

const VARIANT_CLASS = {
  plain: "size-5",
  boxed: "size-8 rounded-ds-full border border-dashed border-ds-hairline",
  tile: "size-12.5 rounded-ds-xs",
} as const;

/** Tamanho da imagem dentro de cada variante (`size-5` no círculo, ocupa o tile inteiro). */
const IMAGE_CLASS = { plain: "size-5", boxed: "size-5", tile: "size-12.5 rounded-ds-xs" } as const;

export type BrandLogoProps = {
  brand: BrandKey;
  /** `plain` = só o ícone; `boxed` = círculo tracejado do Spark; `tile` = quadrado grande dos cartões de empresa. */
  variant?: "plain" | "boxed" | "tile";
  className?: string;
};

/** Logotipo SVG da empresa; marcas sem arquivo caem para a inicial. */
export function BrandLogo({ brand, variant = "plain", className }: BrandLogoProps) {
  const { label, logo } = BRANDS[brand];
  return (
    <span
      role="img"
      aria-label={label}
      className={cn(
        "inline-flex shrink-0 items-center justify-center",
        VARIANT_CLASS[variant],
        className,
      )}
    >
      {logo ? (
        <img src={`${import.meta.env.BASE_URL}images/logos/${logo}.svg`} alt="" className={IMAGE_CLASS[variant]} />
      ) : (
        <span aria-hidden className="font-ds-text text-ds-caption font-bold">
          {label.charAt(0)}
        </span>
      )}
    </span>
  );
}

export type BrandCellProps = {
  brand: BrandKey;
  name: string;
};

/** Logotipo + nome da empresa, como nas colunas "Company", "Send To" e "Client". */
export function BrandCell({ brand, name }: BrandCellProps) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <BrandLogo brand={brand} variant="boxed" />
      <PlainLink>{name}</PlainLink>
    </span>
  );
}
