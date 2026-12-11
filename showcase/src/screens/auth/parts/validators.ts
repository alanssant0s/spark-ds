/** Regras de validação reutilizadas pelos formulários de auth. Retornam a mensagem de erro ou `undefined`. */

export const MIN_PASSWORD_LENGTH = 8;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function requiredText(value: string, message: string): string | undefined {
  return value.trim() ? undefined : message;
}

export function validEmail(value: string): string | undefined {
  if (!value.trim()) return "Email address is required.";
  return EMAIL_PATTERN.test(value) ? undefined : "Enter a valid email address.";
}

export function validPassword(value: string): string | undefined {
  if (!value) return "Password is required.";
  return value.length >= MIN_PASSWORD_LENGTH
    ? undefined
    : `Use at least ${MIN_PASSWORD_LENGTH} characters.`;
}

export function matchingPassword(value: string, original: string): string | undefined {
  if (!value) return "Confirm your new password.";
  return value === original ? undefined : "Passwords do not match.";
}

export function completeCode(value: string, length: number): string | undefined {
  return value.length === length ? undefined : `Enter all ${length} digits.`;
}

export function accepted(value: boolean, message: string): string | undefined {
  return value ? undefined : message;
}

/** Remove chaves sem erro para o validador devolver só o que falhou. */
export function pickErrors<V extends Record<string, unknown>>(
  candidates: Partial<Record<keyof V, string | undefined>>,
): Partial<Record<keyof V, string>> {
  const result: Partial<Record<keyof V, string>> = {};
  for (const key of Object.keys(candidates) as (keyof V)[]) {
    const message = candidates[key];
    if (message) result[key] = message;
  }
  return result;
}

/** Força de 0 a 4: tamanho, caixa mista, número e símbolo. */
export function passwordStrength(value: string): number {
  const checks = [
    value.length >= MIN_PASSWORD_LENGTH,
    /[a-z]/.test(value) && /[A-Z]/.test(value),
    /\d/.test(value),
    /[^A-Za-z0-9]/.test(value),
  ];
  return checks.filter(Boolean).length;
}
