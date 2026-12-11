import type { ReactNode } from "react";
import { Card } from "@ds";
import type { PostAuthor } from "@/data/dashboards/social";
import { PostActions, type PostActionsProps } from "./PostActions";
import { PostHeader } from "./PostHeader";

export type PostCardProps = {
  author: PostAuthor;
  menu: { id: string; label: string }[];
  /** Conteúdo entre o cabeçalho e as ações. */
  children: ReactNode;
  /** `null` remove a barra de ações (o corpo já a inclui). */
  actions?: PostActionsProps | null;
};

/** Casca padrão de uma publicação: cabeçalho + corpo + ações. */
export function PostCard({ author, menu, children, actions = {} }: PostCardProps) {
  return (
    <Card>
      <PostHeader author={author} menu={menu} />
      {children}
      {actions ? <PostActions {...actions} /> : null}
    </Card>
  );
}
