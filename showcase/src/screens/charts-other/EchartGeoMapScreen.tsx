import { ChartCard } from "./parts/ChartCard";
import { ChartGrid } from "./parts/ChartGrid";
import { IcelandMap } from "./parts/geo/IcelandMap";
import { UsMorphMap } from "./parts/geo/UsMorphMap";
import { UsPieMap } from "./parts/geo/UsPieMap";
import { UsaMap } from "./parts/geo/UsaMap";
import { WorldMap } from "./parts/geo/WorldMap";

export default function EchartGeoMapScreen() {
  return (
    <ChartGrid>
      <ChartCard title="World Map">
        <WorldMap />
      </ChartCard>
      <ChartCard title="USA Map">
        <UsaMap />
      </ChartCard>
      <ChartCard title="Morphing between Map and Bar Chart">
        <UsMorphMap />
      </ChartCard>
      <ChartCard title="Pie Chart on Geo Map">
        <UsPieMap />
      </ChartCard>
      <ChartCard title="GEO SVG Scatter">
        <IcelandMap />
      </ChartCard>
    </ChartGrid>
  );
}
