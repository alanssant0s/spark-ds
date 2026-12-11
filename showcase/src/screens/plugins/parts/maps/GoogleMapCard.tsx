import { Card } from "@ds";
import { Icon } from "@/components/Icon";
import { GOOGLE_MAP_HEIGHT_PX, type GoogleMapSpec } from "@/data/plugins/googleMaps";
import { CITY_WORLD } from "@/data/plugins/mapScenes";
import { CityScene } from "./CityScene";
import { MapPanel } from "./MapControls";
import { MAP_PALETTES } from "./mapPalettes";
import { SvgMap } from "./SvgMap";

/** Cartão de mapa estilo Google: cena de cidade, pino com popup, ficha do lugar e zoom embaixo à direita. */
export function GoogleMapCard({ spec }: { spec: GoogleMapSpec }) {
  return (
    <Card title={spec.title} description={spec.description}>
      <SvgMap
        world={CITY_WORLD}
        ariaLabel={`${spec.place.name} map`}
        height={GOOGLE_MAP_HEIGHT_PX}
        background={MAP_PALETTES[spec.theme].land}
        zoomPosition="bottom-right"
        initialLevel={spec.initialLevel}
        topLeft={
          <MapPanel className="flex items-start gap-2">
            <Icon name="tabler:map-pin" className="mt-0.5 shrink-0 text-ds-danger" />
            <div>
              <p className="font-semibold">{spec.place.name}</p>
              <p className="text-ds-ink-muted-80">{spec.place.address}</p>
            </div>
          </MapPanel>
        }
        markers={[
          {
            id: spec.id,
            point: spec.pin,
            label: spec.place.name,
            popup: { title: spec.place.name, body: spec.place.address },
            tone: "danger",
          },
        ]}
      >
        <CityScene scene={spec.scene} theme={spec.theme} />
      </SvgMap>
    </Card>
  );
}
