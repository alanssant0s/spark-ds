import { EMAIL_PLACEHOLDER, SOCIAL_DIVIDER_LABEL } from "@/data/auth/authCopy";
import { AuthDivider } from "../parts/AuthBits";
import { AuthCheckbox, AuthSubmitButton, AuthTextField, PasswordField } from "../parts/AuthFields";
import { useAuthVariant } from "../parts/AuthVariantContext";
import { SocialButtonsRow } from "../parts/SocialButtons";
import { useAuthForm, type AuthValidator } from "../parts/useAuthForm";
import { accepted, pickErrors, requiredText, validEmail, validPassword } from "../parts/validators";
import { SwitchAuthLine } from "./AuthLines";

type SignUpValues = { name: string; email: string; password: string; terms: boolean };

const validate: AuthValidator<SignUpValues> = ({ name, email, password, terms }) =>
  pickErrors<SignUpValues>({
    name: requiredText(name, "Name is required."),
    email: validEmail(email),
    password: validPassword(password),
    terms: accepted(terms, "You must agree to the Terms & Policy."),
  });

/** Sign up: botões sociais, nome, e-mail, senha com medidor de força e aceite dos termos. */
export function SignUpForm() {
  const variant = useAuthVariant();
  const { values, errors, bind, handleSubmit } = useAuthForm<SignUpValues>(
    { name: "", email: "", password: "", terms: variant === "card" },
    validate,
  );

  return (
    <>
      <SocialButtonsRow />
      <AuthDivider>{SOCIAL_DIVIDER_LABEL}</AuthDivider>
      <form onSubmit={handleSubmit} noValidate className={variant === "split" ? "mt-9" : undefined}>
        <AuthTextField
          label={variant === "split" ? "Full Name" : "Name"}
          icon="tabler:user"
          placeholder="Miguel Alves"
          value={values.name}
          onChange={bind("name")}
          error={errors.name}
          autoComplete="name"
        />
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
          withStrength
          value={values.password}
          onChange={bind("password")}
          error={errors.password}
        />
        <AuthCheckbox
          label="Agree the Terms & Policy"
          checked={values.terms}
          onChange={bind("terms")}
          error={errors.terms}
        />
        <AuthSubmitButton>Create Account</AuthSubmitButton>
      </form>
      <SwitchAuthLine kind="sign-up" />
    </>
  );
}
