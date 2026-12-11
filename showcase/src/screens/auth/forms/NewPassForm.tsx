import { useMemo } from "react";
import { EMAIL_PLACEHOLDER, OTP_LENGTH } from "@/data/auth/authCopy";
import { AuthCheckbox, AuthSubmitButton, AuthTextField, PasswordField } from "../parts/AuthFields";
import { OTP_LABEL } from "../parts/AuthBits";
import { OtpInput } from "../parts/OtpInput";
import { useAuthVariant } from "../parts/AuthVariantContext";
import { useAuthForm, type AuthValidator } from "../parts/useAuthForm";
import {
  accepted,
  completeCode,
  matchingPassword,
  pickErrors,
  validEmail,
  validPassword,
} from "../parts/validators";
import { ResendCodeLine, ReturnToSignInLine } from "./AuthLines";

type NewPassValues = {
  email: string;
  code: string;
  password: string;
  confirm: string;
  terms: boolean;
};

/** O e-mail desabilitado (variante card) já vem do fluxo anterior, então não é validado. */
const createValidator =
  (emailLocked: boolean): AuthValidator<NewPassValues> =>
  ({ email, code, password, confirm, terms }) =>
  pickErrors<NewPassValues>({
    email: emailLocked ? undefined : validEmail(email),
    code: completeCode(code, OTP_LENGTH),
    password: validPassword(password),
    confirm: matchingPassword(confirm, password),
    terms: accepted(terms, "You must agree to the Terms & Policy."),
  });

/** New password: e-mail, código de 6 dígitos, nova senha com força, confirmação e termos. */
export function NewPassForm() {
  const variant = useAuthVariant();
  const emailLocked = variant === "card";
  const validate = useMemo(() => createValidator(emailLocked), [emailLocked]);
  const { values, errors, setValue, bind, handleSubmit } = useAuthForm<NewPassValues>(
    { email: "", code: "", password: "", confirm: "", terms: false },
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
          disabled={emailLocked}
          autoComplete="email"
        />
        <OtpInput
          label={OTP_LABEL}
          autoFocus
          onChange={(code) => setValue("code", code)}
          error={errors.code}
        />
        <PasswordField
          label="Password"
          withStrength
          value={values.password}
          onChange={bind("password")}
          error={errors.password}
        />
        <PasswordField
          label="Confirm New Password"
          value={values.confirm}
          onChange={bind("confirm")}
          error={errors.confirm}
        />
        <AuthCheckbox
          label="Agree the Terms & Policy"
          checked={values.terms}
          onChange={bind("terms")}
          error={errors.terms}
        />
        <AuthSubmitButton>Update Password</AuthSubmitButton>
      </form>
      <ResendCodeLine />
      <ReturnToSignInLine />
    </>
  );
}
