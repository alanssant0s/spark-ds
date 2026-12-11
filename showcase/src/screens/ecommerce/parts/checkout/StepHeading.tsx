import type { ReactNode } from "react";

/** Título + descrição de um bloco do assistente de checkout. */
export function StepHeading({ title, description }: { title: ReactNode; description?: ReactNode }) {
  return (
    <div>
      <h5 className="my-1.25 font-ds-secondary text-[15px] leading-normal font-medium text-ds-ink">{title}</h5>
      {description ? <p className="mb-7.5 leading-normal text-ds-ink-muted-48">{description}</p> : null}
    </div>
  );
}
