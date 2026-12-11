import { LeftColumn } from "./parts/social/LeftColumn";
import { RightColumn } from "./parts/social/RightColumn";

/** Widgets → Social (`widgets-social`): feed de publicações em duas colunas. */
export default function WidgetsSocialScreen() {
  return (
    <div className="mx-auto grid max-w-330 grid-cols-1 items-start gap-5 px-3 xl:grid-cols-2">
      <LeftColumn />
      <RightColumn />
    </div>
  );
}
