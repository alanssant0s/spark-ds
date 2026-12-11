import type { ReactNode } from "react";
import { Avatar } from "@ds";
import { cn } from "@ds/lib/cn";
import type { PhotoKey } from "@/data/crm/types";

/** Tamanho do avatar e estilo do nome: `md` (size-8, nome em `h5` + subtítulo) ou `sm` (size-6, nome em link simples). */
export type PersonCellSize = "sm" | "md";

const PHOTO_SIZE: Record<PersonCellSize, string> = { sm: "size-6", md: "size-8" };

/** `heading` = nome em `h5` e subtítulo `text-xs`; `link` = nome em texto simples e subtítulo em `small`. */
export type PersonNameStyle = "heading" | "link";

export type PersonCellProps = {
  name: string;
  /** Foto do tema (`public/images/users/<photo>.jpg`). Sem foto, usa as iniciais do `Avatar` do DS. */
  photo?: PhotoKey;
  size?: PersonCellSize;
  /** Padrão: `heading` no tamanho `md`, `link` no `sm`. */
  nameStyle?: PersonNameStyle;
  /** Linha menor abaixo do nome (e-mail, empresa...). */
  subtitle?: ReactNode;
  /** Mostra só o avatar, sem texto (colunas "Assigned"). */
  avatarOnly?: boolean;
  className?: string;
};

/** Avatar (foto ou iniciais) + nome + subtítulo, o padrão das colunas de pessoa. */
export function PersonCell({ name, photo, size = "md", nameStyle, subtitle, avatarOnly = false, className }: PersonCellProps) {
  const asHeading = (nameStyle ?? (size === "md" ? "heading" : "link")) === "heading";
  const gap = "gap-2.5";
  return (
    <span className={cn("inline-flex items-center", gap, className)} title={avatarOnly ? name : undefined}>
      {photo ? (
        <img
          src={`${import.meta.env.BASE_URL}images/users/${photo}.jpg`}
          alt=""
          className={cn("shrink-0 rounded-ds-full object-cover", PHOTO_SIZE[size])}
        />
      ) : (
        <Avatar name={name} size="sm" />
      )}
      {avatarOnly ? null : (
        <span className="flex min-w-0 flex-col">
          {asHeading ? <h5>{name}</h5> : <span className="text-ds-ink">{name}</span>}
          {subtitle && asHeading ? <span className="text-xs text-ds-ink-muted-48">{subtitle}</span> : null}
          {subtitle && !asHeading ? <small className="text-ds-ink-muted-48">{subtitle}</small> : null}
        </span>
      )}
    </span>
  );
}
