import { authHref } from "@/data/auth/authCopy";
import { AuthLine, AuthLink } from "../parts/AuthBits";
import { useAuthVariant } from "../parts/AuthVariantContext";

const LINE_GAP = "mt-7.5";

/** "Return to Sign in" (o estilo básico cola esta linha logo abaixo de "Resend"). */
export function ReturnToSignInLine() {
  const variant = useAuthVariant();
  return (
    <AuthLine className={variant === "basic" ? undefined : LINE_GAP}>
      Return to <AuthLink href={authHref(variant, "sign-in")}>Sign in</AuthLink>
    </AuthLine>
  );
}

/** "Not you? Return to Sign in" das telas bloqueadas. */
export function NotYouLine() {
  const variant = useAuthVariant();
  return (
    <AuthLine className={LINE_GAP}>
      Not you? Return to <AuthLink href={authHref(variant, "sign-in")}>Sign in</AuthLink>
    </AuthLine>
  );
}

/** "Don’t have a code? Resend or Call Us". */
export function ResendCodeLine() {
  const variant = useAuthVariant();
  return (
    <AuthLine className={variant === "basic" ? "my-9" : LINE_GAP}>
      Don’t have a code? <AuthLink href="#!">Resend</AuthLink> or <AuthLink href="#!">Call Us</AuthLink>
    </AuthLine>
  );
}

/** Link para a tela irmã: em `sign-in` mostra "New here?", em `sign-up` mostra "Already have an account?". `kind` é a tela atual. */
export function SwitchAuthLine({ kind }: { kind: "sign-in" | "sign-up" }) {
  const variant = useAuthVariant();
  return kind === "sign-in" ? (
    <AuthLine className={LINE_GAP}>
      New here? <AuthLink href={authHref(variant, "sign-up")}>Create an account</AuthLink>
    </AuthLine>
  ) : (
    <AuthLine className={LINE_GAP}>
      Already have an account? <AuthLink href={authHref(variant, "sign-in")}>Login</AuthLink>
    </AuthLine>
  );
}
