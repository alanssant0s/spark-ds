import type { ReactNode } from "react";
import { cn } from "../../lib/cn";
import { CloseGlyph } from "../../lib/icons";
import { Text } from "../Text";
import { FeedbackIcon } from "../feedback/FeedbackIcon";
import { alertSurfaceClass, type AlertTone } from "../feedback/tones";

export type { AlertTone };

export type AlertProps = {
  tone?: AlertTone;
  title?: string;
  children: ReactNode;
  /** Ação opcional à direita (botão / link). */
  action?: ReactNode;
  /** Se definido, mostra botão de fechar. */
  onClose?: () => void;
  className?: string;
};

export function Alert({
  tone = "info",
  title,
  children,
  action,
  onClose,
  className,
}: AlertProps) {
  return (
    <div
      role="alert"
      className={cn(
        "flex gap-3 rounded-ds-lg border px-4 py-3",
        alertSurfaceClass[tone],
        className,
      )}
    >
      <FeedbackIcon tone={tone} className="mt-0.5" />
      <div className="min-w-0 flex-1">
        {title ? (
          <Text variant="body-strong" as="p" className="mb-0.5 text-ds-ink">
            {title}
          </Text>
        ) : null}
        <Text variant="body" as="div" className="text-ds-ink">
          {children}
        </Text>
        {action ? <div className="mt-2.5">{action}</div> : null}
      </div>
      {onClose ? (
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar alerta"
          className="inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-ds-md text-ds-ink-muted-80 transition-colors hover:bg-black/5 hover:text-ds-ink"
        >
          <CloseGlyph className="size-3.5" />
        </button>
      ) : null}
    </div>
  );
}
