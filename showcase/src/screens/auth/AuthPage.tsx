import type { ComponentType } from "react";
import { AUTH_HEADINGS, type AuthKind, type AuthVariant } from "@/data/auth/authCopy";
import { DeleteAccountView, SuccessMailView } from "./forms/StatusViews";
import { LockScreenForm } from "./forms/LockScreenForm";
import { LoginPinForm } from "./forms/LoginPinForm";
import { NewPassForm } from "./forms/NewPassForm";
import { ResetPassForm } from "./forms/ResetPassForm";
import { SignInForm } from "./forms/SignInForm";
import { SignUpForm } from "./forms/SignUpForm";
import { TwoFactorForm } from "./forms/TwoFactorForm";
import { AuthHeading } from "./parts/AuthBits";
import { AuthShell } from "./parts/AuthShells";
import { AuthVariantProvider } from "./parts/AuthVariantContext";

/** Corpo de cada tipo de tela (Strategy): os textos específicos de cada estilo vêm de `AUTH_HEADINGS`. */
const BODIES: Record<AuthKind, ComponentType> = {
  "sign-in": SignInForm,
  "sign-up": SignUpForm,
  "reset-pass": ResetPassForm,
  "new-pass": NewPassForm,
  "two-factor": TwoFactorForm,
  "lock-screen": LockScreenForm,
  "success-mail": SuccessMailView,
  "login-pin": LoginPinForm,
  "delete-account": DeleteAccountView,
};

/** Largura do subtítulo no estilo split, que varia por tela no Paces (`lg:w-72`/`lg:w-75`). */
const SPLIT_SUBTITLE_WIDTH: Partial<Record<AuthKind, string>> = {
  "reset-pass": "lg:w-72",
  "new-pass": "lg:w-72",
  "two-factor": "lg:w-72",
  "lock-screen": "lg:w-72",
  "login-pin": "lg:w-75",
};

/** Telas split cujo conteúdo estica a coluna do formulário até o máximo (472px). */
const WIDE_SPLIT_KINDS: ReadonlySet<AuthKind> = new Set<AuthKind>(["new-pass", "delete-account"]);

type AuthPageProps = { variant: AuthVariant; kind: AuthKind };

/** Tela de autenticação = moldura do estilo + título + corpo do tipo. */
export function AuthPage({ variant, kind }: AuthPageProps) {
  const { title, subtitle } = AUTH_HEADINGS[kind][variant];
  const Body = BODIES[kind];
  const hasHeading = Boolean(title || subtitle);

  return (
    <AuthVariantProvider value={variant}>
      <AuthShell
        variant={variant}
        wideColumn={variant === "split" && WIDE_SPLIT_KINDS.has(kind)}
        logoGap={hasHeading ? "default" : "wide"}
        heading={
          <AuthHeading
            title={title}
            subtitle={subtitle}
            large={variant === "split"}
            loose={variant === "card" && kind === "two-factor"}
            subtitleWidth={variant === "split" ? SPLIT_SUBTITLE_WIDTH[kind] : undefined}
            tightSubtitle={variant === "split" && kind === "new-pass"}
          />
        }
      >
        <Body />
      </AuthShell>
    </AuthVariantProvider>
  );
}
