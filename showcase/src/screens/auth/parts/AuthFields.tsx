import { useId, useState, type InputHTMLAttributes, type ReactNode } from "react";
import { Button, Checkbox, TextField, cn } from "@ds";
import { Icon } from "@/components/Icon";
import { PASSWORD_HINT, PASSWORD_PLACEHOLDER, authHref } from "@/data/auth/authCopy";
import { AuthMutedLink } from "./AuthBits";
import { useAuthVariant, useFieldIcons } from "./AuthVariantContext";
import { passwordStrength } from "./validators";

/** Alturas do Spark (campo ~37px, botão principal ~46px); o `!` vence o `h-10` padrão do DS. */
const FIELD_HEIGHT = "h-9.5!";
const BUTTON_HEIGHT = "h-11.75! gap-2";
const FIELD_GAP = "mb-5";
/** Rótulos de checkbox do Spark (`form-check-label`) são semibold. */
const CHECKBOX_LABEL = "font-semibold";

type FieldLabelProps = { htmlFor: string; children: ReactNode; required?: boolean };

/** Rótulo do campo com asterisco vermelho (o `FormField` do DS usa a cor primária). */
export function AuthFieldLabel({ htmlFor, children, required = true }: FieldLabelProps) {
  return (
    <label htmlFor={htmlFor} className="mb-2 block font-ds-text text-ds-body font-semibold text-ds-ink">
      {children}
      {required ? (
        <span className="text-ds-danger" aria-hidden>
          {" "}
          *
        </span>
      ) : null}
    </label>
  );
}

type AuthTextFieldProps = Omit<InputHTMLAttributes<HTMLInputElement>, "size"> & {
  label: string;
  /** Nome Iconify exibido dentro do campo nas variantes card/split. */
  icon?: string;
  error?: string;
  /** Ação à direita (ex.: botão de mostrar senha). */
  trailing?: ReactNode;
  children?: ReactNode;
};

/** Campo de texto padrão das telas de auth: rótulo, ícone opcional e mensagem de erro. */
export function AuthTextField({
  label,
  icon,
  error,
  trailing,
  id,
  required = true,
  className,
  children,
  ...inputProps
}: AuthTextFieldProps) {
  const showIcons = useFieldIcons();
  const generatedId = useId();
  const fieldId = id ?? generatedId;

  return (
    <div className={cn(FIELD_GAP, className)}>
      <AuthFieldLabel htmlFor={fieldId} required={required}>
        {label}
      </AuthFieldLabel>
      <TextField
        id={fieldId}
        error={error}
        trailing={trailing}
        leading={showIcons && icon ? <Icon name={icon} className="text-base" /> : undefined}
        controlClassName={FIELD_HEIGHT}
        {...inputProps}
      />
      {children}
    </div>
  );
}

type PasswordToggleProps = { visible: boolean; onToggle: () => void };

function PasswordToggle({ visible, onToggle }: PasswordToggleProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={visible ? "Hide password" : "Show password"}
      aria-pressed={visible}
      className="inline-flex size-7 cursor-pointer items-center justify-center rounded-ds-md text-ds-ink-muted-48 transition-colors hover:text-ds-ink focus-visible:outline-2 focus-visible:outline-ds-primary-focus focus-visible:outline-offset-1"
    >
      <Icon name={visible ? "tabler:eye-off" : "tabler:eye"} className="text-base" />
    </button>
  );
}

const STRENGTH_SEGMENTS = 4;
const STRENGTH_COLORS: readonly string[] = [
  "bg-ds-danger",
  "bg-ds-warning",
  "bg-ds-info",
  "bg-ds-success",
];

/** Barra de força com 4 segmentos que acendem conforme a senha melhora. */
export function PasswordStrengthBar({ password }: { password: string }) {
  const score = passwordStrength(password);
  const activeColor = STRENGTH_COLORS[Math.max(score - 1, 0)];

  return (
    <div
      className="my-3 flex gap-2"
      role="meter"
      aria-label="Password strength"
      aria-valuemin={0}
      aria-valuemax={STRENGTH_SEGMENTS}
      aria-valuenow={score}
    >
      {Array.from({ length: STRENGTH_SEGMENTS }, (_, index) => (
        <span
          key={index}
          className={cn(
            "h-1 flex-1 rounded-ds-full transition-colors",
            index < score ? activeColor : "bg-ds-surface-pearl",
          )}
        />
      ))}
    </div>
  );
}

type PasswordFieldProps = Omit<AuthTextFieldProps, "type" | "icon" | "trailing" | "children"> & {
  /** Mostra a barra de força e a dica abaixo do campo. */
  withStrength?: boolean;
  value: string;
};

/** Campo de senha com botão mostrar/ocultar e, opcionalmente, medidor de força. */
export function PasswordField({ withStrength = false, value, placeholder, ...props }: PasswordFieldProps) {
  const [visible, setVisible] = useState(false);

  return (
    <AuthTextField
      {...props}
      value={value}
      icon="tabler:lock-password"
      type={visible ? "text" : "password"}
      placeholder={placeholder ?? PASSWORD_PLACEHOLDER}
      autoComplete="off"
      trailing={<PasswordToggle visible={visible} onToggle={() => setVisible((current) => !current)} />}
    >
      {withStrength ? (
        <>
          <PasswordStrengthBar password={value} />
          <p className="text-xs text-ds-ink-muted-48">{PASSWORD_HINT}</p>
        </>
      ) : null}
    </AuthTextField>
  );
}

/** Botão principal de largura total ("Sign In", "Confirm"...). */
export function AuthSubmitButton({ children }: { children: ReactNode }) {
  return (
    <Button type="submit" className={cn("w-full", BUTTON_HEIGHT, "font-semibold")}>
      {children}
    </Button>
  );
}

type AuthCheckboxProps = {
  label: ReactNode;
  checked: boolean;
  onChange: InputHTMLAttributes<HTMLInputElement>["onChange"];
  error?: string;
  id?: string;
};

/** Checkbox do DS com o espaçamento inferior padrão do formulário. */
export function AuthCheckbox({ label, checked, onChange, error, id }: AuthCheckboxProps) {
  return (
    <Checkbox
      id={id}
      className="mb-6"
      label={<span className={CHECKBOX_LABEL}>{label}</span>}
      checked={checked}
      onChange={onChange}
      error={error}
    />
  );
}

type RememberRowProps = { checked: boolean; onChange: AuthCheckboxProps["onChange"] };

/** Linha "Keep me signed in" + link "Forgot Password?" (sign in e lock screen split). */
export function RememberRow({ checked, onChange }: RememberRowProps) {
  const variant = useAuthVariant();
  return (
    <div className="mb-5 flex items-center justify-between gap-2">
      <Checkbox label={<span className={CHECKBOX_LABEL}>Keep me signed in</span>} checked={checked} onChange={onChange} />
      <AuthMutedLink href={authHref(variant, "reset-pass")}>Forgot Password?</AuthMutedLink>
    </div>
  );
}
