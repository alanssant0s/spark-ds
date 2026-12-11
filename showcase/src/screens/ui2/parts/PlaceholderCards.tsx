import { Button, Card } from "@ds";
import { CARD_SAMPLE_TEXT, LOADING_TEXT_SPANS } from "@/data/ui2/placeholders";
import { PlaceholderArt } from "./PlaceholderArt";
import { PlaceholderBar } from "./PlaceholderBar";

const CARD_CLASS = "overflow-hidden";

/** Cartão real (referência) — o par do `LoadingCard`. */
export function LoadedCard() {
  return (
    <Card flush className={CARD_CLASS}>
      <PlaceholderArt />
      <div className="p-5">
        <h5 className="mb-2.5 font-ds-text text-ds-body font-semibold text-ds-ink">Card Title</h5>
        <p className="mb-4 font-ds-text text-ds-body text-ds-ink-muted-80">{CARD_SAMPLE_TEXT}</p>
        <Button variant="primary" size="sm" onClick={undefined} type="button">
          Go somewhere
        </Button>
      </div>
    </Card>
  );
}

/** Mesmo cartão, com `Skeleton` no lugar do conteúdo. */
export function LoadingCard() {
  return (
    <Card flush className={CARD_CLASS}>
      <PlaceholderArt flat />
      <div className="p-5" aria-busy="true">
        <div className="mb-2.5 grid grid-cols-2">
          <PlaceholderBar soft pulse className="h-5.5" />
        </div>
        <div className="mb-4 grid grid-cols-12 gap-3">
          {LOADING_TEXT_SPANS.map((span, index) => (
            <PlaceholderBar key={index} soft pulse className={`h-3.25 ${span}`} />
          ))}
        </div>
        <div className="grid grid-cols-2">
          <Button variant="primary" size="md" disabled className="col-span-1 opacity-50">
            <span className="invisible">Read Only</span>
          </Button>
        </div>
      </div>
    </Card>
  );
}
