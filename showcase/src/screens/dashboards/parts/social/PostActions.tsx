import { useState } from "react";
import { Icon } from "@/components/Icon";

const ACTION_CLASS =
  "inline-flex cursor-pointer items-center gap-1.25 rounded-ds-xs border-0 bg-transparent px-3 py-1.25 text-sm font-medium text-ds-ink-muted-48 transition-colors hover:text-ds-ink";

/** `like` alterna "Like"/"Liked!"; `save` alterna "Save"/"Save!". */
export type ToggleKind = "like" | "save";

const TOGGLE_COPY: Record<ToggleKind, { off: string; on: string; offIcon: string; onIcon: string }> = {
  like: { off: "Like", on: "Liked!", offIcon: "tabler:heart", onIcon: "tabler:heart-filled" },
  save: { off: "Save", on: "Save!", offIcon: "tabler:heart", onIcon: "tabler:heart-filled" },
};

export type PostActionsProps = {
  /** Texto do botão de resposta; `null` oculta o botão. */
  replyLabel?: string | null;
  toggleKind?: ToggleKind;
  initiallyOn?: boolean;
  /** Rótulo do estado desligado (ex.: "Like(45)"). */
  offLabel?: string;
  className?: string;
};

/** Barra de ações do post: responder, curtir/salvar (estado local) e compartilhar. */
export function PostActions({
  replyLabel = "Reply",
  toggleKind = "like",
  initiallyOn = true,
  offLabel,
  className = "mt-2.5",
}: PostActionsProps) {
  const [on, setOn] = useState(initiallyOn);
  const copy = TOGGLE_COPY[toggleKind];

  return (
    <div className={`flex flex-wrap items-center ${className}`}>
      {replyLabel ? (
        <button type="button" className={ACTION_CLASS}>
          <Icon name="tabler:corner-up-left" /> {replyLabel}
        </button>
      ) : null}
      <button type="button" className={ACTION_CLASS} aria-pressed={on} onClick={() => setOn((value) => !value)}>
        <Icon name={on ? copy.onIcon : copy.offIcon} className={on ? "text-ds-danger" : undefined} />
        {on ? copy.on : (offLabel ?? copy.off)}
      </button>
      <button type="button" className={ACTION_CLASS}>
        <Icon name="tabler:share" /> Share
      </button>
    </div>
  );
}
