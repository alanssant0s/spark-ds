import { MASKED_PHONE, OTP_LENGTH } from "@/data/auth/authCopy";
import { OTP_LABEL } from "../parts/AuthBits";
import { AuthSubmitButton } from "../parts/AuthFields";
import { OtpInput } from "../parts/OtpInput";
import { useAuthForm, type AuthValidator } from "../parts/useAuthForm";
import { completeCode, pickErrors } from "../parts/validators";
import { ResendCodeLine, ReturnToSignInLine } from "./AuthLines";

type CodeValues = { code: string };

const validate: AuthValidator<CodeValues> = ({ code }) =>
  pickErrors<CodeValues>({ code: completeCode(code, OTP_LENGTH) });

/** Two-factor: telefone mascarado, código de 6 dígitos e links de reenvio. */
export function TwoFactorForm() {
  const { errors, setValue, handleSubmit } = useAuthForm<CodeValues>({ code: "" }, validate);

  return (
    <>
      <div className="mb-9 text-center text-2xl font-bold text-ds-ink">{MASKED_PHONE}</div>
      <form onSubmit={handleSubmit} noValidate>
        <OtpInput label={OTP_LABEL} autoFocus onChange={(code) => setValue("code", code)} error={errors.code} />
        <AuthSubmitButton>Confirm</AuthSubmitButton>
      </form>
      <ResendCodeLine />
      <ReturnToSignInLine />
    </>
  );
}
