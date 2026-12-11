import { UserAvatar } from "./UserAvatar";

/** Nomes usados para montar a pilha "Shared with" de forma determinística. */
const SHARED_WITH_POOL: readonly string[] = ["Caio Farias", "Iara Leal", "Mark Foster", "Nara Pacheco", "Fran Leal"];

export type AvatarStackProps = { count: number };

/** Pilha de avatares sobrepostos (iniciais), `count` limitado ao tamanho do pool. */
export function AvatarStack({ count }: AvatarStackProps) {
  const names = SHARED_WITH_POOL.slice(0, Math.min(count, SHARED_WITH_POOL.length));
  return (
    <div className="flex items-center -space-x-2" aria-label={`Shared with ${names.length} people`}>
      {names.map((name) => (
        <UserAvatar key={name} name={name} size="xs" className="ring-2 ring-ds-canvas" />
      ))}
    </div>
  );
}
