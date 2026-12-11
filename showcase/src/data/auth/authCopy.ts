/**
 * Textos e configuração das telas de autenticação do Paces.
 * Cada tela (`AuthKind`) existe em três estilos (`AuthVariant`): básico, card e split.
 */

export type AuthVariant = "basic" | "card" | "split";

export type AuthKind =
  | "sign-in"
  | "sign-up"
  | "reset-pass"
  | "new-pass"
  | "two-factor"
  | "lock-screen"
  | "success-mail"
  | "login-pin"
  | "delete-account";

export const AUTH_VARIANTS: readonly AuthVariant[] = ["basic", "card", "split"];

export const AUTH_KINDS: readonly AuthKind[] = [
  "sign-in",
  "sign-up",
  "reset-pass",
  "new-pass",
  "two-factor",
  "lock-screen",
  "success-mail",
  "login-pin",
  "delete-account",
];

/** Slug da rota: `auth-sign-in`, `auth-card-sign-in`, `auth-split-sign-in`. */
export function authSlug(variant: AuthVariant, kind: AuthKind): string {
  return variant === "basic" ? `auth-${kind}` : `auth-${variant}-${kind}`;
}

/** Rota (hash) de uma tela de autenticação. */
export function authHref(variant: AuthVariant, kind: AuthKind): string {
  return `#${authSlug(variant, kind)}`;
}

export const COPYRIGHT_TEXT = "© 2026 Spark DS";

/** Quantidade de dígitos dos códigos (2FA, PIN, verificação de e-mail). */
export const OTP_LENGTH = 6;

export const MASKED_PHONE = "******6789";

export const LOCKED_USER = { name: "Miguel Alves", initials: "MA" } as const;

export const EMAIL_PLACEHOLDER = "you@example.com";
export const PASSWORD_PLACEHOLDER = "••••••••";
export const PASSWORD_HINT = "Use 8+ characters with letters, numbers & symbols.";

export const SOCIAL_DIVIDER_LABEL = "Continue with Email";

/** Título/subtítulo exibidos no topo do formulário de cada tela, por estilo. */
export type AuthHeadingCopy = { title?: string; subtitle?: string };

export const AUTH_HEADINGS: Record<AuthKind, Record<AuthVariant, AuthHeadingCopy>> = {
  "sign-in": {
    basic: {
      title: "Great to see you here 👋",
      subtitle: "Let’s get you signed in. Enter your email and password to continue.",
    },
    card: {
      title: "Great to see you here 👋",
      subtitle: "Let’s get you signed in. Enter your email and password to continue.",
    },
    split: {
      title: "Great to see you here 👋",
      subtitle: "You’re just one step away - sign in to continue.",
    },
  },
  "sign-up": {
    basic: {
      subtitle: "Let’s get you started. Create your account by entering your details below.",
    },
    card: {
      title: "Create New Account",
      subtitle: "Let’s get you started. Create your account by entering your details below.",
    },
    split: {
      title: "Let’s get you started 👋",
      subtitle: "Create your account by entering the form below.",
    },
  },
  "reset-pass": {
    basic: {
      subtitle: "Enter your email address and we'll send you a link to reset your password.",
    },
    card: {
      title: "Forgot Password ?",
      subtitle: "Enter your email address and we'll send you a link to reset your password.",
    },
    split: {
      subtitle: "Enter your email address and we'll send you a link to reset your password.",
    },
  },
  "new-pass": {
    basic: {
      subtitle:
        "We've emailed you a 6-digit verification code. Please enter it below to confirm your email address",
    },
    card: {
      title: "Setup New Password!",
      subtitle:
        "We've emailed you a 6-digit verification code. Please enter it below to confirm your Email Address.",
    },
    split: {
      subtitle:
        "We've emailed you a 6-digit verification code. Please enter it below to confirm your Email Address.",
    },
  },
  "two-factor": {
    basic: { subtitle: "We've emailed you a 6-digit verification code we sent to" },
    card: {
      title: "Request sent Successfully!",
      subtitle: "We've emailed you a 6-digit verification code we sent to",
    },
    split: { subtitle: "We've emailed you a 6-digit verification code we sent to" },
  },
  "lock-screen": {
    basic: {},
    card: {
      title: "Lock Screen!",
      subtitle: "This screen is locked. Enter your password to continue.",
    },
    split: { subtitle: "Let’s get you signed in. Enter your password to continue." },
  },
  "success-mail": {
    basic: { subtitle: "Awesome! You’ve read the important message like a pro." },
    card: {},
    split: {},
  },
  "login-pin": {
    basic: { subtitle: "This screen is locked. Enter your PIN to continue." },
    card: {
      title: "Welcome to Admin",
      subtitle: "This screen is locked. Enter your PIN to continue.",
    },
    split: { subtitle: "This screen is locked. Enter your PIN to continue." },
  },
  "delete-account": { basic: {}, card: {}, split: {} },
};
