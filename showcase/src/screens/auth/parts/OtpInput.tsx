import { useRef, useState, type ChangeEvent, type ClipboardEvent, type KeyboardEvent } from "react";
import { cn } from "@ds";
import { fieldControlClass } from "@ds/lib/fieldStyles";
import { OTP_LENGTH } from "@/data/auth/authCopy";
import { AuthFieldLabel } from "./AuthFields";

const NON_DIGITS = /\D/g;

type OtpInputProps = {
  label: string;
  /** Recebe os dígitos digitados, sem buracos (ex.: `"123"`). */
  onChange: (code: string) => void;
  length?: number;
  error?: string;
  autoFocus?: boolean;
  id?: string;
};

/**
 * Entrada de código com um campo por dígito.
 * Avança o foco ao digitar, volta no Backspace, navega com as setas e aceita colar o código inteiro.
 */
export function OtpInput({ label, onChange, length = OTP_LENGTH, error, autoFocus = false, id }: OtpInputProps) {
  const [digits, setDigits] = useState<string[]>(() => Array.from({ length }, () => ""));
  const inputs = useRef<(HTMLInputElement | null)[]>([]);
  const groupId = id ?? "otp";

  const focusAt = (index: number) => {
    const target = inputs.current[Math.min(Math.max(index, 0), length - 1)];
    target?.focus();
    target?.select();
  };

  const commit = (next: string[]) => {
    setDigits(next);
    onChange(next.join(""));
  };

  const handleChange = (index: number) => (event: ChangeEvent<HTMLInputElement>) => {
    const typed = event.target.value.replace(NON_DIGITS, "").slice(-1);
    const next = [...digits];
    next[index] = typed;
    commit(next);
    if (typed) focusAt(index + 1);
  };

  const handleKeyDown = (index: number) => (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Backspace" && !digits[index]) {
      event.preventDefault();
      const next = [...digits];
      next[index - 1] = "";
      commit(next);
      focusAt(index - 1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      focusAt(index - 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      focusAt(index + 1);
    }
  };

  const handlePaste = (event: ClipboardEvent<HTMLInputElement>) => {
    const pasted = event.clipboardData.getData("text").replace(NON_DIGITS, "").slice(0, length);
    if (!pasted) return;
    event.preventDefault();
    commit(Array.from({ length }, (_, index) => pasted[index] ?? ""));
    focusAt(pasted.length);
  };

  return (
    <div className="mb-5">
      <AuthFieldLabel htmlFor={`${groupId}-0`}>{label}</AuthFieldLabel>
      <div className="flex gap-2" role="group" aria-label={label}>
        {digits.map((digit, index) => (
          <input
            key={index}
            id={`${groupId}-${index}`}
            ref={(node) => {
              inputs.current[index] = node;
            }}
            value={digit}
            inputMode="numeric"
            autoComplete="one-time-code"
            maxLength={1}
            autoFocus={autoFocus && index === 0}
            aria-label={`Digit ${index + 1} of ${length}`}
            aria-invalid={Boolean(error)}
            onChange={handleChange(index)}
            onKeyDown={handleKeyDown(index)}
            onPaste={handlePaste}
            onFocus={(event) => event.target.select()}
            className={cn(fieldControlClass({ error: Boolean(error) }), "h-9.5! min-w-0 flex-1 px-0! text-center")}
          />
        ))}
      </div>
      {error ? (
        <p role="alert" className="mt-1.5 text-ds-caption text-ds-primary">
          {error}
        </p>
      ) : null}
    </div>
  );
}
