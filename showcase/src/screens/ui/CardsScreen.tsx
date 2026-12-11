import { AdvancedCards, BasicCards, BorderedCards, HeaderCards } from "./parts/cards/BasicCardSections";
import {
  CardGroups,
  HorizontalCards,
  NavigationCards,
  StretchedLinkCards,
} from "./parts/cards/LayoutCardSections";
import { GroupHeading } from "./parts/layout";

export default function CardsScreen() {
  return (
    <>
      <BasicCards />
      <HeaderCards />

      <GroupHeading>Advanced Card</GroupHeading>
      <AdvancedCards />

      <GroupHeading>Bordered Card</GroupHeading>
      <BorderedCards />

      <GroupHeading>Horizontal Card</GroupHeading>
      <HorizontalCards />

      <GroupHeading>Stretched Link</GroupHeading>
      <StretchedLinkCards />

      <GroupHeading>Card Group</GroupHeading>
      <CardGroups />

      <GroupHeading>Navigation with Card</GroupHeading>
      <NavigationCards />
    </>
  );
}
