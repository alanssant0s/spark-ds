import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { ConfirmDialog, LumenMark, Modal, ProgressBar, TextField, Toast } from "@ds";
import { Icon } from "@/components/Icon";
import { cn } from "@ds/lib/cn";
import {
  AJAX_DELAY_MS,
  AUTO_CLOSE_SECONDS,
  LONG_CONTENT_HEIGHT_PX,
  POSITION_ALERTS,
  POSITION_TOAST_MS,
  type MessageSpec,
  type SweetAlertIcon,
} from "@/data/plugins/sweetAlerts";
import { ToneButton } from "./ToneButton";

const ICON_STYLE: Record<SweetAlertIcon, { name: string; className: string }> = {
  info: { name: "tabler:info-circle", className: "text-ds-info" },
  warning: { name: "tabler:alert-circle", className: "text-ds-warning" },
  error: { name: "tabler:circle-x", className: "text-ds-danger" },
  success: { name: "tabler:circle-check", className: "text-ds-success" },
  question: { name: "tabler:help-circle", className: "text-ds-secondary" },
};

const SECOND_MS = 1000;

/** Ícone grande e centralizado de um alerta (equivalente ao `.swal2-icon`). */
export function AlertIcon({ icon }: { icon: SweetAlertIcon }) {
  const style = ICON_STYLE[icon];
  return <Icon name={style.name} className={cn("mx-auto mb-3 block text-6xl", style.className)} />;
}

function CenteredBody({ icon, children }: { icon?: SweetAlertIcon; children: ReactNode }) {
  return (
    <div className="py-2 text-center">
      {icon ? <AlertIcon icon={icon} /> : null}
      {children}
    </div>
  );
}

/** Alerta de mensagem simples com um botão de confirmação. */
export function MessageDialog({ spec, onClose }: { spec: MessageSpec | null; onClose: () => void }) {
  return (
    <Modal
      open={spec !== null}
      onClose={onClose}
      title={spec?.title ?? ""}
      footer={
        <ToneButton tone={spec?.confirmTone ?? "primary"} onClick={onClose}>
          {spec?.confirmLabel}
        </ToneButton>
      }
    >
      <CenteredBody icon={spec?.icon}>
        <p className="text-ds-ink-muted-80">{spec?.text}</p>
      </CenteredBody>
    </Modal>
  );
}

type OpenProps = { open: boolean; onClose: () => void };

export function HtmlDialog({ open, onClose }: OpenProps) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title="HTML Alert"
      footer={
        <>
          <ToneButton tone="success" onClick={onClose}>
            <Icon name="tabler:thumb-up" className="me-1" /> Like it!
          </ToneButton>
          <ToneButton tone="danger" iconOnly aria-label="Dislike" onClick={onClose}>
            <Icon name="tabler:thumb-down" />
          </ToneButton>
        </>
      }
    >
      <CenteredBody icon="info">
        <p className="text-ds-ink-muted-80">
          Use <b>bold</b>, <a href="#plugins-sweet-alerts" className="text-ds-primary underline">links</a>, and other HTML here.
        </p>
      </CenteredBody>
    </Modal>
  );
}

export function LongContentDialog({ open, onClose }: OpenProps) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Very tall content"
      className="max-h-[88vh]"
      footer={
        <ToneButton tone="secondary" onClick={onClose}>
          OK
        </ToneButton>
      }
    >
      <div
        role="img"
        aria-label="Very tall content image"
        className="mx-auto w-full max-w-72 rounded-ds-sm bg-gradient-to-b from-ds-primary to-ds-success"
        style={{ height: LONG_CONTENT_HEIGHT_PX }}
      />
    </Modal>
  );
}

type ConfirmFlowProps = {
  open: boolean;
  title: string;
  description: string;
  confirmLabel: string;
  cancelLabel: string;
  onConfirm: () => void;
  onCancel: () => void;
};

export function ConfirmFlowDialog(props: ConfirmFlowProps) {
  return <ConfirmDialog {...props} tone="default" />;
}

export function ImageHeaderDialog({ open, onClose }: OpenProps) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Custom Branding"
      footer={
        <ToneButton tone="primary" onClick={onClose}>
          OK
        </ToneButton>
      }
    >
      <div className="py-2 text-center">
        <LumenMark width={40} height={40} className="mx-auto mb-3" aria-hidden />
        <p className="text-ds-ink-muted-80">This alert includes a logo.</p>
      </div>
    </Modal>
  );
}

/** Fecha sozinho após `AUTO_CLOSE_SECONDS`, com contagem regressiva e barra de progresso. */
export function AutoCloseDialog({ open, onClose }: OpenProps) {
  const [elapsedMs, setElapsedMs] = useState(0);
  const totalMs = AUTO_CLOSE_SECONDS * SECOND_MS;

  useEffect(() => {
    if (!open) return;
    const start = performance.now();
    const interval = window.setInterval(() => {
      const elapsed = performance.now() - start;
      if (elapsed >= totalMs) {
        window.clearInterval(interval);
        setElapsedMs(0);
        onClose();
      } else {
        setElapsedMs(elapsed);
      }
    }, 100);
    return () => {
      window.clearInterval(interval);
      setElapsedMs(0);
    };
  }, [open, totalMs, onClose]);

  const secondsLeft = Math.ceil((totalMs - elapsedMs) / SECOND_MS);
  return (
    <Modal open={open} onClose={onClose} title="Auto Dismiss">
      <div className="py-2 text-center">
        <Icon name="tabler:loader-2" className="mx-auto mb-3 block animate-spin text-4xl text-ds-primary" />
        <p className="mb-4 text-ds-ink-muted-80">
          Closing in <b>{secondsLeft}</b> seconds...
        </p>
        <ProgressBar value={(elapsedMs / totalMs) * 100} label="Time until the alert closes" />
      </div>
    </Modal>
  );
}

export function CustomBackgroundDialog({ open, onClose }: OpenProps) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Custom Design."
      size="lg"
      footer={
        <ToneButton tone="primary" onClick={onClose}>
          OK
        </ToneButton>
      }
    >
      <div className="-mx-5 -my-4 bg-gradient-to-br from-ds-primary to-ds-secondary px-10 py-24 text-center text-ds-on-primary">
        <h2 className="mb-2 font-ds-display text-2xl font-semibold">Custom Design.</h2>
        <p>This alert has custom size, padding, and background.</p>
      </div>
    </Modal>
  );
}

type AjaxDialogProps = OpenProps & { onSubmitted: (email: string) => void };

/** Pede um e-mail e simula a requisição (`AJAX_DELAY_MS`) antes de concluir. */
export function AjaxDialog({ open, onClose, onSubmitted }: AjaxDialogProps) {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!open) {
      setEmail("");
      setLoading(false);
    }
  }, [open]);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    setLoading(true);
    window.setTimeout(() => {
      setLoading(false);
      onSubmitted(email);
    }, AJAX_DELAY_MS);
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Enter Your Email"
      footer={
        <>
          <ToneButton tone="danger" onClick={onClose} disabled={loading}>
            Cancel
          </ToneButton>
          <ToneButton tone="primary" type="submit" form="sweet-alert-ajax-form" disabled={loading}>
            {loading ? "Sending..." : "Submit"}
          </ToneButton>
        </>
      }
    >
      <form id="sweet-alert-ajax-form" onSubmit={submit}>
        <TextField
          type="email"
          required
          aria-label="Email address"
          placeholder="Enter your email address"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />
      </form>
    </Modal>
  );
}

type PositionToastProps = {
  position: keyof typeof POSITION_ALERTS | null;
  onClose: () => void;
};

/** `Toast` do DS só nasce à direita; o lado esquerdo é feito sobrescrevendo `left`/`right`. */
export function PositionToast({ position, onClose }: PositionToastProps) {
  const config = position ? POSITION_ALERTS[position] : null;
  return (
    <Toast
      open={config !== null}
      tone="success"
      title="Your work has been saved"
      message="Positioned alert example."
      placement={config?.vertical === "top" ? "top-right" : "bottom-right"}
      className={config?.horizontal === "start" ? "left-4 right-auto" : undefined}
      durationMs={POSITION_TOAST_MS}
      onClose={onClose}
    />
  );
}
