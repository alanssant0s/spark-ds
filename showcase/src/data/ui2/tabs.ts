import type { Tone } from "@/screens/ui2/parts/tones";

/** Conteúdo de um painel: parágrafo único ou intro + lista + fecho. */
export type TabContent = { intro: string; bullets?: readonly string[]; outro?: string };

/**
 * Como o item aparece:
 * `label` só texto · `icon` só ícone · `icon-label-md` ícone sempre e texto a partir de `md` ·
 * `icon-mobile` ícone só abaixo de `md` e texto a partir de `md`.
 */
export type TabDisplay = "label" | "icon" | "icon-label-md" | "icon-mobile";

export type TabItemData = {
  id: string;
  label: string;
  icon?: string;
  disabled?: boolean;
  content: TabContent;
};

export type TabVariant = "lifted" | "pill" | "underline";
export type TabPlacement = "top" | "left" | "right";

export type TabGroupConfig = {
  title: string;
  description?: string;
  items: readonly TabItemData[];
  defaultId: string;
  variant: TabVariant;
  tone?: Tone;
  placement?: TabPlacement;
  display?: TabDisplay;
  justified?: boolean;
};

const text = (intro: string): TabContent => ({ intro });

const DEFAULT_TABS: readonly TabItemData[] = [
  {
    id: "overview",
    label: "Overview",
    content: text(
      "This dashboard provides a quick overview of your recent activity, performance metrics, and system status. You can easily monitor key indicators, recent logins, pending tasks, and overall user engagement.",
    ),
  },
  {
    id: "activity",
    label: "Activity",
    content: text(
      "View your latest interactions and actions taken across the platform. This includes recent file uploads, comments, status updates, and notification history to keep you up to date with ongoing changes.",
    ),
  },
  {
    id: "settings",
    label: "Settings",
    content: text(
      "Customize your account preferences including theme options, notification settings, and privacy controls. Adjust layout configurations to suit your workflow and manage integration with third-party services.",
    ),
  },
  { id: "disabled", label: "Disabled", disabled: true, content: text("") },
];

const JUSTIFIED_TABS: readonly TabItemData[] = [
  {
    id: "overview",
    label: "Overview",
    content: text(
      "Get a high-level summary of recent activity, key performance indicators, and important announcements. Stay informed and make quick decisions based on real-time insights.",
    ),
  },
  {
    id: "profile",
    label: "Profile",
    content: text(
      "Customize your profile, update personal information, and manage security settings like passwords and 2FA. Keep your account secure and up to date with your latest details.",
    ),
  },
  {
    id: "settings",
    label: "Settings",
    content: text(
      "Configure system preferences, theme options, and notification settings. Easily adapt the platform to fit your workflow and preferences.",
    ),
  },
  {
    id: "projects",
    label: "Projects",
    content: text(
      "View and manage all ongoing projects, tasks, and milestones. Collaborate with your team and track progress in real-time.",
    ),
  },
  {
    id: "support",
    label: "Support",
    content: text(
      "Need help? Reach out to our support team or browse the help center for common questions, guides, and documentation.",
    ),
  },
];

const SIDE_TABS: readonly TabItemData[] = [
  {
    id: "overview",
    label: "Overview",
    content: {
      intro:
        "Welcome to your dashboard. Get an at-a-glance view of your recent activity, top stats, and personalized suggestions to enhance productivity and stay on track.",
      bullets: ["View total project status", "Quick links to recent files", "Weekly performance charts"],
      outro: "Your dashboard is tailored to your activity and roles. Stay informed and always one step ahead.",
    },
  },
  {
    id: "activity",
    label: "Activity",
    content: {
      intro: "Manage your personal details, change your profile photo, and update your contact information.",
      bullets: ["Name, Email, Phone", "Change Password", "Activity logs and preferences"],
      outro: "Keeping your profile up to date ensures a better and more secure experience.",
    },
  },
  {
    id: "settings",
    label: "Settings",
    content: {
      intro: "Customize your preferences, notification options, and privacy settings.",
      bullets: [
        "Theme selection: Light / Dark mode",
        "Email & push notification toggles",
        "Linked accounts and integrations",
      ],
      outro: "Settings help personalize your interface and improve your workflow efficiency.",
    },
  },
  {
    id: "projects",
    label: "Projects",
    content: {
      intro: "Track all your active, completed, and upcoming projects in one place.",
      bullets: ["Kanban board and Gantt charts", "Task assignments and deadlines", "Progress indicators and timelines"],
      outro: "Use collaboration tools, upload documents, and manage deliverables directly from here.",
    },
  },
  {
    id: "support",
    label: "Support",
    content: {
      intro: "Need assistance? Access our help center or contact our support team directly.",
      bullets: ["Browse FAQs and tutorials", "Submit a support ticket", "Live chat with support agents"],
      outro: "We’re here 24/7 to assist you with anything you need—technical or account-related.",
    },
  },
];

const BORDERED_TABS: readonly TabItemData[] = [
  {
    id: "home",
    label: "Home",
    content: text(
      "Welcome to our online platform! Here, we strive to offer the best products and services tailored to your lifestyle. Whether you're redecorating your home or looking for expert advice on the latest trends, we've got you covered.",
    ),
  },
  {
    id: "profile",
    label: "Profile",
    content: text(
      "Hi! I am an avid explorer, constantly seeking new adventures and insights. My passions include technology, literature, travel, fitness, and self-development. I enjoy learning new skills and sharing knowledge with others to foster personal growth.",
    ),
  },
  {
    id: "settings",
    label: "Settings",
    content: text(
      "Nestled in the heart of the city, a charming cafe offers a peaceful retreat from the urban hustle. Its inviting ambiance, with its cozy decor and warm lighting, provides the perfect setting for relaxation or a productive meeting.",
    ),
  },
  {
    id: "about",
    label: "About",
    content: text(
      "Our company is dedicated to offering high-quality services and products designed to enrich your life. With a focus on sustainability and innovation, we aim to create lasting value for our customers. Join us on our journey to make everyday living better!",
    ),
  },
];

const COLORED_BORDER_TABS: readonly TabItemData[] = [
  {
    id: "home",
    label: "Home",
    icon: "tabler:smart-home",
    content: text(
      "Welcome to our online platform! Our goal is to offer a wide variety of products and services that meet the needs of modern living. From cutting-edge technology to home decor solutions, we ensure that every product enhances your lifestyle and makes your life easier.",
    ),
  },
  {
    id: "profile",
    label: "Profile",
    icon: "tabler:user-circle",
    content: text(
      "Hi there! I'm an avid explorer with a passion for technology, fitness, and continuous learning. I enjoy meeting like-minded individuals and believe in expanding my knowledge on diverse subjects, from the latest gadgets to personal development.",
    ),
  },
  {
    id: "settings",
    label: "Settings",
    icon: "tabler:settings",
    content: text(
      "In the center of the city stands a quiet, charming bookstore that offers a peaceful retreat. Surrounded by vibrant streets, it provides a calm, inviting atmosphere for readers to lose themselves in books while enjoying a cup of coffee in the cozy corner.",
    ),
  },
  {
    id: "about",
    label: "About",
    icon: "tabler:alert-octagon",
    content: text(
      "We are a forward-thinking company focused on creating innovative solutions that empower our customers. Our team is driven by creativity and a passion for delivering exceptional experiences through high-quality products and services hat cater to a variety of needs.",
    ),
  },
];

const ICON_TABS: readonly TabItemData[] = [
  {
    id: "home",
    label: "Home",
    icon: "tabler:smart-home",
    content: text(
      "Discover our platform designed to make your daily life easier. From modern interiors to smart home gadgets, our curated selection is tailored for comfort, functionality, and style.",
    ),
  },
  {
    id: "profile",
    label: "Profile",
    icon: "tabler:user-circle",
    content: text(
      "Hello! I’m a creative thinker who thrives on innovation and meaningful connections. I enjoy exploring tech trends, reading insightful books, and traveling to experience new cultures and cuisines.",
    ),
  },
  {
    id: "settings",
    label: "Settings",
    icon: "tabler:settings",
    content: text(
      "A peaceful workspace can make all the difference. That’s why we offer customizable setups, soundproofing tips, and productivity tools to help you stay focused and inspired every day.",
    ),
  },
  {
    id: "about",
    label: "About",
    icon: "tabler:alert-octagon",
    content: text(
      "We’re a team of innovators passionate about creating seamless experiences. Our mission is to deliver solutions that merge design, functionality, and purpose in every project we undertake.",
    ),
  },
];

export const CARD_TABS: readonly TabItemData[] = [
  {
    id: "summary",
    label: "Summary",
    icon: "tabler:smart-home",
    content: text(
      "Welcome to your financial dashboard. Here, you can monitor real-time updates on your income, expenses, savings, and investments. Our tools are designed to help you make informed decisions and achieve your financial goals faster.",
    ),
  },
  {
    id: "accounts",
    label: "Accounts",
    icon: "tabler:user-circle",
    content: text(
      "View and manage all your bank accounts, credit cards, and loan details in one place. Link your financial institutions securely and keep track of balances, transactions, and payment schedules with ease.",
    ),
  },
  {
    id: "settings",
    label: "Settings",
    icon: "tabler:settings",
    content: text(
      "Customize your preferences including budgeting alerts, currency format, report frequency, and security settings. Enable multi-factor authentication and choose how you'd like to receive account activity notifications.",
    ),
  },
];

export const CARD_TABS_DEFAULT_ID = "accounts";

/** Cartões de abas (ordem do Spark: duas colunas, linha a linha). */
export const TAB_GROUPS: readonly TabGroupConfig[] = [
  {
    title: "Default Tabs",
    description: "Simple widget of tabbable panes of local content.",
    items: DEFAULT_TABS,
    defaultId: "activity",
    variant: "lifted",
  },
  {
    title: "Tabs Justified",
    description:
      "Justified navigation items stretch to fill the full available width, ensuring all tabs are evenly spaced across the container.",
    items: JUSTIFIED_TABS,
    defaultId: "profile",
    variant: "lifted",
    justified: true,
  },
  {
    title: "Tabs Vertical Left",
    description:
      "Navigation items can be stacked vertically by changing the flex direction to column, making them display one below another.",
    items: SIDE_TABS,
    defaultId: "overview",
    variant: "pill",
    placement: "left",
  },
  {
    title: "Tabs with Colored Navs",
    description:
      "Pill-style navigation applies rounded, color-based styles to navigation items, making the active state more visually distinct.",
    items: SIDE_TABS,
    defaultId: "overview",
    variant: "pill",
    tone: "secondary",
    placement: "right",
  },
  {
    title: "Tabs Bordered",
    description:
      "Navigation items can also use a simple bottom border style to highlight the active state while keeping the design minimal.",
    items: BORDERED_TABS,
    defaultId: "profile",
    variant: "underline",
  },
  {
    title: "Bordered Tabs with Colored Border",
    description:
      "Navigation bars can use colored border styles to visually highlight active or selected items while maintaining a minimal layout.",
    items: COLORED_BORDER_TABS,
    defaultId: "profile",
    variant: "underline",
    tone: "danger",
    display: "icon-label-md",
    justified: true,
  },
  {
    title: "Icons Tabs",
    description:
      "Navigation items can also use a simple bottom border style to indicate the active state while keeping the layout clean and minimal.",
    items: ICON_TABS,
    defaultId: "profile",
    variant: "underline",
    tone: "success",
    display: "icon",
  },
];
