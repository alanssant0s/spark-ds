import type { AnchorHTMLAttributes, HTMLAttributes, ReactNode } from "react";
import { BrandLockup, cn } from "@ds";
import { COPYRIGHT_TEXT, OTP_LENGTH } from "@/data/auth/authCopy";
import { useAuthVariant } from "./AuthVariantContext";

const LOGO_SIZE = 30;
/** Altura do bloco da logo no Paces (img de 24px). */
const LOGO_BLOCK = "h-6 items-center";
const MUTED_TEXT = "text-ds-body text-ds-ink-muted-48";

type AuthLogoProps = { className?: string };

/** Logo do produto (Spark) centralizada no topo dos cartões de auth. */
export function AuthLogo({ className }: AuthLogoProps) {
  return (
    <div className={cn("flex justify-center", LOGO_BLOCK, className)}>
      <BrandLockup size={LOGO_SIZE} />
    </div>
  );
}

/** Linha de copyright do rodapé de auth. */
export function AuthCopyright({ className }: { className?: string }) {
  return <p className={cn("text-center", MUTED_TEXT, className)}>{COPYRIGHT_TEXT}</p>;
}

/** Parágrafo centralizado e discreto ("New here? Create an account"); o espaçamento vem de quem usa. */
export function AuthLine({ className, children, ...props }: HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p className={cn("text-center", MUTED_TEXT, className)} {...props}>
      {children}
    </p>
  );
}

/** Link azul, sublinhado e em negrito do Paces. */
export function AuthLink({ className, children, ...props }: AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a
      className={cn(
        "rounded-ds-xs font-semibold text-ds-primary underline underline-offset-4 hover:text-ds-primary-focus focus-visible:outline-2 focus-visible:outline-ds-primary-focus focus-visible:outline-offset-2",
        className,
      )}
      {...props}
    >
      {children}
    </a>
  );
}

/** Link cinza sublinhado ("Forgot Password?"). */
export function AuthMutedLink({ className, children, ...props }: AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a
      className={cn(
        "rounded-ds-xs text-ds-body text-ds-ink-muted-48 underline underline-offset-4 hover:text-ds-ink focus-visible:outline-2 focus-visible:outline-ds-primary-focus focus-visible:outline-offset-2",
        className,
      )}
      {...props}
    >
      {children}
    </a>
  );
}

/** Separador pontilhado com texto ("Continue with Email"). */
export function AuthDivider({ children }: { children: ReactNode }) {
  return (
    <p className={cn("relative my-5 text-center", MUTED_TEXT)}>
      <span
        aria-hidden
        className="absolute inset-x-0 top-1/2 h-0.75 -translate-y-1/2 border-y border-dashed border-ds-hairline"
      />
      <span className="relative z-10 bg-ds-canvas px-4 font-medium">{children}</span>
    </p>
  );
}

type AuthHeadingProps = {
  title?: string;
  subtitle?: string;
  align?: "center";
  /** Variante split: título maior e subtítulo em largura limitada. */
  large?: boolean;
  /** Variante card de 2FA: título isolado, subtítulo logo acima do número. */
  loose?: boolean;
  /** Largura do subtítulo (classe Tailwind); o padrão é 3/4 do bloco. */
  subtitleWidth?: string;
  /** Remove o respiro abaixo do subtítulo (o formulário seguinte já traz o seu). */
  tightSubtitle?: boolean;
};

const DEFAULT_SUBTITLE_WIDTH = "lg:w-3/4";

/** Título + subtítulo de cada tela (omite o que a original não tem). */
export function AuthHeading({ title, subtitle, large = false, loose = false, subtitleWidth = DEFAULT_SUBTITLE_WIDTH, tightSubtitle = false }: AuthHeadingProps) {
  const isCard = useAuthVariant() === "card";
  if (!title && !subtitle) return null;
  return (
    <div className={cn("text-center", loose && "mb-6")}>
      {title ? (
        <h4
          className={cn(
            "font-bold",
            isCard ? "text-ds-ink" : "text-ds-surface-tile-3",
            large ? "mb-2 text-lg" : "text-base",
            loose ? "mt-7.5 mb-9" : !large && "mt-5 mb-2",
          )}
        >
          {title}
        </h4>
      ) : null}
      {subtitle ? (
        <p
          className={cn(
            "mx-auto w-full text-ds-body",
            loose ? "text-ds-ink-muted-48" : cn("text-ds-ink-muted-48", subtitleWidth),
            !loose && !isCard && !tightSubtitle && "mb-4",
            !title && !large && "mt-6",
          )}
        >
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}

/** Rótulo do campo OTP, reutilizado pelas telas com código de 6 dígitos. */
export const OTP_LABEL = `Enter your ${OTP_LENGTH}-digit code`;
