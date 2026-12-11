import { useId } from "react";
import { cn } from "@ds/lib/cn";
import { TONE_BORDER, TONE_PEER_CHECKED, TONE_TEXT, type Tone } from "./tones";

export type ToggleOption = { value: string; label: string };

/**
 * Botões de alternância (`checkbox` ou `radio` escondido + label estilizado).
 * Várias opções formam um grupo unido, com bordas coladas.
 */
export function ToggleButtonGroup({
  options,
  tone,
  type,
  name,
  defaultChecked = [],
}: {
  options: readonly ToggleOption[];
  tone: Tone;
  type: "checkbox" | "radio";
  name?: string;
  defaultChecked?: readonly string[];
}) {
  const groupId = useId();
  return (
    <div className="inline-flex">
      {options.map((option, index) => {
        const isFirst = index === 0;
        const isLast = index === options.length - 1;
        const id = `${groupId}-${option.value}`;
        return (
          <div key={option.value}>
            <input
              id={id}
              type={type}
              name={type === "radio" ? name : undefined}
              defaultChecked={defaultChecked.includes(option.value)}
              className="peer sr-only"
            />
            <label
              htmlFor={id}
              className={cn(
                "inline-flex h-9.25 cursor-pointer items-center justify-center border border-solid px-4 font-ds-text text-ds-body font-medium transition-colors peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ds-primary-focus",
                TONE_BORDER[tone],
                TONE_TEXT[tone],
                TONE_PEER_CHECKED[tone],
                options.length > 1 && !isFirst && "-ms-px",
                options.length > 1 && !isFirst && !isLast && "rounded-none",
                options.length > 1 && isFirst && "rounded-s-ds-xs rounded-e-none",
                options.length > 1 && isLast && "rounded-e-ds-xs rounded-s-none",
                options.length === 1 && "rounded-ds-xs",
              )}
            >
              {option.label}
            </label>
          </div>
        );
      })}
    </div>
  );
}
