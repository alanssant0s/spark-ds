import { Card } from "@ds";
import { cn } from "@ds/lib/cn";
import { TONE_LABEL, type Tone } from "../../../data/ui/tones";
import { toneSolid } from "./tones";

const SWATCH_HEIGHT_CLASS = "h-25";

/** Cartão de amostra de cor (`bg-*` de 100px + nome). */
export function ColorSwatch({ tone }: { tone: Tone }) {
  return (
    <Card>
      <div className={cn("rounded-ds-sm", SWATCH_HEIGHT_CLASS, toneSolid[tone])} />
      <h6 className="mt-5 text-center font-ds-text text-ds-body font-semibold text-ds-ink">{TONE_LABEL[tone]}</h6>
    </Card>
  );
}
