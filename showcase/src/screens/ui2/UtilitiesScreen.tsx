import { StaticCards } from "./parts/collapsibleContext";
import { CardColumn, CardGrid } from "./parts/CardGrid";
import {
  BackgroundOpacityCard,
  ColorBackgroundCard,
  OpacityCard,
  TextOpacityCard,
} from "./parts/ColorCards";
import {
  PositionArrangeCard,
  PositionAxisCard,
  PositionCenterCard,
} from "./parts/PositionCards";
import {
  BorderRadiusCard,
  BorderRadiusSizeCard,
  HeightCard,
  ObjectFitCard,
  OverflowCard,
  ShadowsCard,
  UserSelectCard,
  ZIndexCard,
} from "./parts/ShapeCards";

export default function UtilitiesScreen() {
  return (
    <StaticCards>
      <div className="flex flex-col gap-5">
        <CardGrid columns={3}>
          <ColorBackgroundCard />
          <BackgroundOpacityCard />
          <CardColumn>
            <TextOpacityCard />
            <OpacityCard />
          </CardColumn>
          <BorderRadiusCard />
          <BorderRadiusSizeCard />
          <UserSelectCard />
          <OverflowCard />
          <PositionArrangeCard />
          <PositionCenterCard />
          <PositionAxisCard />
          <ShadowsCard />
        </CardGrid>

        <CardGrid columns={2}>
          <HeightCard />
          <ObjectFitCard />
          <ZIndexCard />
        </CardGrid>
      </div>
    </StaticCards>
  );
}
