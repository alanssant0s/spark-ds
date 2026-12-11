import { OTP_LENGTH } from "@/data/auth/authCopy";
import { OTP_LABEL } from "../parts/AuthBits";
import { AuthSubmitButton } from "../parts/AuthFields";
import { LockedUser } from "../parts/AuthStatus";
import { useAuthVariant } from "../parts/AuthVariantContext";
import { OtpInput } from "../parts/OtpInput";
import { useAuthForm, type AuthValidator } from "../parts/useAuthForm";
import { completeCode, pickErrors } from "../parts/validators";
import { NotYouLine } from "./AuthLines";

type PinValues = { code: string };

const validate: AuthValidator<PinValues> = ({ code }) =>
  pickErrors<PinValues>({ code: completeCode(code, OTP_LENGTH) });

/** Login com PIN: usuário bloqueado e código de 6 dígitos. */
export function LoginPinForm() {
  const variant = useAuthVariant();
  const { errors, setValue, handleSubmit } = useAuthForm<PinValues>({ code: "" }, validate);

  return (
    <>
      <form onSubmit={handleSubmit} noValidate>
        <LockedUser nameClassName={variant === "basic" ? "text-lg" : "text-base"} />
        <OtpInput label={OTP_LABEL} autoFocus onChange={(code) => setValue("code", code)} error={errors.code} />
        <AuthSubmitButton>Confirm</AuthSubmitButton>
      </form>
      <NotYouLine />
    </>
  );
}
