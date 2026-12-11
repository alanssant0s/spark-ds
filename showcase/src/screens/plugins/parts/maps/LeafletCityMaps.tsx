import { useMemo, useState, type ReactNode } from "react";
import { ToneButton } from "../ToneButton";
import {
  BASE_LAYERS,
  LANDMARKS,
  LEAFLET_COPY,
  LEAFLET_MAP_HEIGHT_PX,
  LEAF_MARKERS,
  OVERLAY_LAYERS,
  SHAPES,
} from "@/data/plugins/leafletMaps";
import { CITY_UNITS_PER_DEGREE, CITY_WORLD, LONDON_SCENE } from "@/data/plugins/mapScenes";
import { CityScene } from "./CityScene";
import { metersToUnits, projectRing, type LngLat, type Point } from "./geo";
import { LeafletCard } from "./LeafletCard";
import { LONDON_PROJECTION } from "./leafletProjection";
import { LayerControl, MapPanel } from "./MapControls";
import type { MapMarkerSpec } from "./MapMarker";
import { MAP_PALETTES, type MapTheme } from "./mapPalettes";
import { SvgMap } from "./SvgMap";

const SHAPE_STROKE_WIDTH = 2;
const FILL_OPACITY = 0.4;
const COORDINATE_DIGITS = 5;
const WORLD_CENTER: Point = { x: CITY_WORLD.width / 2, y: CITY_WORLD.height / 2 };
const INITIAL_LEVEL_WITH_SHAPES = 1;

const project = (position: LngLat) => LONDON_PROJECTION.project(position);

type LondonMapProps = {
  ariaLabel: string;
  theme?: MapTheme;
  markers?: MapMarkerSpec[];
  children?: ReactNode;
  topRight?: ReactNode;
  bottomLeft?: ReactNode;
  initialLevel?: number;
  initialPopupId?: string;
  onMarkerDrag?: (id: string, world: Point) => void;
};

/** Mapa-base de Londres com zoom no canto superior esquerdo, como o Leaflet. */
function LondonMap({ ariaLabel, theme = "road", children, ...rest }: LondonMapProps) {
  return (
    <SvgMap
      world={CITY_WORLD}
      ariaLabel={ariaLabel}
      height={LEAFLET_MAP_HEIGHT_PX}
      background={MAP_PALETTES[theme].land}
      zoomPosition="top-left"
      {...rest}
    >
      <CityScene scene={LONDON_SCENE} theme={theme} />
      {children}
    </SvgMap>
  );
}

export function BasicMapCard() {
  return (
    <LeafletCard copy={LEAFLET_COPY.basic}>
      <LondonMap ariaLabel="Basic map" />
    </LeafletCard>
  );
}

export function ShapesMapCard() {
  const circleCenter = project(SHAPES.circle.position);
  const circleRadius = metersToUnits(SHAPES.circle.radiusMeters, CITY_UNITS_PER_DEGREE);
  const polygonPath = projectRing(LONDON_PROJECTION, SHAPES.polygon.ring);
  const polygonCenter = useMemo(() => {
    const points = SHAPES.polygon.ring.map(project);
    return { x: points.reduce((sum, p) => sum + p.x, 0) / points.length, y: points.reduce((sum, p) => sum + p.y, 0) / points.length };
  }, []);
  const markers: MapMarkerSpec[] = [
    { id: "marker", label: "Marker", point: project(SHAPES.marker.position), popup: { body: SHAPES.marker.popup }, tone: "info" },
    { id: "circle", label: "Circle", point: circleCenter, popup: { body: SHAPES.circle.popup }, tone: "danger", icon: "tabler:circle-dot" },
    { id: "polygon", label: "Polygon", point: polygonCenter, popup: { body: SHAPES.polygon.popup }, tone: "primary", icon: "tabler:polygon" },
  ];
  return (
    <LeafletCard copy={LEAFLET_COPY.shapes}>
      <LondonMap ariaLabel="Marker, circle and polygon map" markers={markers} initialLevel={INITIAL_LEVEL_WITH_SHAPES}>
        <circle cx={circleCenter.x} cy={circleCenter.y} r={circleRadius} fillOpacity={FILL_OPACITY} strokeWidth={SHAPE_STROKE_WIDTH} className="fill-ds-danger stroke-ds-danger" />
        <path d={polygonPath} strokeLinejoin="round" fillOpacity={FILL_OPACITY} strokeWidth={SHAPE_STROKE_WIDTH} className="fill-ds-info stroke-ds-info" />
      </LondonMap>
    </LeafletCard>
  );
}

const formatCoordinate = (value: number) => value.toFixed(COORDINATE_DIGITS);

export function DraggableMapCard() {
  const [point, setPoint] = useState<Point>(() => project(LONDON_SCENE.center));
  const [lng, lat] = LONDON_PROJECTION.unproject(point);
  const markers: MapMarkerSpec[] = [
    {
      id: "drag",
      label: "Draggable marker",
      point,
      draggable: true,
      tone: "primary",
      popup: { title: "Marker position", body: `Lat: ${formatCoordinate(lat)}, Lng: ${formatCoordinate(lng)}` },
    },
  ];
  return (
    <LeafletCard copy={LEAFLET_COPY.draggable}>
      <LondonMap ariaLabel="Draggable marker map" markers={markers} initialPopupId="drag" onMarkerDrag={(_, world) => setPoint(world)} />
    </LeafletCard>
  );
}

type LocationState =
  | { status: "idle" }
  | { status: "locating" }
  | { status: "found"; accuracyMeters: number }
  | { status: "unavailable"; reason: string };

export function UserLocationCard() {
  const [state, setState] = useState<LocationState>({ status: "idle" });

  const locate = () => {
    if (!("geolocation" in navigator)) {
      setState({ status: "unavailable", reason: "Geolocation is not supported by this browser." });
      return;
    }
    setState({ status: "locating" });
    navigator.geolocation.getCurrentPosition(
      (position) => setState({ status: "found", accuracyMeters: Math.round(position.coords.accuracy) }),
      (error) => setState({ status: "unavailable", reason: error.message || "Location access was denied." }),
    );
  };

  const found = state.status === "found";
  const markers: MapMarkerSpec[] = found
    ? [{ id: "me", label: "Your location", point: WORLD_CENTER, tone: "info", popup: { body: `You are within ${state.accuracyMeters} meters from this point` } }]
    : [];

  return (
    <LeafletCard copy={LEAFLET_COPY.location}>
      <LondonMap
        ariaLabel="User location map"
        markers={markers}
        initialPopupId="me"
        topRight={
          <ToneButton size="sm" tone="primary" onClick={locate} disabled={state.status === "locating"}>
            {state.status === "locating" ? "Locating..." : "Locate me"}
          </ToneButton>
        }
        bottomLeft={state.status === "unavailable" ? <MapPanel>{state.reason}</MapPanel> : null}
      />
    </LeafletCard>
  );
}

export function CustomIconsCard() {
  const markers: MapMarkerSpec[] = LEAF_MARKERS.map((leaf) => ({
    id: leaf.id,
    label: leaf.label,
    point: project(leaf.position),
    tone: leaf.tone,
    icon: "tabler:leaf",
    popup: { body: leaf.label },
  }));
  return (
    <LeafletCard copy={LEAFLET_COPY.icons}>
      <LondonMap ariaLabel="Custom icons map" markers={markers} initialLevel={INITIAL_LEVEL_WITH_SHAPES} />
    </LeafletCard>
  );
}

export function LayerControlCard() {
  const [base, setBase] = useState<MapTheme>("road");
  const [overlays, setOverlays] = useState<ReadonlySet<string>>(() => new Set(OVERLAY_LAYERS.map((layer) => layer.id)));
  const toggleOverlay = (id: string) =>
    setOverlays((current) => {
      const next = new Set(current);
      if (!next.delete(id)) next.add(id);
      return next;
    });
  const center = project(SHAPES.circle.position);
  const radius = metersToUnits(SHAPES.circle.radiusMeters * 2, CITY_UNITS_PER_DEGREE);
  const markers: MapMarkerSpec[] = overlays.has("landmarks")
    ? LANDMARKS.map((landmark) => ({ id: landmark.id, label: landmark.label, point: project(landmark.position), popup: { body: landmark.label }, tone: "primary" as const }))
    : [];
  return (
    <LeafletCard copy={LEAFLET_COPY.layers}>
      <LondonMap
        ariaLabel="Layer control map"
        theme={base}
        markers={markers}
        topRight={
          <LayerControl
            baseLayers={[...BASE_LAYERS]}
            activeBase={base}
            onBaseChange={(id) => setBase(id as MapTheme)}
            overlays={[...OVERLAY_LAYERS]}
            activeOverlays={overlays}
            onOverlayToggle={toggleOverlay}
          />
        }
      >
        {overlays.has("circle") ? (
          <circle cx={center.x} cy={center.y} r={radius} fillOpacity={FILL_OPACITY} strokeWidth={SHAPE_STROKE_WIDTH} className="fill-ds-danger stroke-ds-danger" />
        ) : null}
      </LondonMap>
    </LeafletCard>
  );
}
