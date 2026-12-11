/**
 * Catálogo de animações do demo "Animate.css", reescritas como keyframes da
 * Web Animations API (`element.animate`). Sem CSS externo nem dependências.
 */
export type AnimationSpec = {
  name: string;
  keyframes: Keyframe[];
  /** Duração em ms; padrão `DEFAULT_DURATION_MS`. */
  durationMs?: number;
  easing?: string;
};

export type AnimationGroup = { id: string; title: string; animations: AnimationSpec[] };

export const DEFAULT_DURATION_MS = 1000;

const BOUNCE_EASE = "cubic-bezier(0.215, 0.61, 0.355, 1)";
const ZOOM_EASE_IN = "cubic-bezier(0.55, 0.055, 0.675, 0.19)";
const ZOOM_EASE_OUT = "cubic-bezier(0.175, 0.885, 0.32, 1)";

const spec = (name: string, keyframes: Keyframe[], extra: Partial<AnimationSpec> = {}): AnimationSpec => ({
  name,
  keyframes,
  ...extra,
});

const t3d = (x: string, y: string, z = "0") => `translate3d(${x}, ${y}, ${z})`;

type Direction = "Down" | "Left" | "Right" | "Up";

/** Deslocamento de entrada para cada direção (`Down` vem de cima). */
const ENTER_OFFSET: Record<Direction, [string, string]> = {
  Down: ["0", "-100%"],
  Left: ["-100%", "0"],
  Right: ["100%", "0"],
  Up: ["0", "100%"],
};

/** Deslocamento de saída para cada direção (`Down` sai para baixo). */
const EXIT_OFFSET: Record<Direction, [string, string]> = {
  Down: ["0", "100%"],
  Left: ["-100%", "0"],
  Right: ["100%", "0"],
  Up: ["0", "-100%"],
};

const DIRECTIONS: Direction[] = ["Down", "Left", "Right", "Up"];

const fadeIn = (direction?: Direction): AnimationSpec => {
  if (!direction) return spec("fadeIn", [{ opacity: 0 }, { opacity: 1 }]);
  const [x, y] = ENTER_OFFSET[direction];
  return spec(`fadeIn${direction}`, [
    { opacity: 0, transform: t3d(x, y) },
    { opacity: 1, transform: t3d("0", "0") },
  ]);
};

const fadeOut = (direction?: Direction): AnimationSpec => {
  if (!direction) return spec("fadeOut", [{ opacity: 1 }, { opacity: 0 }]);
  const [x, y] = EXIT_OFFSET[direction];
  return spec(`fadeOut${direction}`, [
    { opacity: 1, transform: t3d("0", "0") },
    { opacity: 0, transform: t3d(x, y) },
  ]);
};

const slideIn = (direction: Direction): AnimationSpec => {
  const [x, y] = ENTER_OFFSET[direction];
  return spec(`slideIn${direction}`, [{ transform: t3d(x, y) }, { transform: t3d("0", "0") }]);
};

const slideOut = (direction: Direction): AnimationSpec => {
  const [x, y] = EXIT_OFFSET[direction];
  return spec(`slideOut${direction}`, [{ transform: t3d("0", "0") }, { transform: t3d(x, y) }]);
};

const shake = (axis: "X" | "Y"): AnimationSpec => {
  const move = (px: number) => `translate${axis}(${px}px)`;
  const frames: Keyframe[] = [];
  for (let step = 0; step <= 10; step += 1) {
    const px = step === 0 || step === 10 ? 0 : step % 2 === 1 ? -10 : 10;
    frames.push({ offset: step / 10, transform: move(px) });
  }
  return spec(`shake${axis}`, frames);
};

const rotate3d = (angle: number) => `rotate3d(0, 0, 1, ${angle}deg)`;

/** Ultrapassagens (px) do 60%, 75% e 90% do bounceIn direcional, na direção de entrada. */
const BOUNCE_PUSHES_PX = [25, -10, 5] as const;

const bounceInFrom = (direction: Direction): AnimationSpec => {
  const vertical = direction === "Down" || direction === "Up";
  const sign = direction === "Down" || direction === "Left" ? -1 : 1;
  const axis = vertical ? "Y" : "X";
  const shift = (px: number) => (vertical ? t3d("0", `${px * sign}px`) : t3d(`${px * sign}px`, "0"));
  const scale = (value: number) => `scale${axis}(${value})`;
  const startScale = direction === "Up" ? 5 : 3;
  const middle = vertical ? [0.9, 0.95, 0.985] : [1, 0.98, 0.995];
  const [first, second, third] = BOUNCE_PUSHES_PX;
  return spec(
    `bounceIn${direction}`,
    [
      { offset: 0, opacity: 0, transform: `${shift(3000)} ${scale(startScale)}` },
      { offset: 0.6, opacity: 1, transform: `${shift(-first)} ${scale(middle[0])}` },
      { offset: 0.75, transform: `${shift(-second)} ${scale(middle[1])}` },
      { offset: 0.9, transform: `${shift(-third)} ${scale(middle[2])}` },
      { offset: 1, opacity: 1, transform: t3d("0", "0") },
    ],
    { easing: BOUNCE_EASE },
  );
};

const scaleFrame = (value: number) => `scale3d(${value}, ${value}, ${value})`;

const zoomInFrom = (direction: Direction): AnimationSpec => {
  const [startX, startY, endX, endY]: [string, string, string, string] =
    direction === "Down"
      ? ["0", "-1000px", "0", "60px"]
      : direction === "Left"
        ? ["-1000px", "0", "10px", "0"]
        : direction === "Right"
          ? ["1000px", "0", "-10px", "0"]
          : ["0", "1000px", "0", "-60px"];
  return spec(`zoomIn${direction}`, [
    { offset: 0, opacity: 0, transform: `${scaleFrame(0.1)} ${t3d(startX, startY)}`, easing: ZOOM_EASE_IN },
    { offset: 0.6, opacity: 1, transform: `${scaleFrame(0.475)} ${t3d(endX, endY)}`, easing: ZOOM_EASE_OUT },
    { offset: 1, opacity: 1, transform: `${scaleFrame(1)} ${t3d("0", "0")}` },
  ]);
};

const zoomOutTo = (direction: Direction): AnimationSpec => {
  const [midX, midY, endX, endY, origin]: [string, string, string, string, string] =
    direction === "Down"
      ? ["0", "-60px", "0", "2000px", "center bottom"]
      : direction === "Left"
        ? ["42px", "0", "-2000px", "0", "left center"]
        : direction === "Right"
          ? ["-42px", "0", "2000px", "0", "right center"]
          : ["0", "60px", "0", "-2000px", "center bottom"];
  return spec(`zoomOut${direction}`, [
    { offset: 0, opacity: 1, transformOrigin: origin },
    {
      offset: direction === "Left" || direction === "Right" ? 0.42 : 0.4,
      opacity: 1,
      transform: `${scaleFrame(0.475)} ${t3d(midX, midY)}`,
      transformOrigin: origin,
      easing: ZOOM_EASE_IN,
    },
    { offset: 1, opacity: 0, transform: `${scaleFrame(0.1)} ${t3d(endX, endY)}`, transformOrigin: origin, easing: ZOOM_EASE_OUT },
  ]);
};

const flipPerspective = "perspective(400px)";

const flipIn = (axis: "X" | "Y"): AnimationSpec => {
  const rotate = (angle: number) => `${flipPerspective} rotate3d(${axis === "X" ? "1, 0, 0" : "0, 1, 0"}, ${angle}deg)`;
  return spec(`flipIn${axis}`, [
    { offset: 0, opacity: 0, transform: rotate(90), easing: "ease-in" },
    { offset: 0.4, transform: rotate(-20), easing: "ease-in" },
    { offset: 0.6, opacity: 1, transform: rotate(10) },
    { offset: 0.8, transform: rotate(-5) },
    { offset: 1, opacity: 1, transform: flipPerspective },
  ]);
};

const flipOut = (axis: "X" | "Y"): AnimationSpec => {
  const rotate = (angle: number) => `${flipPerspective} rotate3d(${axis === "X" ? "1, 0, 0" : "0, 1, 0"}, ${angle}deg)`;
  return spec(`flipOut${axis}`, [
    { offset: 0, transform: flipPerspective },
    { offset: 0.3, opacity: 1, transform: rotate(-20) },
    { offset: 1, opacity: 0, transform: rotate(90) },
  ]);
};

const rotateInFrom = (name: string, angle: number, origin: string): AnimationSpec =>
  spec(name, [
    { opacity: 0, transform: rotate3d(angle), transformOrigin: origin },
    { opacity: 1, transform: "none", transformOrigin: origin },
  ]);

const lightSpeed = (side: "Left" | "Right", mode: "In" | "Out"): AnimationSpec => {
  const sign = side === "Left" ? -1 : 1;
  const offscreen = `translate3d(${sign * 100}%, 0, 0)`;
  if (mode === "In") {
    return spec(
      `lightSpeedIn${side}`,
      [
        { offset: 0, opacity: 0, transform: `${offscreen} skewX(${-sign * 30}deg)` },
        { offset: 0.6, opacity: 1, transform: `skewX(${sign * 20}deg)` },
        { offset: 0.8, transform: `skewX(${-sign * 5}deg)` },
        { offset: 1, opacity: 1, transform: "none" },
      ],
      { easing: "ease-out" },
    );
  }
  return spec(
    `lightSpeedOut${side}`,
    [
      { opacity: 1, transform: "none" },
      { opacity: 0, transform: `${offscreen} skewX(${sign * 30}deg)` },
    ],
    { easing: "ease-in" },
  );
};

const ATTENTION: AnimationSpec[] = [
  spec(
    "bounce",
    [
      { offset: 0, transform: t3d("0", "0"), easing: BOUNCE_EASE },
      { offset: 0.2, transform: t3d("0", "0"), easing: BOUNCE_EASE },
      { offset: 0.4, transform: `${t3d("0", "-30px")} scaleY(1.1)`, easing: ZOOM_EASE_IN },
      { offset: 0.43, transform: `${t3d("0", "-30px")} scaleY(1.1)`, easing: ZOOM_EASE_IN },
      { offset: 0.53, transform: t3d("0", "0"), easing: BOUNCE_EASE },
      { offset: 0.7, transform: `${t3d("0", "-15px")} scaleY(1.05)`, easing: ZOOM_EASE_IN },
      { offset: 0.8, transform: `${t3d("0", "0")} scaleY(0.95)`, easing: BOUNCE_EASE },
      { offset: 0.9, transform: `${t3d("0", "-4px")} scaleY(1.02)` },
      { offset: 1, transform: t3d("0", "0") },
    ].map((frame) => ({ ...frame, transformOrigin: "center bottom" })),
  ),
  spec("flash", [1, 0, 1, 0, 1].map((opacity, index) => ({ offset: index / 4, opacity }))),
  spec("pulse", [{ transform: scaleFrame(1) }, { transform: scaleFrame(1.05) }, { transform: scaleFrame(1) }]),
  spec("rubberBand", [
    { offset: 0, transform: scaleFrame(1) },
    { offset: 0.3, transform: "scale3d(1.25, 0.75, 1)" },
    { offset: 0.4, transform: "scale3d(0.75, 1.25, 1)" },
    { offset: 0.5, transform: "scale3d(1.15, 0.85, 1)" },
    { offset: 0.65, transform: "scale3d(0.95, 1.05, 1)" },
    { offset: 0.75, transform: "scale3d(1.05, 0.95, 1)" },
    { offset: 1, transform: scaleFrame(1) },
  ]),
  shake("X"),
  shake("Y"),
  spec(
    "headShake",
    [
      { offset: 0, transform: "translateX(0)" },
      { offset: 0.065, transform: "translateX(-6px) rotateY(-9deg)" },
      { offset: 0.185, transform: "translateX(5px) rotateY(7deg)" },
      { offset: 0.315, transform: "translateX(-3px) rotateY(-5deg)" },
      { offset: 0.435, transform: "translateX(2px) rotateY(3deg)" },
      { offset: 0.5, transform: "translateX(0)" },
      { offset: 1, transform: "translateX(0)" },
    ],
    { easing: "ease-in-out" },
  ),
  spec(
    "swing",
    [0, 15, -10, 5, -5, 0].map((angle, index) => ({
      offset: index / 5,
      transform: rotate3d(angle),
      transformOrigin: "top center",
    })),
  ),
  spec("tada", [
    { offset: 0, transform: scaleFrame(1) },
    { offset: 0.1, transform: `${scaleFrame(0.9)} ${rotate3d(-3)}` },
    { offset: 0.2, transform: `${scaleFrame(0.9)} ${rotate3d(-3)}` },
    { offset: 0.3, transform: `${scaleFrame(1.1)} ${rotate3d(3)}` },
    { offset: 0.4, transform: `${scaleFrame(1.1)} ${rotate3d(-3)}` },
    { offset: 0.5, transform: `${scaleFrame(1.1)} ${rotate3d(3)}` },
    { offset: 0.6, transform: `${scaleFrame(1.1)} ${rotate3d(-3)}` },
    { offset: 0.7, transform: `${scaleFrame(1.1)} ${rotate3d(3)}` },
    { offset: 0.8, transform: `${scaleFrame(1.1)} ${rotate3d(-3)}` },
    { offset: 0.9, transform: `${scaleFrame(1.1)} ${rotate3d(3)}` },
    { offset: 1, transform: scaleFrame(1) },
  ]),
  spec("wobble", [
    { offset: 0, transform: t3d("0", "0") },
    { offset: 0.15, transform: `${t3d("-25%", "0")} ${rotate3d(-5)}` },
    { offset: 0.3, transform: `${t3d("20%", "0")} ${rotate3d(3)}` },
    { offset: 0.45, transform: `${t3d("-15%", "0")} ${rotate3d(-3)}` },
    { offset: 0.6, transform: `${t3d("10%", "0")} ${rotate3d(2)}` },
    { offset: 0.75, transform: `${t3d("-5%", "0")} ${rotate3d(-1)}` },
    { offset: 1, transform: t3d("0", "0") },
  ]),
  spec(
    "jello",
    [0, 0, -12.5, 6.25, -3.125, 1.5625, -0.78125, 0.390625, -0.1953125, 0].map((skew, index, all) => ({
      offset: index === 0 ? 0 : index === all.length - 1 ? 1 : index / 9,
      transform: skew === 0 ? "none" : `skewX(${skew}deg) skewY(${skew}deg)`,
    })),
  ),
  spec("heartBeat", [
    { offset: 0, transform: scaleFrame(1) },
    { offset: 0.14, transform: scaleFrame(1.3) },
    { offset: 0.28, transform: scaleFrame(1) },
    { offset: 0.42, transform: scaleFrame(1.3) },
    { offset: 0.7, transform: scaleFrame(1) },
    { offset: 1, transform: scaleFrame(1) },
  ], { durationMs: 1300, easing: "ease-in-out" }),
];

const BOUNCING: AnimationSpec[] = [
  spec(
    "bounceIn",
    [
      { offset: 0, opacity: 0, transform: scaleFrame(0.3) },
      { offset: 0.2, transform: scaleFrame(1.1) },
      { offset: 0.4, transform: scaleFrame(0.9) },
      { offset: 0.6, opacity: 1, transform: scaleFrame(1.03) },
      { offset: 0.8, transform: scaleFrame(0.97) },
      { offset: 1, opacity: 1, transform: scaleFrame(1) },
    ],
    { easing: BOUNCE_EASE },
  ),
  ...DIRECTIONS.map(bounceInFrom),
];

const SPECIAL: AnimationSpec[] = [
  spec(
    "hinge",
    [
      { offset: 0, transform: "none", transformOrigin: "top left", easing: "ease-in-out" },
      { offset: 0.2, transform: rotate3d(80), transformOrigin: "top left", easing: "ease-in-out" },
      { offset: 0.4, transform: rotate3d(60), transformOrigin: "top left", opacity: 1, easing: "ease-in-out" },
      { offset: 0.6, transform: rotate3d(80), transformOrigin: "top left", easing: "ease-in-out" },
      { offset: 0.8, transform: rotate3d(60), transformOrigin: "top left", opacity: 1, easing: "ease-in-out" },
      { offset: 1, transform: t3d("0", "700px"), transformOrigin: "top left", opacity: 0 },
    ],
    { durationMs: 2000 },
  ),
  spec("jackInTheBox", [
    { offset: 0, opacity: 0, transform: `scale(0.1) rotate(30deg)`, transformOrigin: "center bottom" },
    { offset: 0.5, transform: "rotate(-10deg)" },
    { offset: 0.7, transform: "rotate(3deg)" },
    { offset: 1, opacity: 1, transform: "scale(1)" },
  ]),
  spec("rollIn", [
    { opacity: 0, transform: `${t3d("-100%", "0")} ${rotate3d(-120)}` },
    { opacity: 1, transform: "none" },
  ]),
  spec("rollOut", [
    { opacity: 1, transform: "none" },
    { opacity: 0, transform: `${t3d("100%", "0")} ${rotate3d(120)}` },
  ]),
];

export const ANIMATION_GROUPS: AnimationGroup[] = [
  { id: "attention", title: "Attention Seekers", animations: ATTENTION },
  { id: "bouncing-in", title: "Bouncing Entrances", animations: BOUNCING },
  {
    id: "fading-in",
    title: "Fading Entrances",
    animations: [fadeIn(), ...DIRECTIONS.map(fadeIn)],
  },
  {
    id: "fading-out",
    title: "Fading Exits",
    animations: [fadeOut(), ...DIRECTIONS.map(fadeOut)],
  },
  {
    id: "flippers",
    title: "Flippers",
    animations: [
      spec("flip", [
        { offset: 0, transform: `${flipPerspective} scale3d(1, 1, 1) ${t3d("0", "0")} rotate3d(0, 1, 0, -360deg)`, easing: "ease-out" },
        { offset: 0.4, transform: `${flipPerspective} scale3d(1, 1, 1) ${t3d("0", "0", "150px")} rotate3d(0, 1, 0, -190deg)`, easing: "ease-out" },
        { offset: 0.5, transform: `${flipPerspective} scale3d(1, 1, 1) ${t3d("0", "0", "150px")} rotate3d(0, 1, 0, -170deg)`, easing: "ease-in" },
        { offset: 0.8, transform: `${flipPerspective} scale3d(0.95, 0.95, 0.95) ${t3d("0", "0")} rotate3d(0, 1, 0, 0deg)`, easing: "ease-in" },
        { offset: 1, transform: `${flipPerspective} scale3d(1, 1, 1) ${t3d("0", "0")} rotate3d(0, 1, 0, 0deg)`, easing: "ease-in" },
      ]),
      flipIn("X"),
      flipIn("Y"),
      flipOut("X"),
      flipOut("Y"),
    ],
  },
  {
    id: "light-speed",
    title: "Light Speed",
    animations: [
      lightSpeed("Left", "In"),
      lightSpeed("Right", "In"),
      lightSpeed("Left", "Out"),
      lightSpeed("Right", "Out"),
    ],
  },
  {
    id: "rotate",
    title: "Rotate",
    animations: [
      rotateInFrom("rotateIn", -200, "center"),
      rotateInFrom("rotateInDownLeft", -45, "left bottom"),
      rotateInFrom("rotateInDownRight", 45, "right bottom"),
      rotateInFrom("rotateInUpLeft", 45, "left bottom"),
      rotateInFrom("rotateInUpRight", -90, "right bottom"),
    ],
  },
  {
    id: "zoom",
    title: "Zoom",
    animations: [
      spec("zoomIn", [
        { opacity: 0, transform: scaleFrame(0.3) },
        { offset: 0.5, opacity: 1 },
        { opacity: 1, transform: scaleFrame(1) },
      ]),
      ...DIRECTIONS.map(zoomInFrom),
      spec("zoomOut", [
        { opacity: 1 },
        { offset: 0.5, opacity: 0, transform: scaleFrame(0.3) },
        { opacity: 0 },
      ]),
      ...DIRECTIONS.map(zoomOutTo),
    ],
  },
  {
    id: "sliding",
    title: "Sliding",
    animations: [...DIRECTIONS.map(slideIn), ...DIRECTIONS.map(slideOut)],
  },
  { id: "special", title: "Special", animations: SPECIAL },
];
