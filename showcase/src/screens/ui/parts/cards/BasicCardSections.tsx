import { cn } from "@ds/lib/cn";
import {
  BASIC_CARDS,
  BORDERED_CARDS,
  CODE_SNIPPET,
  QUICK_TEXT,
  SUPPORT_TEXT,
} from "../../../../data/ui/cards";
import { toneText } from "../tones";
import {
  CardTitle,
  PacesCard,
  PacesCardBody,
  PacesCardFooter,
  PacesCardHeader,
  SMALL_MUTED_CLASS,
} from "../PacesCard";
import { ToneButton } from "../ToneButton";
import { ActionToolsCard } from "./ActionToolsCard";

/** Quatro cartões simples: sem título, com título, cor sólida e "gradiente". */
export function BasicCards() {
  return (
    <div className="mb-5 grid grid-cols-1 items-start gap-5 md:grid-cols-2 xl:grid-cols-4">
      {BASIC_CARDS.map(({ title, surface }, index) => {
        const colored = surface !== "default";
        return (
          <PacesCard key={index} surface={surface}>
            <PacesCardBody>
              {title ? <CardTitle className="mb-2.5">{title}</CardTitle> : null}
              <p className="mb-4">{QUICK_TEXT}</p>
              <ToneButton tone={colored ? "default" : "primary"} size="sm" className={colored ? "hover:text-ds-primary" : undefined}>
                Button
              </ToneButton>
            </PacesCardBody>
          </PacesCard>
        );
      })}
    </div>
  );
}

/** Cartões com cabeçalho, sub-cabeçalho e rodapé. */
export function HeaderCards() {
  return (
    <div className="mb-5 grid grid-cols-1 items-start gap-5 md:grid-cols-3">
      <PacesCard>
        <PacesCardHeader>
          <CardTitle as="h4">Card with Header</CardTitle>
        </PacesCardHeader>
        <PacesCardBody>
          <CardTitle className="mb-2.5">Special title treatment</CardTitle>
          <p className="mb-4">{SUPPORT_TEXT}</p>
          <ToneButton tone="primary" size="sm">
            Go somewhere
          </ToneButton>
        </PacesCardBody>
      </PacesCard>

      <PacesCard>
        <PacesCardHeader block>
          <CardTitle as="h4" className="mb-1.25">
            Card with Sub Header
          </CardTitle>
          <h6 className={`${SMALL_MUTED_CLASS} font-medium`}>Card subtitle</h6>
        </PacesCardHeader>
        <PacesCardBody>
          <p className="mb-4">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante.</p>
          <p>Someone famous in Source Title</p>
        </PacesCardBody>
      </PacesCard>

      <PacesCard>
        <PacesCardHeader>
          <span className="font-ds-text text-ds-body">Featured Card Title</span>
        </PacesCardHeader>
        <PacesCardBody>
          <ToneButton tone="primary" size="sm">
            Go somewhere
          </ToneButton>
        </PacesCardBody>
        <PacesCardFooter>
          <span className="text-ds-ink-muted-48">2 days ago</span>
        </PacesCardFooter>
      </PacesCard>
    </div>
  );
}

/** Cartões com ferramentas de ação no cabeçalho. */
export function AdvancedCards() {
  return (
    <div className="mb-5 grid grid-cols-1 items-start gap-5 md:grid-cols-3">
      <ActionToolsCard title="Card with Action Tools" tools={["refresh", "close"]}>
        <p className="mb-4">{SUPPORT_TEXT}</p>
        <ToneButton tone="primary" size="sm">
          Go somewhere
        </ToneButton>
      </ActionToolsCard>

      <ActionToolsCard
        title="Card with Action Tools & Background Colors"
        tools={["collapse", "refresh", "close"]}
        surface="info"
      >
        <p className="mb-4 text-ds-on-primary">{SUPPORT_TEXT}</p>
        <ToneButton tone="default" size="sm" className="hover:text-ds-primary">
          Go somewhere
        </ToneButton>
      </ActionToolsCard>

      <ActionToolsCard title="Card with Action Tools" tools={["code"]} code={CODE_SNIPPET}>
        <p className="mb-4">{SUPPORT_TEXT}</p>
        <ToneButton tone="primary" size="sm">
          Go somewhere
        </ToneButton>
      </ActionToolsCard>
    </div>
  );
}

/** Cartões com bordas coloridas, tracejadas, duplas e laterais. */
export function BorderedCards() {
  return (
    <div className="mb-5 grid grid-cols-1 items-start gap-5 md:grid-cols-3">
      {BORDERED_CARDS.map(({ title, borderClassName, titleTone, buttonTone, titleSpacing }, index) => (
        <PacesCard key={index} className={borderClassName}>
          <PacesCardBody>
            <CardTitle
              as="h4"
              className={cn(titleSpacing === "tight" ? "mb-2.5" : "mb-3", titleTone && toneText[titleTone])}
            >
              {title}
            </CardTitle>
            <p className="mb-4">{SUPPORT_TEXT}</p>
            <ToneButton tone={buttonTone} size="sm">
              Button
            </ToneButton>
          </PacesCardBody>
        </PacesCard>
      ))}
    </div>
  );
}
