import { PersonAvatar, type PersonAvatarSize } from "./PersonAvatar";

export type PersonCellProps = {
  name: string;
  /** Segunda linha em texto pequeno (e-mail). Sem ele, só nome ao lado do avatar. */
  email?: string;
  size?: PersonAvatarSize;
};

/** Célula de tabela: avatar + nome (+ e-mail). */
export function PersonCell({ name, email, size = "sm" }: PersonCellProps) {
  if (!email) {
    return (
      <span className="flex items-center gap-3">
        <PersonAvatar name={name} size={size} />
        <span className="font-ds-secondary font-medium">{name}</span>
      </span>
    );
  }
  return (
    <span className="flex items-center gap-3">
      <PersonAvatar name={name} size={size} />
      <span className="min-w-0">
        <span className="block font-ds-secondary text-ds-caption font-medium text-ds-ink">{name}</span>
        <span className="block font-ds-text text-ds-fine-print text-ds-ink-muted-48">{email}</span>
      </span>
    </span>
  );
}
