export type TourStep = {
  id: string;
  /** Valor do atributo `data-tour-id` do elemento destacado; sem ele o passo é centralizado. */
  targetId?: string;
  title: string;
  /** Parágrafos do corpo; `muted` esmaece o texto. */
  body: { text: string; muted?: boolean }[];
};

export const TOUR_STEPS: TourStep[] = [
  {
    id: "welcome",
    title: "👋 Welcome to the Dashboard Tour",
    body: [
      { text: "Take a quick tour to explore the key features of our admin dashboard." },
      { text: 'Use your keyboard or click "Next" to continue.' },
    ],
  },
  {
    id: "discover",
    targetId: "tour-discover",
    title: "Getting Started",
    body: [{ text: "Click here to get started and explore our framework-rich admin panel. 🚀" }],
  },
  {
    id: "buy",
    targetId: "tour-buy",
    title: "Buy Now",
    body: [{ text: "Ready to supercharge your project? Click here to purchase the template!" }],
  },
  {
    id: "features",
    targetId: "tour-features",
    title: "Core Features",
    body: [{ text: "Learn more about the versatile services and modules we provide to enhance development." }],
  },
  {
    id: "done",
    title: "You're All Set!",
    body: [
      { text: "You’re ready to make the most of your admin panel 🎉" },
      { text: "Click anywhere outside the tour to exit.", muted: true },
    ],
  },
];

export type FeatureCard = { id: string; icon: string; title: string; description: string };

export const TOUR_FEATURE_CARDS: FeatureCard[] = [
  {
    id: "frameworks",
    icon: "tabler:device-desktop",
    title: "Multiple Frameworks",
    description: "Support for Bootstrap, Tailwind, React, Vue, Angular, Laravel, and more — use what suits your stack.",
  },
  {
    id: "demos",
    icon: "tabler:layout",
    title: "Multiple Demos",
    description: "Choose from a variety of pre-built demos to match your use case — from CRM to SaaS dashboards.",
  },
  {
    id: "customizable",
    icon: "tabler:brush",
    title: "Customizable UI",
    description: "Easily tailor colors, layouts, and components to match your branding and requirements.",
  },
  {
    id: "performance",
    icon: "tabler:rocket",
    title: "High Performance",
    description:
      "Optimized for speed and efficiency, our admin panel ensures a seamless experience for developers and users alike.",
  },
];
