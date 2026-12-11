import type { ReactNode } from "react";
import { Avatar, IconButton } from "@ds";
import { Icon } from "@/components/Icon";
import { avatarSrcFor } from "@/data/ecommerce/avatars";
import type { DateTimeLabel, Person } from "@/data/ecommerce/types";
import { Thumb } from "./Thumb";
import { TEXT_2XS_CLASS } from "./tones";

/** Data com o horário em cinza claro ao lado ("18 Apr, 2025 12:24 PM"). */
export function DateTimeCell({ value, stacked = false, timeClassName = "text-[85%]", timeGap = "", spaced = false }: { value: DateTimeLabel; stacked?: boolean; timeClassName?: string; timeGap?: string; spaced?: boolean }) {
  return (
    <span className={stacked ? "flex flex-col gap-0.5" : "inline"}>
      <span className="text-ds-ink">{value.date}</span>
      {stacked || (timeGap && !spaced) ? null : " "}
      <small className={`text-ds-ink-muted-48 ${timeClassName} ${timeGap}`}>{value.time}</small>
    </span>
  );
}

/**
 * Miniatura + nome + linha secundária ("by: Seller", "SKU: ...").
 * `list` = tabela de produtos (miniatura quadrada, nome em Google Sans); `compact` = miniatura redonda de 32px (reembolsos).
 */
export function ProductCell({ name, caption, size = "size-9", variant = "list", round = false, captionClassName = TEXT_2XS_CLASS, image }: { name: string; caption?: string; size?: string; variant?: "list" | "compact"; round?: boolean; captionClassName?: string; image?: string }) {
  if (variant === "compact") {
    return (
      <span className="flex items-center gap-2.5">
        <Thumb src={image} name={name} className="size-8 rounded-full" />
        <span className="flex min-w-0 flex-col">
          <span className="font-medium">{name}</span>
          {caption ? <span className="text-xs leading-normal text-ds-ink-muted-48">{caption}</span> : null}
        </span>
      </span>
    );
  }
  return (
    <span className="flex items-center gap-5">
      <Thumb src={image} name={name} className={`${size} ${round ? "rounded-full" : "rounded"}`} />
      <span className="flex min-w-0 flex-col">
        <h5 className="font-ds-secondary font-medium leading-normal text-ds-ink">{name}</h5>
        {caption ? <span className={`mt-1.25 text-ds-ink-muted-48 ${captionClassName}`}>{caption}</span> : null}
      </span>
    </span>
  );
}

/** Identificador (pedido, fatura) em Google Sans, com destaque só no hover. */
export function IdLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <h5 className="font-ds-secondary text-sm leading-normal font-medium">
      <a href={href} className="hover:text-ds-primary">
        {children}
      </a>
    </h5>
  );
}

/** Foto (ou iniciais) + nome em Google Sans + e-mail em cinza claro. */
export function PersonCell({ person, subtitle, compact = false, small = false }: { person: Pick<Person, "name"> & Partial<Person>; subtitle?: string; compact?: boolean; small?: boolean }) {
  const secondary = subtitle ?? person.email;
  return (
    <span className="flex items-center gap-2.5">
      <Avatar name={person.name} src={avatarSrcFor(person.name)} size="sm" />
      <span className="flex min-w-0 flex-col">
        {small ? (
          <h6 className="font-ds-secondary text-xs leading-normal font-semibold text-ds-ink">{person.name}</h6>
        ) : (
          <h5 className="font-ds-secondary font-medium leading-normal text-ds-ink">{person.name}</h5>
        )}
        {secondary ? <span className={`text-xs leading-normal text-ds-ink-muted-48 ${compact ? "max-w-36 truncate" : ""}`}>{secondary}</span> : null}
      </span>
    </span>
  );
}

/** Bandeira (emoji) + rótulo. */
/** Selo cinza com bandeira redonda e código do país (coluna Location de vendedores). */
export function FlagBadge({ countryCode }: { countryCode: string }) {
  return (
    <span className="inline-flex items-center rounded-sm bg-ds-canvas-parchment p-1.25 font-ds-text text-sm leading-normal font-semibold text-ds-ink">
      <img src={`${import.meta.env.BASE_URL}images/flags/${countryCode.toLowerCase()}.svg`} alt="" className="me-1.25 size-3 rounded-full" />
      {countryCode}
    </span>
  );
}

export function FlagLabel({ countryCode, label }: { countryCode: string; label?: string }) {
  return (
    <span className="flex items-center gap-2.5">
      <img src={`${import.meta.env.BASE_URL}images/flags/${countryCode.toLowerCase()}.svg`} alt="" className="size-4 rounded-full" />
      <span>{label ?? countryCode}</span>
    </span>
  );
}

const ACTION_BUTTON_CLASS = "size-8! border! border-ds-hairline! bg-ds-canvas! text-ds-ink-muted-80";

export type RowActionsProps = {
  /** Nome do item usado nos rótulos de acessibilidade. */
  subject: string;
  onView?: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
};

/** Visualizar, editar e excluir: o trio padrão das listagens. */
export function RowActions({ subject, onView, onEdit, onDelete }: RowActionsProps) {
  return (
    <span className="inline-flex items-center gap-1.25">
      <IconButton label={`View ${subject}`} className={ACTION_BUTTON_CLASS} onClick={onView}>
        <Icon name="tabler:eye" />
      </IconButton>
      <IconButton label={`Edit ${subject}`} className={ACTION_BUTTON_CLASS} onClick={onEdit}>
        <Icon name="tabler:edit" />
      </IconButton>
      <IconButton label={`Delete ${subject}`} className={ACTION_BUTTON_CLASS} onClick={onDelete}>
        <Icon name="tabler:trash" />
      </IconButton>
    </span>
  );
}

/** Texto secundário em cinza claro. */
export function Muted({ children }: { children: ReactNode }) {
  return <span className="text-ds-ink-muted-48">{children}</span>;
}
