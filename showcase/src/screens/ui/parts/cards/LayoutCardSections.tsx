import { cn } from "@ds/lib/cn";
import {
  GROUP_CARDS,
  HORIZONTAL_TEXT,
  LAST_UPDATED,
  NAV_TABS,
  STRETCHED_CARDS,
  STRETCHED_TEXT,
  SUPPORT_TEXT,
} from "../../../../data/ui/cards";
import { PhotoPlaceholder } from "../PhotoPlaceholder";
import { CardTitle, PacesCard, PacesCardBody, PacesCardFooter, PacesCardHeader, SMALL_MUTED_CLASS } from "../PacesCard";
import { toneButtonClass, ToneButton } from "../ToneButton";

function HorizontalCard({ imageFirst, seed }: { imageFirst: boolean; seed: number }) {
  const image = <PhotoPlaceholder seed={seed} className="h-full min-h-44 w-full" />;
  return (
    <PacesCard className="overflow-hidden">
      <div className="grid grid-cols-1 items-stretch md:grid-cols-3">
        {imageFirst ? <div>{image}</div> : null}
        <div className="md:col-span-2">
          <PacesCardBody>
            <CardTitle className="mb-2.5">Card with Horizontal Mode</CardTitle>
            <p className="mb-4">{HORIZONTAL_TEXT}</p>
            <p className={SMALL_MUTED_CLASS}>{LAST_UPDATED}</p>
          </PacesCardBody>
        </div>
        {imageFirst ? null : <div>{image}</div>}
      </div>
    </PacesCard>
  );
}

/** Dois cartões com imagem ao lado do texto (imagem à esquerda e à direita). */
export function HorizontalCards() {
  return (
    <div className="mb-5 grid grid-cols-1 items-start gap-5 xl:grid-cols-2">
      <HorizontalCard imageFirst seed={0} />
      <HorizontalCard imageFirst={false} seed={1} />
    </div>
  );
}

/** Cartões inteiros clicáveis (`stretched-link`): o botão reage ao hover do cartão. */
export function StretchedLinkCards() {
  const firstSeed = 2;
  return (
    <div className="mb-5 grid grid-cols-1 items-start gap-5 md:grid-cols-2 xl:grid-cols-4">
      {STRETCHED_CARDS.map(({ withButton }, index) => (
        <PacesCard key={index} className="group overflow-hidden">
          <a
            href="#ui-cards"
            onClick={(event) => event.preventDefault()}
            className="block rounded-ds-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ds-primary-focus"
          >
            <PhotoPlaceholder seed={firstSeed + index} className="aspect-4/3 w-full" />
            <PacesCardBody>
              <CardTitle className={cn(withButton ? "mb-2.5" : "mb-3 text-ds-primary")}>Card with stretched link</CardTitle>
              {withButton ? (
                <span className={cn(toneButtonClass({ tone: "primary", size: "sm" }), "mt-3 group-hover:brightness-90")}>
                  Button
                </span>
              ) : (
                <p>{STRETCHED_TEXT}</p>
              )}
            </PacesCardBody>
          </a>
        </PacesCard>
      ))}
    </div>
  );
}

const GROUP_SEED_OFFSET = 4;

/** Cartões agrupados (colados, só as pontas arredondadas), com imagem ou com rodapé. */
export function CardGroups() {
  const lastIndex = GROUP_CARDS.length - 1;
  const edgeClass = (index: number) =>
    index === 0 ? "md:rounded-s-ds-lg md:rounded-e-none" : index === lastIndex ? "md:rounded-s-none md:rounded-e-ds-lg" : "md:rounded-none";

  return (
    <>
      <div className="mb-5 grid grid-cols-1 gap-3 md:grid-cols-3 md:gap-0">
        {GROUP_CARDS.map(({ text }, index) => (
          <PacesCard key={index} className={cn("h-full overflow-hidden", edgeClass(index))}>
            <PhotoPlaceholder seed={GROUP_SEED_OFFSET + index} className="aspect-4/3 w-full" />
            <PacesCardBody>
              <CardTitle className="mb-2.5">Card title</CardTitle>
              <p className="mb-4">{text}</p>
              <p className={SMALL_MUTED_CLASS}>{LAST_UPDATED}</p>
            </PacesCardBody>
          </PacesCard>
        ))}
      </div>

      <div className="mb-5 grid grid-cols-1 gap-3 md:grid-cols-3 md:gap-0">
        {GROUP_CARDS.map(({ text }, index) => (
          <PacesCard key={index} className={cn("h-full", edgeClass(index))}>
            <PacesCardBody>
              <CardTitle className="mb-2.5">Card title</CardTitle>
              <p>{text}</p>
            </PacesCardBody>
            <PacesCardFooter>
              <p className={SMALL_MUTED_CLASS}>{LAST_UPDATED}</p>
            </PacesCardFooter>
          </PacesCard>
        ))}
      </div>
    </>
  );
}

/** Cartões com navegação no cabeçalho: abas e botão de pílula. */
export function NavigationCards() {
  const [active, ...others] = NAV_TABS;
  return (
    <div className="grid grid-cols-1 items-start gap-5 xl:grid-cols-2">
      <PacesCard>
        <PacesCardHeader dashed className="pb-0">
          <nav className="flex" aria-label="Abas do cartão">
            <a
              href="#ui-cards"
              onClick={(event) => event.preventDefault()}
              aria-current="page"
              className="rounded-t-ds-lg border border-b-0 border-ds-hairline px-4 py-2 text-center text-sm font-medium text-ds-primary"
            >
              {active}
            </a>
            <a href="#ui-cards" onClick={(event) => event.preventDefault()} className="px-4 py-2 font-medium text-ds-body-muted">
              {others[0]}
            </a>
            <span aria-disabled="true" className="px-4 py-2 font-medium">
              {others[1]}
            </span>
          </nav>
        </PacesCardHeader>
        <NavigationCardBody />
      </PacesCard>

      <PacesCard>
        <PacesCardHeader dashed={false}>
          <nav className="flex items-center" aria-label="Abas do cartão">
            <a href="#ui-cards" onClick={(event) => event.preventDefault()} className={toneButtonClass({ tone: "primary", size: "sm" })}>
              {active}
            </a>
            <a href="#ui-cards" onClick={(event) => event.preventDefault()} className="px-4 py-2 font-medium text-ds-body-muted">
              {others[0]}
            </a>
            <span aria-disabled="true" className="px-4 py-2 font-medium">
              {others[1]}
            </span>
          </nav>
        </PacesCardHeader>
        <NavigationCardBody />
      </PacesCard>
    </div>
  );
}

function NavigationCardBody() {
  return (
    <PacesCardBody>
      <CardTitle className="mb-2 text-center">Special title treatment</CardTitle>
      <p className="mb-4 text-center">{SUPPORT_TEXT}</p>
      <div className="text-center">
        <ToneButton tone="primary" size="sm">
          Go somewhere
        </ToneButton>
      </div>
    </PacesCardBody>
  );
}
