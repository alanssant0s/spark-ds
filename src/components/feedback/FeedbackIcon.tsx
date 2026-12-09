import { cn } from "../../lib/cn";
import { feedbackIconClass, type AlertTone } from "./tones";

type FeedbackIconProps = {
  tone: AlertTone;
  className?: string;
};

export function FeedbackIcon({ tone, className }: FeedbackIconProps) {
  const glyph = cn("size-5 shrink-0", feedbackIconClass[tone], className);

  if (tone === "success") {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden className={glyph}>
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.75" />
        <path
          d="m8.5 12.2 2.3 2.3 4.7-5"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (tone === "warning") {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden className={glyph}>
        <path
          d="M12 3.8 21.2 19.5H2.8L12 3.8Z"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
        <path
          d="M12 10v4.2"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
        <circle cx="12" cy="16.8" r="1" fill="currentColor" />
      </svg>
    );
  }

  if (tone === "error") {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden className={glyph}>
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.75" />
        <path
          d="m9 9 6 6M15 9l-6 6"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden className={glyph}>
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.75" />
      <path
        d="M12 10.8V16.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <circle cx="12" cy="7.8" r="1.1" fill="currentColor" />
    </svg>
  );
}
