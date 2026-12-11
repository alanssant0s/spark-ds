export const PASSWORD_SEGMENT_COUNT = 4;
export const PASSWORD_MIN_LENGTH = 8;

/** Cor de cada segmento conforme a pontuação (1 fraca … 4 forte). */
export const SEGMENT_TONE_CLASS: Record<number, string> = {
  1: "bg-ds-danger",
  2: "bg-ds-warning",
  3: "bg-ds-info",
  4: "bg-ds-success",
};

/** Mesma pontuação do plugin original: tamanho, maiúscula, número e símbolo. */
export function scorePassword(password: string): number {
  let score = 0;
  if (password.length >= PASSWORD_MIN_LENGTH) score += 1;
  if (/[A-Z]/.test(password)) score += 1;
  if (/\d/.test(password)) score += 1;
  if (/[\W_]/.test(password)) score += 1;
  return score;
}

export type PasswordRule = {
  id: string;
  prefix: string;
  emphasis: string;
  suffix: string;
  test: (password: string) => boolean;
};

export const PASSWORD_RULES: PasswordRule[] = [
  { id: "length", prefix: "Minimum", emphasis: "8 characters", suffix: "", test: (value) => value.length >= PASSWORD_MIN_LENGTH },
  { id: "lower", prefix: "At", emphasis: "lowercase", suffix: " letter (a-z)", test: (value) => /[a-z]/.test(value) },
  { id: "upper", prefix: "At least", emphasis: "uppercase", suffix: " letter (A-Z)", test: (value) => /[A-Z]/.test(value) },
  { id: "number", prefix: "A least", emphasis: "number", suffix: " (0-9)", test: (value) => /[0-9]/.test(value) },
];
