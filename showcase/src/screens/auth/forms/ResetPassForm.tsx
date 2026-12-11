import { EMAIL_PLACEHOLDER } from "@/data/auth/authCopy";
import { AuthCheckbox, AuthSubmitButton, AuthTextField } from "../parts/AuthFields";
import { useAuthForm, type AuthValidator } from "../parts/useAuthForm";
import { accepted, pickErrors, validEmail } from "../parts/validators";
import { ReturnToSignInLine } from "./AuthLines";

type ResetPassValues = { email: string; terms: boolean };

const validate: AuthValidator<ResetPassValues> = ({ email, terms }) =>
  pickErrors<ResetPassValues>({
    email: validEmail(email),
    terms: accepted(terms, "You must agree to the Terms & Policy."),
  });

/** Reset password: e-mail e aceite dos termos (como na tela original). */
export function ResetPassForm() {
  const { values, errors, bind, handleSubmit } = useAuthForm<ResetPassValues>(
    { email: "", terms: false },
    validate,
  );

  return (
    <>
      <form onSubmit={handleSubmit} noValidate>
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
        <AuthCheckbox
          label="Agree the Terms & Policy"
          checked={values.terms}
          onChange={bind("terms")}
          error={errors.terms}
        />
        <AuthSubmitButton>Send Request</AuthSubmitButton>
      </form>
      <ReturnToSignInLine />
    </>
  );
}
