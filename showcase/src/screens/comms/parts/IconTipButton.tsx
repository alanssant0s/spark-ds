import type { ButtonHTMLAttributes } from "react";
import { Tooltip } from "@ds";
import { Icon } from "@/components/Icon";

export type IconTipButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children" | "className"> & {
  /** Nome Iconify (`tabler:trash`). */
  icon: string;
  /** Rótulo acessível e texto do tooltip. */
  label: string;
  /** `bordered` = botão com contorno (btn-icon border); `plain` = sem borda. */
  look?: "bordered" | "plain" | "soft";
  /** Lado do quadrado: `sm` 30px, `md` 36px. */
  size?: "sm" | "md";
  active?: boolean;
  className?: string;
};

const LOOK: Record<NonNullable<IconTipButtonProps["look"]>, string> = {
  bordered: "border border-ds-hairline text-ds-ink-muted-80 hover:border-ds-ink-muted-48 hover:text-ds-primary",
  plain: "text-ds-ink-muted-80 hover:bg-ds-canvas-parchment hover:text-ds-primary",
  soft: "bg-ds-canvas-parchment text-ds-ink hover:text-ds-primary",
};

const SIZE: Record<NonNullable<IconTipButtonProps["size"]>, string> = {
  sm: "size-7.5 text-ds-body",
  md: "size-9 text-ds-body",
};

/** Botão só de ícone com tooltip, usado nas barras de ação dos apps. */
export function IconTipButton({
  icon,
  label,
  look = "bordered",
  size = "sm",
  active = false,
  className,
  type = "button",
  ...props
}: IconTipButtonProps) {
  return (
    <Tooltip content={label}>
      <button
        type={type}
        aria-label={label}
        className={[
          "inline-flex shrink-0 cursor-pointer items-center justify-center rounded-ds-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ds-primary-focus disabled:pointer-events-none disabled:opacity-50",
          LOOK[look],
          SIZE[size],
          active ? "text-ds-primary" : "",
          className,
        ]
          .filter(Boolean)
          .join(" ")}
        {...props}
      >
        <Icon name={icon} />
      </button>
    </Tooltip>
  );
}
