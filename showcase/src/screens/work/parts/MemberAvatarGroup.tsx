import { MemberAvatar } from "./MemberAvatar";
import { SmallAvatar } from "./SmallAvatar";

const EXTRA_SIZE_CLASS = { xs: "size-6 text-[10px]", sm: "size-8", md: "size-10" } as const;

export type MemberAvatarGroupProps = {
  names: readonly string[];
  /** Membros além dos visíveis: vira o contador "+N". */
  extra?: number;
  /** `xs` = 24px (listas em tabela), `sm` = 32px, `md` = 40px. */
  size?: "xs" | "sm" | "md";
};

/** Pilha de avatares (fotos) sobrepostos, com contador opcional. */
export function MemberAvatarGroup({ names, extra = 0, size = "sm" }: MemberAvatarGroupProps) {
  return (
    <div className="flex items-center">
      {names.map((name, index) => (
        <span
          key={`${name}-${index}`}
          title={name}
          className={`inline-flex rounded-ds-full ${index > 0 ? (size === "xs" ? "-ms-1.5" : "-ms-2") : ""}`}
        >
          {size === "xs" ? <SmallAvatar name={name} /> : <MemberAvatar name={name} size={size} />}
        </span>
      ))}
      {extra > 0 ? (
        <span
          className={`-ms-2 inline-flex items-center justify-center rounded-ds-full bg-ds-primary font-ds-text text-ds-caption font-bold text-ds-on-primary ${EXTRA_SIZE_CLASS[size]}`}
        >
          {`${extra}+`}
        </span>
      ) : null}
    </div>
  );
}
