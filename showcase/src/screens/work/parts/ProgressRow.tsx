import type { WorkTone } from "@/data/work/types";
import { ToneProgress } from "./ToneProgress";

export type ProgressRowProps = {
  label: string;
  value: number;
  tone: WorkTone;
  /** Tamanho do rótulo: `xs` = 13px (cartões de projeto), `sm` = 14px (cartões de time). */
  labelSize?: "xs" | "sm";
};

const LABEL_SIZE_CLASS = { xs: "text-ds-fine-print", sm: "text-ds-body" } as const;

/** "Progress  65%" em cima e a barra embaixo (cartões de projeto e de time). */
export function ProgressRow({ label, value, tone, labelSize = "xs" }: ProgressRowProps) {
  return (
    <div>
      <div className="mb-2.5 flex items-center justify-between gap-2">
        <p className={`font-ds-text ${LABEL_SIZE_CLASS[labelSize]} font-semibold text-ds-ink-muted-48`}>{label}</p>
        <p className="font-ds-text text-ds-body font-semibold text-ds-ink">{`${value}%`}</p>
      </div>
      <ToneProgress value={value} tone={tone} label={`${label} ${value}%`} thickness="sm" />
    </div>
  );
}
