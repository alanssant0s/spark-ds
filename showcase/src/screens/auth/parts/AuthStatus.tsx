import { Avatar, cn } from "@ds";
import { Icon } from "@/components/Icon";
import { LOCKED_USER } from "@/data/auth/authCopy";

type StatusTone = "success" | "danger";

const TONE_CLASS: Record<StatusTone, string> = {
  success: "text-ds-success",
  danger: "text-ds-danger",
};

type AuthStatusIconProps = {
  /** Nome Iconify do glifo central. */
  icon: string;
  tone: StatusTone;
};

/** Círculo tracejado com ícone grande (e-mail verificado, conta desativada). */
export function AuthStatusIcon({ icon, tone }: AuthStatusIconProps) {
  return (
    <div className="mt-3 mb-9">
      <div className="mx-auto flex size-20 items-center justify-center rounded-full border border-dashed border-ds-hairline bg-ds-canvas-parchment">
        <Icon name={icon} className={cn("text-6xl", TONE_CLASS[tone])} />
      </div>
    </div>
  );
}

type LockedUserProps = {
  /** Classe do nome (os tamanhos variam entre telas). */
  nameClassName?: string;
};

/** Avatar circular com anel e nome do usuário bloqueado (lock screen e PIN). */
export function LockedUser({ nameClassName = "text-base font-semibold" }: LockedUserProps) {
  return (
    <div className="mb-9 text-center">
      <div className="mx-auto mb-3 flex size-20 items-center justify-center rounded-full border-4 border-ds-hairline">
        <Avatar name={LOCKED_USER.name} size="lg" className="size-18" />
      </div>
      <h5 className={cn("text-ds-ink", nameClassName)}>{LOCKED_USER.name}</h5>
    </div>
  );
}
