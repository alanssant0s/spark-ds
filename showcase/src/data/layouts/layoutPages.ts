/** Trecho de uma dica: texto corrido ou `<code>`. */
export type HintSegment = { kind: "text" | "code"; value: string };

export type HintTone = "info" | "warning";

/** Largura do conteúdo: `container-fluid` (total) ou `container` (centralizado, com max-width). */
export type ContentWidth = "fluid" | "container";

export type LayoutPageConfig = {
  slug: string;
  /** Alerta de dica exibido acima do cartão; ausente em `layouts-horizontal` e `layouts-preloader`. */
  hint?: { tone: HintTone; segments: HintSegment[] };
  width: ContentWidth;
  /** `layouts-scrollable`: bloco vazio com 100vh no lugar do cartão. */
  scrollFiller?: boolean;
  /** `layouts-preloader`: overlay com spinner antes do corpo. */
  preloader?: boolean;
};

const text = (value: string): HintSegment => ({ kind: "text", value });
const code = (value: string): HintSegment => ({ kind: "code", value });
const HTML_TAG = code("<html>");

/** Frase padrão "add X to the <html> tag". */
function htmlAttributeHint(
  tone: HintTone,
  lead: string,
  attribute: string,
  tail = ".",
): LayoutPageConfig["hint"] {
  return {
    tone,
    segments: [text(`${lead} add `), code(attribute), text(" to the "), HTML_TAG, text(` tag${tail}`)],
  };
}

export const LAYOUT_PAGES: LayoutPageConfig[] = [
  { slug: "layouts-horizontal", width: "fluid" },
  {
    slug: "layouts-boxed",
    width: "container",
    hint: {
      tone: "info",
      segments: [
        text("To enable the boxed layout, add "),
        code('data-layout-width="boxed"'),
        text(" to the "),
        HTML_TAG,
        text(" tag. For optimal spacing and usability, we also recommend adding "),
        code('data-sidenav-size="on-hover"'),
        text(" to make the sidebar compact while keeping more room for content."),
      ],
    },
  },
  {
    slug: "layouts-scrollable",
    width: "fluid",
    scrollFiller: true,
    hint: {
      tone: "info",
      segments: [
        text("To enable full scrolling and view all content, please add "),
        code('data-layout-position="scrollable"'),
        text(" to the "),
        HTML_TAG,
        text(" tag."),
      ],
    },
  },
  {
    slug: "layouts-compact",
    width: "container",
    hint: {
      tone: "info",
      segments: [
        text("To use the compact layout, follow this structure: wrap your page title in "),
        code('<div class="container-fluid">'),
        text(" and place your main content inside "),
        code('<div class="container-xl">'),
        text(". This ensures proper spacing and alignment."),
      ],
    },
  },
  { slug: "layouts-preloader", width: "fluid", preloader: true },
  {
    slug: "layouts-sidebar-light",
    width: "fluid",
    hint: htmlAttributeHint("info", "To switch to a light sidebar,", 'data-menu-color="light"', " in your layout."),
  },
  {
    slug: "layouts-sidebar-gradient",
    width: "fluid",
    hint: htmlAttributeHint(
      "warning",
      "To enable a gradient sidebar style,",
      'data-menu-color="gradient"',
      " in your layout.",
    ),
  },
  {
    slug: "layouts-sidebar-gray",
    width: "fluid",
    hint: htmlAttributeHint("info", "To switch to a gray sidebar,", 'data-menu-color="gray"', " in your layout."),
  },
  {
    slug: "layouts-sidebar-image",
    width: "fluid",
    hint: htmlAttributeHint(
      "warning",
      "To enable an image with a gradient sidebar style,",
      'data-menu-color="image"',
      " in your layout.",
    ),
  },
  {
    slug: "layouts-sidebar-compact",
    width: "fluid",
    hint: htmlAttributeHint(
      "info",
      "To enable the medium-sized (compact) sidebar,",
      'data-sidenav-size="compact"',
    ),
  },
  {
    slug: "layouts-sidebar-on-hover",
    width: "fluid",
    hint: htmlAttributeHint(
      "warning",
      "To enable the icon view menu with full menu on hover,",
      'data-sidenav-size="on-hover"',
      ".",
    ),
  },
  {
    slug: "layouts-sidebar-offcanvas",
    width: "fluid",
    hint: htmlAttributeHint("info", "To enable the offcanvas menu,", 'data-sidenav-size="offcanvas"'),
  },
  {
    slug: "layouts-sidebar-no-icons",
    width: "fluid",
    hint: {
      tone: "info",
      segments: [
        text("If you want to remove icons and display sidebar items in line style, add the class "),
        code('"sidebar-no-icons sidebar-with-line"'),
        text(" to the "),
        HTML_TAG,
        text(" tag."),
      ],
    },
  },
  {
    slug: "layouts-sidebar-with-lines",
    width: "fluid",
    hint: {
      tone: "info",
      segments: [
        text("If you want to display a line with each menu item, add the class "),
        code('"sidebar-with-line"'),
        text(" to the "),
        HTML_TAG,
        text(" tag."),
      ],
    },
  },
  {
    slug: "layouts-topbar-dark",
    width: "fluid",
    hint: htmlAttributeHint("warning", "To enable the dark topbar,", 'data-topbar-color="dark"', " in your layout."),
  },
  {
    slug: "layouts-topbar-gray",
    width: "fluid",
    hint: htmlAttributeHint("warning", "To enable the gray topbar,", 'data-topbar-color="gray"', " in your layout."),
  },
  {
    slug: "layouts-topbar-gradient",
    width: "fluid",
    hint: htmlAttributeHint(
      "warning",
      "To enable the gradient topbar,",
      'data-topbar-color="gradient"',
      " in your layout.",
    ),
  },
];
