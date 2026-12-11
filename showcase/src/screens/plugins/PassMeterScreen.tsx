import { useState } from "react";
import { TextField } from "@ds";
import { Icon } from "@/components/Icon";
import { cn } from "@ds/lib/cn";
import { CollapsibleCard } from "./parts/CollapsibleCard";
import {
  PASSWORD_RULES,
  PASSWORD_SEGMENT_COUNT,
  SEGMENT_TONE_CLASS,
  scorePassword,
} from "./parts/passwordRules";

const HINT = "Use 8 or more characters with a mix of letters, numbers & symbols.";

function StrengthBar({ password }: { password: string }) {
  const score = scorePassword(password);
  return (
    <div className="mb-3 flex gap-2" role="meter" aria-label="Password strength" aria-valuemin={0} aria-valuemax={PASSWORD_SEGMENT_COUNT} aria-valuenow={score}>
      {Array.from({ length: PASSWORD_SEGMENT_COUNT }, (_, index) => (
        <div
          key={index}
          className={cn(
            "h-1 flex-1 rounded-ds-pill transition-colors",
            index < score ? SEGMENT_TONE_CLASS[score] : "bg-ds-surface-pearl",
          )}
        />
      ))}
    </div>
  );
}

function ProgressBarCard() {
  const [password, setPassword] = useState("");
  return (
    <CollapsibleCard title="Progress Bar">
      <TextField
        type="password"
        aria-label="Password"
        placeholder="Password"
        value={password}
        onChange={(event) => setPassword(event.target.value)}
        className="mb-3"
      />
      <StrengthBar password={password} />
      <p className="text-ds-fine-print text-ds-ink-muted-48">{HINT}</p>
    </CollapsibleCard>
  );
}

function PasswordConditionCard() {
  const [password, setPassword] = useState("");
  const [open, setOpen] = useState(false);
  return (
    <CollapsibleCard title="Password Condition">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="password-recipe"
        onClick={() => setOpen((value) => !value)}
        className="mb-1.5 block cursor-pointer text-start font-ds-text text-ds-caption-strong text-ds-ink"
      >
        Magic Password ✨ (Click Here)
      </button>
      <TextField
        type="password"
        aria-label="Enter password"
        placeholder="Enter password"
        value={password}
        onFocus={() => setOpen(true)}
        onChange={(event) => setPassword(event.target.value)}
      />
      <div className="mt-1 text-ds-fine-print text-ds-ink-muted-48">{HINT}</div>
      <div id="password-recipe" hidden={!open} className="w-full overflow-hidden">
        <div className="p-3">
          <h5 className="mb-2 font-ds-text text-ds-caption-strong text-ds-ink">Password Recipe:</h5>
          <ul className="flex flex-col gap-2">
            {PASSWORD_RULES.map((rule) => {
              const valid = rule.test(password);
              return (
                <li
                  key={rule.id}
                  className={cn(
                    "flex items-center gap-1.5 text-ds-caption",
                    valid ? "text-ds-success" : "text-ds-danger",
                  )}
                >
                  <Icon name={valid ? "tabler:check" : "tabler:x"} />
                  <span>
                    {rule.prefix} <b>{rule.emphasis}</b>
                    {rule.suffix}
                  </span>
                  <span className="sr-only">{valid ? "(met)" : "(not met)"}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </CollapsibleCard>
  );
}

export default function PassMeterScreen() {
  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <div>
        <ProgressBarCard />
      </div>
      <div>
        <PasswordConditionCard />
      </div>
    </div>
  );
}
