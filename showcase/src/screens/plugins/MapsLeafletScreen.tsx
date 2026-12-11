import { ChoroplethMapCard } from "./parts/maps/ChoroplethMapCard";
import {
  BasicMapCard,
  CustomIconsCard,
  DraggableMapCard,
  LayerControlCard,
  ShapesMapCard,
  UserLocationCard,
} from "./parts/maps/LeafletCityMaps";

export default function MapsLeafletScreen() {
  return (
    <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
      <BasicMapCard />
      <ShapesMapCard />
      <DraggableMapCard />
      <UserLocationCard />
      <CustomIconsCard />
      <LayerControlCard />
      <ChoroplethMapCard />
    </div>
  );
}
