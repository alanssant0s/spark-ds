import { EMAIL_PLACEHOLDER, SOCIAL_DIVIDER_LABEL } from "@/data/auth/authCopy";
import { AuthDivider } from "../parts/AuthBits";
import { AuthSubmitButton, AuthTextField, PasswordField, RememberRow } from "../parts/AuthFields";
import { useAuthVariant } from "../parts/AuthVariantContext";
import { SocialButtonsRow } from "../parts/SocialButtons";
import { useAuthForm, type AuthValidator } from "../parts/useAuthForm";
import { pickErrors, validEmail, validPassword } from "../parts/validators";
import { SwitchAuthLine } from "./AuthLines";

type SignInValues = { email: string; password: string; remember: boolean };

const validate: AuthValidator<SignInValues> = ({ email, password }) =>
  pickErrors<SignInValues>({ email: validEmail(email), password: validPassword(password) });

/** Sign in: botões sociais, e-mail, senha, "manter conectado" e link de recuperação. */
export function SignInForm() {
  const variant = useAuthVariant();
  const { values, errors, bind, handleSubmit } = useAuthForm<SignInValues>(
    { email: "", password: "", remember: variant !== "card" },
    validate,
  );

  return (
    <>
      <SocialButtonsRow />
      <AuthDivider>{SOCIAL_DIVIDER_LABEL}</AuthDivider>
      <form onSubmit={handleSubmit} noValidate className={variant === "split" ? "mt-9" : undefined}>
        <AuthTextField
          label="Email address"
          icon="tabler:mail"
          type="email"
          placeholder={EMAIL_PLACEHOLDER}
          value={values.email}
          onChange={bind("email")}
          error={errors.email}
          autoComplete="email"
        />
        <PasswordField
          label="Password"
          value={values.password}
          onChange={bind("password")}
          error={errors.password}
        />
        <RememberRow checked={values.remember} onChange={bind("remember")} />
        <AuthSubmitButton>Sign In</AuthSubmitButton>
      </form>
      <SwitchAuthLine kind="sign-in" />
    </>
  );
}
