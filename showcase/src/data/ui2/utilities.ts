import type { Tone } from "@/screens/ui2/parts/tones";

export const UTILITY_COPY = {
  colorBackground:
    "Color and background helpers combine text and background styling into a single utility. A suitable contrasting text color is automatically chosen to ensure good readability.",
  backgroundOpacity:
    "Background color utilities are built using variables, allowing colors to update in real time without recompiling and enabling flexible transparency adjustments.",
  textOpacity:
    "Text color utilities use variables to support real-time color updates without recompiling, while allowing flexible transparency control.",
  opacity:
    "Opacity controls how transparent an element appears. Higher values make the element more visible, while lower values increase transparency. You can adjust opacity to achieve the desired visual effect.",
  borderRadius: "Add classes to an element to easily round its corners.",
  borderRadiusSize:
    "Adjust the size of rounded corners to make them appear smaller or larger, depending on your design needs.",
  userSelect:
    "Control how content can be selected when users interact with it, allowing selection to be enabled, disabled, or handled automatically.",
  positionArrange: "Easily position elements relative to their container using simple edge-based positioning utilities.",
  positionCenter: "You can also center elements easily by using transform-based positioning for precise alignment.",
  positionAxis:
    "Elements can also be centered along only the horizontal or vertical axis for more precise positioning control.",
  shadows:
    "Shadows are disabled by default but can be easily added or removed using utility options. Multiple shadow sizes are available to suit different design and layout requirements.",
  height:
    "Height utility classes in Tailwind CSS provide quick control over element height using predefined values such as 25%, 50%, 75%, 100%, and auto. These utilities make it easy to build consistent and responsive layouts.",
  objectFit:
    "Object-fit utilities allow you to control how media elements like images and videos resize within their containers. You can preserve the aspect ratio, fill the container, or stretch the content based on your layout needs.",
  zIndex:
    "Use z-index utilities to control the stacking order of elements. These utilities work when an element has a non-static position, such as relative, absolute, or fixed.",
} as const;

export type SwatchRow = { key: string; label: string; className: string };

/** "Color & Background": tom + texto de contraste (`bg-light` usa texto escuro). */
export const COLOR_BACKGROUND_ROWS: readonly { tone: Tone; label: string }[] = [
  { tone: "primary", label: "Primary with contrasting color(.bg-primary)" },
  { tone: "secondary", label: "Secondary with contrasting color (.bg-secondary)" },
  { tone: "success", label: "Success with contrasting color (.bg-success)" },
  { tone: "danger", label: "Danger with contrasting color (.bg-danger)" },
  { tone: "warning", label: "Warning with contrasting color (.bg-warning)" },
  { tone: "info", label: "Info with contrasting color (.bg-info)" },
  { tone: "light", label: "Light with contrasting color (.bg-light)" },
  { tone: "dark", label: "Dark with contrasting color (.bg-dark)" },
];

/** Opacidade de fundo: duas pilhas (primário e escuro). Classes literais para o Tailwind. */
export const PRIMARY_OPACITY_ROWS: readonly SwatchRow[] = [
  { key: "100", label: "This is default primary background", className: "bg-ds-primary text-ds-on-primary" },
  { key: "75", label: "This is 75% opacity primary background", className: "bg-ds-primary/75 text-ds-on-primary" },
  { key: "50", label: "This is 50% opacity primary background", className: "bg-ds-primary/50 text-ds-ink-muted-80" },
  { key: "25", label: "This is 25% opacity primary background", className: "bg-ds-primary/25 text-ds-ink-muted-80" },
  { key: "15", label: "This is 10% opacity success background", className: "bg-ds-primary/15 text-ds-ink-muted-80" },
];

export const DARK_OPACITY_ROWS: readonly SwatchRow[] = [
  { key: "100", label: "This is default primary background", className: "bg-ds-surface-tile-3 text-ds-on-primary" },
  { key: "75", label: "This is 75% opacity primary background", className: "bg-ds-surface-tile-3/75 text-ds-on-primary" },
  { key: "50", label: "This is 50% opacity primary background", className: "bg-ds-surface-tile-3/50 text-ds-ink-muted-80" },
  { key: "25", label: "This is 25% opacity primary background", className: "bg-ds-surface-tile-3/25 text-ds-ink-muted-80" },
  { key: "15", label: "This is 10% opacity success background", className: "bg-ds-surface-tile-3/15 text-ds-ink-muted-80" },
];

export const TEXT_OPACITY_ROWS: readonly SwatchRow[] = [
  { key: "100", label: "This is default primary text", className: "text-ds-primary" },
  { key: "75", label: "This is 75% opacity primary text", className: "text-ds-primary/75" },
  { key: "50", label: "This is 50% opacity primary text", className: "text-ds-primary/50" },
  { key: "25", label: "This is 25% opacity primary text", className: "text-ds-primary/25" },
];

export const OPACITY_BUTTONS: readonly SwatchRow[] = [
  { key: "100", label: "100%", className: "opacity-100" },
  { key: "75", label: "75%", className: "opacity-75" },
  { key: "50", label: "50%", className: "opacity-50" },
  { key: "25", label: "25%", className: "opacity-25" },
];

export type RadiusSample = { key: string; className: string };

export const RADIUS_SAMPLES: readonly RadiusSample[] = [
  { key: "all", className: "size-11 rounded-ds-md" },
  { key: "top", className: "size-11 rounded-t-ds-md" },
  { key: "end", className: "size-11 rounded-e-ds-md" },
  { key: "bottom", className: "size-11 rounded-b-ds-md" },
  { key: "start", className: "size-11 rounded-s-ds-md" },
  { key: "circle", className: "size-11 rounded-ds-full" },
  { key: "pill", className: "h-11 w-20 rounded-4xl" },
];

export const RADIUS_SIZE_SAMPLES: readonly RadiusSample[] = [
  { key: "none", className: "size-11" },
  { key: "xs", className: "size-11 rounded-ds-xs" },
  { key: "md", className: "size-11 rounded-ds-md" },
  { key: "lg", className: "size-11 rounded-ds-lg" },
  { key: "2xl", className: "size-11 rounded-2xl" },
  { key: "full", className: "size-11 rounded-ds-full" },
];

export const SELECT_SAMPLES: readonly SwatchRow[] = [
  { key: "all", label: "This paragraph will be entirely selected when clicked by the user.", className: "select-all" },
  { key: "auto", label: "This paragraph has default select behavior.", className: "select-auto" },
  { key: "none", label: "This paragraph will not be selectable when clicked by the user.", className: "select-none" },
];

export type OverflowSample = { key: string; code: string; text: string; className: string };

export const OVERFLOW_SAMPLES: readonly OverflowSample[] = [
  {
    key: "auto",
    code: ".overflow-auto",
    text: "on an element with set width and height dimensions. By design, this content will vertically scroll.",
    className: "overflow-y-auto",
  },
  {
    key: "hidden",
    code: ".overflow-hidden",
    text: "on an element with set width and height dimensions.",
    className: "overflow-hidden",
  },
  {
    key: "visible",
    code: ".overflow-visible",
    text: "on an element with set width and height add more text dimensions Spark admin dashboard.",
    className: "overflow-visible",
  },
  {
    key: "scroll",
    code: ".overflow-scroll",
    text: "on an element with set width and height dimensions.",
    className: "overflow-scroll",
  },
];

/** Marcadores (`size-6`) posicionados dentro da caixa de cada exemplo de posição. */
export const POSITION_ARRANGE_MARKERS: readonly string[] = [
  "start-0 top-0",
  "end-0 top-0",
  "end-0 bottom-0",
  "start-0 bottom-0",
  "start-1/2 top-1/2",
  "end-1/2 bottom-1/2",
];

export const POSITION_CENTER_MARKERS: readonly string[] = [
  "start-0 top-0",
  "start-1/2 top-0",
  "start-full top-0",
  "start-0 top-1/2",
  "start-1/2 top-1/2",
  "start-full top-1/2",
  "start-0 top-full",
  "start-1/2 top-full",
  "start-full top-full",
].map((position) => `${position} -translate-x-1/2 -translate-y-1/2`);

export const POSITION_AXIS_MARKERS: readonly string[] = [
  "start-0 top-0",
  "start-1/2 top-0 -translate-x-1/2",
  "end-0 top-0",
  "start-0 top-1/2 -translate-y-1/2",
  "start-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2",
  "end-0 top-1/2 -translate-y-1/2",
  "start-0 bottom-0",
  "start-1/2 bottom-0 -translate-x-1/2",
  "end-0 bottom-0",
];

export const SHADOW_SAMPLES: readonly SwatchRow[] = [
  { key: "none", label: "No shadow", className: "bg-ds-canvas-parchment" },
  { key: "sm", label: "Small shadow", className: "shadow-sm" },
  { key: "md", label: "Regular shadow", className: "shadow" },
  { key: "lg", label: "Larger shadow", className: "shadow-lg" },
];

export const HEIGHT_SAMPLES: readonly SwatchRow[] = [
  { key: "25", label: "Height25%", className: "h-1/4" },
  { key: "50", label: "Height50%", className: "h-1/2" },
  { key: "75", label: "Height75%", className: "h-3/4" },
  { key: "100", label: "Height100%", className: "h-full" },
  { key: "auto", label: "Height auto", className: "h-auto" },
];

export type ObjectFitMode = "contain" | "cover" | "fill" | "scale-down" | "none";

export const OBJECT_FIT_MODES: readonly ObjectFitMode[] = ["contain", "cover", "fill", "scale-down", "none"];

/** Camadas do exemplo de z-index: do topo ao fundo (classe de z, margem e cor). */
export const Z_INDEX_LAYERS: readonly SwatchRow[] = [
  { key: "z-30", label: "z-30", className: "z-30 bg-ds-primary" },
  { key: "z-20", label: "z-20", className: "z-20 m-3 bg-ds-success" },
  { key: "z-10", label: "z-10", className: "z-10 m-6 bg-ds-secondary" },
  { key: "z-0", label: "z-0", className: "z-0 m-9 bg-ds-danger" },
  { key: "-z-10", label: "-z-10", className: "-z-10 m-18 bg-ds-info" },
];
