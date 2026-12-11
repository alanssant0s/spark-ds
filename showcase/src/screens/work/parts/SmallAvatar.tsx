import { MemberAvatar } from "./MemberAvatar";
import { cn } from "@ds/lib/cn";

export type SmallAvatarSize = "2xs" | "xs" | "sm" | "md";

export type SmallAvatarProps = {
  name: string;
  /** `2xs` = 16px, `xs` = 20px, `sm` = 24px, `md` = 28px (o `Avatar` do DS começa em 32px). */
  size?: SmallAvatarSize;
  className?: string;
};

/** Tamanhos forçados com `!` para vencer o `size-*` do `Avatar` (ver Pedidos ao DS: tamanhos 20/24px). */
const SIZE_CLASS: Record<SmallAvatarSize, string> = {
  "2xs": "size-4! text-[7px]!",
  xs: "size-5! text-[8px]!",
  sm: "size-6! text-[10px]!",
  md: "size-7! text-[11px]!",
};

/** Avatar de foto compacto, para tabelas e metadados. */
export function SmallAvatar({ name, size = "sm", className }: SmallAvatarProps) {
  return <MemberAvatar name={name} size="sm" className={cn("shrink-0", SIZE_CLASS[size], className)} />;
}
