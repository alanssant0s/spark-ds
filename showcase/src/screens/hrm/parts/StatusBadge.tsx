import { Badge, type BadgeTone } from "@ds";

export type ToneMap<T extends string> = Record<T, BadgeTone>;

/** Pílula de status; o mapa status → tom vem da tela (ver `statusTones.ts`). */
export function StatusBadge<T extends string>({ status, tones }: { status: T; tones: ToneMap<T> }) {
  return (
    <Badge tone={tones[status]} size="dense">
      {status}
    </Badge>
  );
}
