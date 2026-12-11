export const OFFCANVAS_TEXT =
  "Some text as placeholder. In real life you can have the elements you have chosen. Like, text, images, lists, etc.";

export const OFFCANVAS_LIST_HEADING = "List";

export const OFFCANVAS_LISTS: readonly (readonly string[])[] = [
  [
    "Nemo enim ipsam voluptatem quia aspernatur",
    "Neque porro quisquam est, qui dolorem",
    "Quis autem vel eum iure qui in ea",
  ],
  [
    "At vero eos et accusamus et iusto odio dignissimos",
    "Et harum quidem rerum facilis",
    "Temporibus autem quibusdam et aut officiis",
  ],
];

export type OffcanvasSide = "left" | "right" | "top" | "bottom";

export type OffcanvasExample = {
  id: string;
  button: string;
  title: string;
  side: OffcanvasSide;
  /** Fundo escurecido (default no Paces). */
  backdrop?: boolean;
  /** Permite rolar o `<body>` com o painel aberto. */
  bodyScroll?: boolean;
  dark?: boolean;
  /** Topo/base mostram só uma lista (altura máxima menor). */
  singleList?: boolean;
};

export const BACKDROP_EXAMPLES: readonly OffcanvasExample[] = [
  { id: "scrolling", button: "Enable body scrolling", title: "Colored with scrolling", side: "left", backdrop: false, bodyScroll: true },
  { id: "backdrop", button: "Enable backdrop (default)", title: "Offcanvas with backdrop", side: "left" },
  { id: "both", button: "Enable both scrolling & backdrop", title: "Backdroped with scrolling", side: "left", bodyScroll: true },
];

export const PLACEMENT_EXAMPLES: readonly OffcanvasExample[] = [
  { id: "top", button: "Toggle Top offcanvas", title: "Offcanvas Top", side: "top", singleList: true },
  { id: "right", button: "Toggle right offcanvas", title: "Offcanvas right", side: "right", singleList: true },
  { id: "bottom", button: "Toggle bottom offcanvas", title: "Offcanvas bottom", side: "bottom", singleList: true },
  { id: "left", button: "Toggle left offcanvas", title: "Offcanvas left", side: "left", singleList: true },
];

export const DARK_EXAMPLE: OffcanvasExample = {
  id: "dark",
  button: "Dark offcanvas",
  title: "Dark Offcanvas",
  side: "left",
  dark: true,
  singleList: true,
};
