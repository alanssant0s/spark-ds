import { AuthSubmitButton, PasswordField, RememberRow } from "../parts/AuthFields";
import { LockedUser } from "../parts/AuthStatus";
import { useAuthVariant } from "../parts/AuthVariantContext";
import { useAuthForm, type AuthValidator } from "../parts/useAuthForm";
import { pickErrors, validPassword } from "../parts/validators";
import { NotYouLine } from "./AuthLines";

type LockValues = { password: string; remember: boolean };

const validate: AuthValidator<LockValues> = ({ password }) =>
  pickErrors<LockValues>({ password: validPassword(password) });

/** Lock screen: usuário bloqueado e senha. A variante split repete "manter conectado" e o botão Sign In. */
export function LockScreenForm() {
  const variant = useAuthVariant();
  const isSplit = variant === "split";
  const { values, errors, bind, handleSubmit } = useAuthForm<LockValues>(
    { password: "", remember: true },
    validate,
  );

  return (
    <>
      <form onSubmit={handleSubmit} noValidate>
        <LockedUser />
        <PasswordField
          label="Password"
          value={values.password}
          onChange={bind("password")}
          error={errors.password}
        />
        {isSplit ? (
          <RememberRow checked={values.remember} onChange={bind("remember")} />
        ) : null}
        <AuthSubmitButton>{isSplit ? "Sign In" : "Unlock"}</AuthSubmitButton>
      </form>
      <NotYouLine />
    </>
  );
}
