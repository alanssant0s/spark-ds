import { useState, type ReactNode } from "react";
import { cn } from "@ds/lib/cn";
import { Icon } from "@/components/Icon";
import type { AlertAppearance, AlertDismissStyle } from "../../../data/ui/alerts";
import type { Tone } from "../../../data/ui/tones";
import { toneSoft, toneSolid } from "./tones";

export type ToneAlertProps = {
  tone: Tone;
  appearance?: AlertAppearance;
  /** Mostra o botão de fechar; o alerta some com transição ao clicar. */
  dismiss?: AlertDismissStyle;
  /** Classes de borda e espaçamento extras (strings completas). */
  className?: string;
  children: ReactNode;
};

/** Cor de fundo do botão redondo de fechar, por tom. */
const roundCloseClass: Record<Tone, string> = {
  primary: "bg-ds-primary",
  secondary: "bg-ds-secondary",
  success: "bg-ds-success",
  danger: "bg-ds-danger",
  warning: "bg-ds-warning",
  info: "bg-ds-info",
  light: "bg-ds-surface-pearl",
  dark: "bg-ds-ink",
};

/**
 * Alerta plano do Paces: `bg-*\/15` ou sólido, texto no tom, `rounded px-4 py-3`.
 * O `Alert` do DS tem ícone de status e bordas próprias, por isso este bloco é local.
 */
export function ToneAlert({ tone, appearance = "soft", dismiss, className, children }: ToneAlertProps) {
  const [leaving, setLeaving] = useState(false);
  const [removed, setRemoved] = useState(false);
  if (removed) return null;

  return (
    <div
      role="alert"
      onTransitionEnd={() => leaving && setRemoved(true)}
      className={cn(
        "flex items-center rounded-ds-xs px-4 py-3 transition duration-300",
        appearance === "solid" ? toneSolid[tone] : toneSoft[tone],
        leaving && "translate-x-5 opacity-0",
        className,
      )}
    >
      {children}
      {dismiss ? (
        <button
          type="button"
          aria-label="Fechar alerta"
          onClick={() => setLeaving(true)}
          className={cn(
            "ms-auto inline-flex shrink-0 cursor-pointer items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ds-primary-focus",
            dismiss === "round"
              ? cn("size-7.5 rounded-full text-ds-on-primary", roundCloseClass[tone])
              : "h-7.5 text-ds-ink-muted-80",
          )}
        >
          <Icon name="tabler:x" className={dismiss === "round" ? "text-xl" : "text-2xl"} />
        </button>
      ) : null}
    </div>
  );
}

/** Alerta com título, texto, divisor e rodapé (`.p-6`), com ícone opcional. */
export function RichAlert({
  tone,
  icon,
  title,
  children,
}: {
  tone: Tone;
  icon?: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <div role="alert" className={cn("flex gap-3 rounded-ds-xs p-6", toneSoft[tone])}>
      {icon ? <Icon name={icon} className="size-8" /> : null}
      <div className="min-w-0">
        <h4 className="mb-2 text-lg">{title}</h4>
        {children}
      </div>
    </div>
  );
}
