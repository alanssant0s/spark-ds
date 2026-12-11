import { BADGE_CARDS, POSITIONED_DESCRIPTION } from "../../data/ui/badges";
import { TONE_LABEL } from "../../data/ui/tones";
import { CatalogSection } from "./parts/CatalogSection";
import { CatalogGrid } from "./parts/layout";
import { ToneBadge } from "./parts/ToneBadge";
import { ToneButton } from "./parts/ToneButton";

export default function BadgesScreen() {
  return (
    <CatalogGrid>
      {BADGE_CARDS.map((card) => (
        <CatalogSection key={card.title} title={card.title} description={card.description}>
          <div className="flex flex-wrap gap-2">
            {card.tones.map((tone, index) => (
              <ToneBadge key={tone} tone={tone} appearance={card.appearance} shape={card.shape}>
                {card.content === "index" ? index : TONE_LABEL[tone]}
              </ToneBadge>
            ))}
          </div>
        </CatalogSection>
      ))}

      <CatalogSection title="Positioned" description={POSITIONED_DESCRIPTION} mutedDescription={false}>
        <div className="flex flex-wrap gap-4">
          <ToneButton tone="primary" className="relative">
            Inbox
            <ToneBadge tone="danger" shape="pill" className="absolute -end-2 -top-2">
              99+
            </ToneBadge>
          </ToneButton>
          <ToneButton tone="primary" className="relative">
            Profile
            <span
              aria-label="Unread"
              className="absolute -end-1 -top-1 size-3 rounded-full border border-ds-canvas bg-ds-danger"
            />
          </ToneButton>
          <ToneButton tone="success">
            Notifications
            <ToneBadge tone="default">4</ToneBadge>
          </ToneButton>
        </div>
      </CatalogSection>
    </CatalogGrid>
  );
}
