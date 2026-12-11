import type { IconifyJSON } from "@iconify/react";
import { Icon } from "@/components/Icon";
import { useIconCollection } from "../../pages/parts/useIconCollection";

const loadFlags = () =>
  import("@iconify-json/flag/icons.json").then((module) => ({ default: module.default as IconifyJSON }));

const FLAG_ASPECT_SUFFIX = "1x1";

export type LanguageFlagProps = {
  /** Código ISO alfa-2 minúsculo, ex.: `us`. */
  code: string;
};

/** Bandeira quadrada de 18px com cantos arredondados (como as `img.h-4.5` do Paces). */
export function LanguageFlag({ code }: LanguageFlagProps) {
  const ready = useIconCollection("flag", loadFlags) !== null;
  return (
    <span aria-hidden className="me-1.5 inline-flex size-4.5 shrink-0">
      {ready ? <Icon name={`flag:${code}-${FLAG_ASPECT_SUFFIX}`} className="size-full rounded-ds-xs" /> : null}
    </span>
  );
}
