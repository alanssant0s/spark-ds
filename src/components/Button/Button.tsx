import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from "react";
import { cn } from "../../lib/cn";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "dark-utility"
  | "pearl"
  | "store-hero"
  | "icon"
  | "ghost";

export type ButtonSize = "sm" | "md" | "lg";

type ButtonShared = {
  variant?: ButtonVariant;
  /**
   * `sm` ≈ nav · `md` default do app · `lg` signup / LP.
   * Raio vem dos tokens do brand (`rounded-ds-sm|md|lg`).
   */
  size?: ButtonSize;
  /** Ajusta secondary / ghost / icon / pearl para fundo escuro. */
  onDark?: boolean;
  children: ReactNode;
  className?: string;
};

export type ButtonAsButton = ButtonShared &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children"> & {
    href?: undefined;
  };

export type ButtonAsLink = ButtonShared &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "className" | "children"> & {
    href: string;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

const onDarkVariantClass: Partial<Record<ButtonVariant, string>> = {
  secondary:
    "bg-transparent text-ds-primary-on-dark border border-ds-primary-on-dark focus-visible:outline-2 focus-visible:outline-ds-primary-on-dark focus-visible:outline-offset-2",
  ghost:
    "bg-transparent text-ds-on-dark hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-ds-primary-on-dark focus-visible:outline-offset-2",
  icon: "inline-flex items-center justify-center bg-white/10 text-ds-on-dark border border-white/15 hover:bg-white/16 focus-visible:outline-2 focus-visible:outline-ds-primary-on-dark focus-visible:outline-offset-2",
  pearl:
    "bg-ds-canvas text-ds-ink border border-transparent focus-visible:outline-2 focus-visible:outline-ds-primary-focus focus-visible:outline-offset-2",
};

/** Soft elevation — Basecamp-style level-3 on larger CTAs. */
const elevationLg =
  "shadow-[0_1px_2px_rgba(41,53,60,0.06),0_4px_14px_rgba(41,53,60,0.10)]";

const variantClass: Record<ButtonVariant, string> = {
  primary:
    "bg-ds-primary text-ds-on-primary focus-visible:outline-2 focus-visible:outline-ds-primary-focus focus-visible:outline-offset-2",
  secondary:
    "bg-transparent text-ds-primary border border-ds-primary focus-visible:outline-2 focus-visible:outline-ds-primary-focus focus-visible:outline-offset-2",
  "dark-utility":
    "bg-ds-ink text-ds-on-dark focus-visible:outline-2 focus-visible:outline-ds-primary-focus focus-visible:outline-offset-2",
  pearl:
    "bg-ds-canvas text-ds-ink border border-ds-hairline focus-visible:outline-2 focus-visible:outline-ds-primary-focus focus-visible:outline-offset-2",
  "store-hero":
    "bg-ds-primary text-ds-on-primary focus-visible:outline-2 focus-visible:outline-ds-primary-focus focus-visible:outline-offset-2",
  icon: "inline-flex items-center justify-center bg-ds-surface-pearl text-ds-ink border border-transparent hover:border-ds-hairline focus-visible:outline-2 focus-visible:outline-ds-primary-focus focus-visible:outline-offset-2",
  ghost:
    "bg-transparent text-ds-ink hover:bg-ds-surface-pearl focus-visible:outline-2 focus-visible:outline-ds-primary-focus focus-visible:outline-offset-2",
};

const sizeClass: Record<ButtonSize, Partial<Record<ButtonVariant, string>>> = {
  sm: {
    primary:
      "h-9 rounded-ds-sm px-[14px] text-[15px] font-ds-text font-medium leading-none tracking-[-0.02em]",
    secondary:
      "h-9 rounded-ds-sm px-[14px] text-[15px] font-ds-text font-medium leading-none tracking-[-0.02em]",
    "dark-utility":
      "h-9 rounded-ds-sm px-[14px] text-[14px] font-ds-text font-medium leading-none tracking-[-0.02em]",
    pearl:
      "h-9 rounded-ds-sm px-[14px] text-[15px] font-ds-text font-medium leading-none tracking-[-0.02em]",
    ghost:
      "h-9 rounded-ds-sm px-[14px] text-[15px] font-ds-text font-medium leading-none tracking-[-0.02em]",
    icon: "size-9 rounded-ds-sm text-[15px]",
  },
  md: {
    primary:
      "h-10 rounded-ds-md px-4 text-[15px] font-ds-text font-medium leading-none tracking-[-0.02em]",
    secondary:
      "h-10 rounded-ds-md px-4 text-[15px] font-ds-text font-medium leading-none tracking-[-0.02em]",
    "dark-utility":
      "h-10 rounded-ds-md px-4 text-[15px] font-ds-text font-medium leading-none tracking-[-0.02em]",
    pearl:
      "h-10 rounded-ds-md px-4 text-[15px] font-ds-text font-medium leading-none tracking-[-0.02em]",
    ghost:
      "h-10 rounded-ds-md px-4 text-[15px] font-ds-text font-medium leading-none tracking-[-0.02em]",
    icon: "size-10 rounded-ds-md text-[15px]",
  },
  lg: {
    primary: cn(
      "h-[50px] rounded-ds-lg px-[22px] text-[17px] font-ds-text font-medium leading-none tracking-[-0.02em]",
      elevationLg,
    ),
    secondary:
      "h-[50px] rounded-ds-lg px-[22px] text-[17px] font-ds-text font-medium leading-none tracking-[-0.02em]",
    "dark-utility": cn(
      "h-[50px] rounded-ds-lg px-[22px] text-[17px] font-ds-text font-medium leading-none tracking-[-0.02em]",
      elevationLg,
    ),
    pearl: cn(
      "h-[50px] rounded-ds-lg px-[22px] text-[17px] font-ds-text font-medium leading-none tracking-[-0.02em]",
      elevationLg,
    ),
    ghost:
      "h-[50px] rounded-ds-lg px-[22px] text-[17px] font-ds-text font-medium leading-none tracking-[-0.02em]",
    icon: cn("size-[50px] rounded-ds-lg text-[17px]", elevationLg),
  },
};

function buttonClassName({
  variant,
  size,
  onDark,
  className,
}: {
  variant: ButtonVariant;
  size: ButtonSize;
  onDark: boolean;
  className?: string;
}) {
  if (variant === "store-hero") {
    return cn(
      "inline-flex h-[50px] items-center justify-center rounded-ds-lg px-[22px] text-[17px] font-ds-text font-medium leading-none tracking-[-0.02em] transition-opacity duration-100 disabled:pointer-events-none disabled:opacity-50 hover:opacity-90 active:opacity-80",
      variantClass["store-hero"],
      elevationLg,
      className,
    );
  }

  const surfaceClass =
    onDark && onDarkVariantClass[variant]
      ? onDarkVariantClass[variant]
      : variantClass[variant];

  return cn(
    "inline-flex cursor-pointer items-center justify-center gap-1.5 transition-opacity duration-100 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 hover:opacity-90 active:opacity-80",
    surfaceClass,
    sizeClass[size][variant],
    className,
  );
}

export function Button(props: ButtonProps) {
  const {
    variant = "primary",
    size = "md",
    onDark = false,
    className,
    children,
    ...rest
  } = props;

  const classes = buttonClassName({ variant, size, onDark, className });

  if ("href" in props && props.href) {
    const { href, ...anchorProps } = rest as AnchorHTMLAttributes<HTMLAnchorElement> & {
      href: string;
    };
    return (
      <a href={href} className={classes} {...anchorProps}>
        {children}
      </a>
    );
  }

  const { type = "button", ...buttonProps } =
    rest as ButtonHTMLAttributes<HTMLButtonElement>;

  return (
    <button type={type} className={classes} {...buttonProps}>
      {children}
    </button>
  );
}
