import { Avatar, type AvatarProps } from "@ds";
import { memberPhotoSrc } from "@/data/work/avatars";

export type MemberAvatarProps = Omit<AvatarProps, "src">;

/** `Avatar` do DS com a foto de perfil do tema (em vez das iniciais). */
export function MemberAvatar(props: MemberAvatarProps) {
  return <Avatar {...props} src={memberPhotoSrc(props.name)} />;
}
