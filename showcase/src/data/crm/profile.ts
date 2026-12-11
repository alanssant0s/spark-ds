import type { PhotoKey, Tone } from "./types";

export type ProfileFact = {
  icon: string;
  /** Texto antes do valor em destaque (ex.: "Studied at"). */
  prefix?: string;
  value: string;
  /** `plain` = só texto; `strong` = valor em negrito; `link` = valor em azul. */
  emphasis: "plain" | "strong" | "link";
};

export const PROFILE_STATUS = "Crafting innovation through clean design";

export const PROFILE_FACTS: ProfileFact[] = [
  { icon: "tabler:briefcase", value: "UI/UX Designer & Full-Stack Developer", emphasis: "plain" },
  { icon: "tabler:school", prefix: "Studied at", value: "Stanford University", emphasis: "strong" },
  { icon: "tabler:map-pin", prefix: "Lives in", value: "San Francisco, CA", emphasis: "strong" },
  { icon: "tabler:users", prefix: "Followed by", value: "25.3k People", emphasis: "strong" },
  { icon: "tabler:mail", prefix: "Email", value: "hello@example.com", emphasis: "link" },
  { icon: "tabler:link", prefix: "Website", value: "www.example.dev", emphasis: "link" },
  { icon: "tabler:world", prefix: "Languages", value: "English, Hindi, Japanese", emphasis: "strong" },
];

export type SocialLink = { id: string; label: string; icon: string; tone: Tone };

/** Botões redondos do cartão de perfil. */
export const PROFILE_SOCIALS: SocialLink[] = [
  { id: "facebook", label: "Facebook", icon: "tabler:brand-facebook", tone: "primary" },
  { id: "x", label: "X", icon: "tabler:brand-x", tone: "info" },
  { id: "instagram", label: "Instagram", icon: "tabler:brand-instagram", tone: "danger" },
  { id: "dribbble", label: "Dribbble", icon: "tabler:brand-dribbble", tone: "success" },
  { id: "linkedin", label: "LinkedIn", icon: "tabler:brand-linkedin", tone: "secondary" },
  { id: "youtube", label: "YouTube", icon: "tabler:brand-youtube", tone: "danger" },
];

export const PROFILE_SKILLS: string[] = [
  "Product Design",
  "UI/UX",
  "Tailwind CSS",
  "Bootstrap",
  "React.js",
  "Next.js",
  "Vue.js",
  "Figma",
  "Design Systems",
  "Template Authoring",
  "Responsive Design",
  "Component Libraries",
];

export const PROFILE_ABOUT: string[] = [
  "I'm an Admin Template Author dedicated to building clean, efficient, and highly customizable dashboards for developers and businesses. My goal is to create UI solutions that are modern, scalable, and easy to integrate.",
  "I specialize in crafting developer-friendly admin panels and UI kits using frameworks like Bootstrap, Tailwind CSS, React, Vue, Angular, Laravel, and Next.js. My templates are designed to accelerate development and provide a strong foundation for web apps, SaaS platforms, and enterprise tools.",
  "I focus on delivering well-structured, pixel-perfect layouts with a user-centric approach—ensuring responsive design, clean code, and seamless user experiences. Whether you're building a CRM, analytics dashboard, or backend system, my templates are made to help you build faster and smarter.",
];

export type ExperienceEntry = {
  period: string;
  role: string;
  summary: string;
  /** Texto completo da linha de empresa, ex.: "at CraftCode Studio". */
  company: string;
  tone: Tone;
};

export const PROFILE_EXPERIENCE: ExperienceEntry[] = [
  { period: "2023 – Present", role: "Lead UI Developer", summary: "Developing scalable and reusable UI components for SaaS dashboards using React, Tailwind CSS, and TypeScript.", company: "at CraftCode Studio", tone: "primary" },
  { period: "2021 – 2023", role: "Frontend Engineer", summary: "Built modern, responsive admin templates and UI kits using Vue, Tailwind 4, and Laravel Blade.", company: "at CodeNova", tone: "success" },
  { period: "2019 – 2021", role: "UI/UX Designer & Developer", summary: "Designed and developed dashboard layouts and admin panel concepts, focusing on accessibility and performance.", company: "as Freelancer", tone: "warning" },
  { period: "2017 – 2019", role: "Web Designer", summary: "Created responsive HTML/CSS templates and themes for clients in eCommerce and portfolio niches.", company: "at PixelFrame Agency", tone: "info" },
  { period: "2015 – 2017", role: "Junior Frontend Developer", summary: "Maintained and updated legacy UI projects, gaining hands-on experience in HTML, CSS, jQuery, and Tailwind 4.", company: "at DevLaunch", tone: "secondary" },
];

export type ProfileTask = {
  id: string;
  title: string;
  due: string;
  status: { label: string; tone: Tone };
  assignedBy: { name: string; email: string };
  startDate: string;
  priority: { label: string; tone: Tone };
  /** Progresso em porcentagem. */
  progress: number;
  timeSpent: string;
};

export const PROFILE_TASKS: ProfileTask[] = [
  { id: "task-1", title: "Blazor Admin Theme – Final QA", due: "Due in 3 days", status: { label: "In-progress", tone: "warning" }, assignedBy: { name: "Beto Pacheco", email: "jordan@uxlabs.io" }, startDate: "Jul 20, 2025", priority: { label: "High", tone: "danger" }, progress: 60, timeSpent: "9h 10min" },
  { id: "task-2", title: "Vue 3 UI Kit Refactor", due: "Due in 8 days", status: { label: "Completed", tone: "success" }, assignedBy: { name: "Estela Neri", email: "emily@devspark.pro" }, startDate: "Jul 10, 2025", priority: { label: "Low", tone: "success" }, progress: 100, timeSpent: "27h 20min" },
  { id: "task-3", title: "HTML Email Templates Pack", due: "Due in 1 day", status: { label: "In-progress", tone: "warning" }, assignedBy: { name: "Vera Pacheco", email: "ella@mailgenius.app" }, startDate: "Jul 18, 2025", priority: { label: "Medium", tone: "primary" }, progress: 55, timeSpent: "5h 40min" },
  { id: "task-4", title: "Admin Migration", due: "Due in 6 days", status: { label: "On Hold", tone: "neutral" }, assignedBy: { name: "Bruno Neri", email: "daniel@uideck.net" }, startDate: "Jul 16, 2025", priority: { label: "Low", tone: "secondary" }, progress: 25, timeSpent: "4h 15min" },
  { id: "task-5", title: "SaaS Dashboard: UX Testing", due: "Due in 9 days", status: { label: "Outdated", tone: "danger" }, assignedBy: { name: "Milo Neri", email: "leo@uxcore.studio" }, startDate: "Jul 05, 2025", priority: { label: "High", tone: "danger" }, progress: 20, timeSpent: "12h 30min" },
];

export type TimelineReply = { author: string; photo: PhotoKey; age: string; text: string };

export type TimelinePost = {
  id: string;
  author: string;
  photo: PhotoKey;
  age: string;
  /** `text` = parágrafo; `quote` = citação centralizada; `video` = dois quadros de vídeo. */
  kind: "text" | "quote" | "video";
  text: string;
  /** Quantidade de miniaturas (`images/stock/small-N.jpg`). */
  thumbnails?: number;
  replies?: TimelineReply[];
  likes?: number;
};

export const PROFILE_POSTS: TimelinePost[] = [
  { id: "post-1", author: "Miguel Alves", photo: "user-3", age: "about 2 minutes ago", kind: "text", text: "Story based around the idea of time lapse, animation to post soon!", thumbnails: 3 },
  {
    id: "post-2",
    author: "Lina Alves",
    photo: "user-4",
    age: "about 30 minutes ago",
    kind: "quote",
    text: "Just finished a weekend project! Built a small weather app using React and OpenWeather API. Feeling excited to share the results with everyone soon. 🚀",
    likes: 45,
    replies: [
      { author: "Lia Pacheco", photo: "user-1", age: "10 minutes ago", text: "That sounds awesome! Can't wait to see how you designed the UI." },
      { author: "Vitor Alves", photo: "user-2", age: "15 minutes ago", text: "I recently built something similar with Vue. Let's collaborate sometime!" },
    ],
  },
  { id: "post-3", author: "Zeca Leal", photo: "user-2", age: "2 hours ago", kind: "video", text: "Sharing a couple of timelapses from my recent Iceland trip. Let me know which one you like most!" },
];

export type PersonalField = {
  id: string;
  label: string;
  placeholder: string;
  type?: "text" | "email" | "password" | "file" | "textarea";
  /** Colunas ocupadas na grade (de 2 ou 6, conforme o bloco). */
  span?: number;
  hint?: string;
};

export type PersonalSection = {
  id: string;
  title: string;
  icon: string;
  /** Número de colunas da grade do bloco. */
  columns: 2 | 6;
  fields: PersonalField[];
};

const CHANGE_EMAIL_HINT = "Click here to change your email";

/** Formulário compartilhado por `apps-users-profile` (aba Settings) e `apps-users-account-settings`. */
export const PERSONAL_SECTIONS: PersonalSection[] = [
  {
    id: "personal",
    title: "Personal Info",
    icon: "tabler:user-circle",
    columns: 2,
    fields: [
      { id: "firstname", label: "First Name", placeholder: "Enter first name" },
      { id: "lastname", label: "Last Name", placeholder: "Enter last name" },
      { id: "jobtitle", label: "Job Title", placeholder: "e.g. UI Developer, Designer" },
      { id: "phone", label: "Phone Number", placeholder: "+1 234 567 8901" },
      { id: "userbio", label: "Bio", placeholder: "Write something about yourself...", type: "textarea", span: 2 },
      { id: "useremail", label: "Email Address", placeholder: "Enter email", type: "email", hint: CHANGE_EMAIL_HINT },
      { id: "userpassword", label: "Password", placeholder: "Enter new password", type: "password", hint: CHANGE_EMAIL_HINT },
      { id: "profilephoto", label: "Profile Photo", placeholder: "", type: "file", span: 2 },
    ],
  },
  {
    id: "address",
    title: "Address Info",
    icon: "tabler:map-pin",
    columns: 6,
    fields: [
      { id: "address-line1", label: "Address Line 1", placeholder: "Street, Apartment, Unit, etc.", span: 3 },
      { id: "address-line2", label: "Address Line 2", placeholder: "Optional", span: 3 },
      { id: "city", label: "City", placeholder: "City", span: 2 },
      { id: "state", label: "State / Province", placeholder: "State or Province", span: 2 },
      { id: "zipcode", label: "Postal / ZIP Code", placeholder: "Postal Code", span: 2 },
      { id: "country", label: "Country", placeholder: "Country", span: 3 },
    ],
  },
  {
    id: "company",
    title: "Company Info",
    icon: "tabler:building",
    columns: 2,
    fields: [
      { id: "companyname", label: "Company Name", placeholder: "Enter company name" },
      { id: "cwebsite", label: "Website", placeholder: "https://yourcompany.com" },
    ],
  },
  {
    id: "social",
    title: "Social",
    icon: "tabler:world",
    columns: 2,
    fields: [
      { id: "social-fb", label: "Facebook", placeholder: "Facebook URL" },
      { id: "social-tw", label: "Twitter X", placeholder: "@username" },
      { id: "social-insta", label: "Instagram", placeholder: "Instagram URL" },
      { id: "social-lin", label: "LinkedIn", placeholder: "LinkedIn Profile" },
      { id: "social-gh", label: "GitHub", placeholder: "GitHub Username" },
      { id: "social-sky", label: "Dribbble", placeholder: "@username" },
    ],
  },
];

/** Ícone do prefixo de cada campo do bloco Social. */
export const SOCIAL_FIELD_ICONS: Record<string, string> = {
  "social-fb": "tabler:brand-facebook",
  "social-tw": "tabler:brand-x",
  "social-insta": "tabler:brand-instagram",
  "social-lin": "tabler:brand-linkedin",
  "social-gh": "tabler:brand-github",
  "social-sky": "tabler:brand-dribbble",
};
