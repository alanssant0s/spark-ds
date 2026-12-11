import type { WorkTone } from "./types";

export type Pin = {
  id: string;
  /** O tema usa `light` (cinza claro) numa das notas: aqui vira o tom neutro `dark`. */
  tone: WorkTone;
  /** Data/hora exibida no topo do cartão. */
  stamp: string;
  title: string;
  text: string;
};

export const PINS: readonly Pin[] = [
  { id: "pin-1", tone: "primary", stamp: "14:22:07 08-04-2025", title: "Client feedback summary", text: "Positive response on UI, requested dark mode toggle and faster load times." },
  { id: "pin-2", tone: "danger", stamp: "17:09:33 05-04-2025", title: "Blog content ideas", text: "Write about upcoming trends in web design and practical CSS tips." },
  { id: "pin-3", tone: "warning", stamp: "10:55:10 02-04-2025", title: "Code optimization checklist", text: "Refactor JS functions, minimize DOM manipulation, and lazy load assets." },
  { id: "pin-4", tone: "info", stamp: "09:30:44 30-03-2025", title: "Newsletter draft", text: "Focus on April's product update, new feature highlights, and tutorials." },
  { id: "pin-5", tone: "dark", stamp: "16:47:25 28-03-2025", title: "Bug report log", text: "Users reporting login timeout issues on mobile—investigate session handling." },
  { id: "pin-6", tone: "dark", stamp: "11:18:03 26-03-2025", title: "Design review notes", text: "Refine hero section spacing and use softer gradients for cards background." },
  { id: "pin-7", tone: "secondary", stamp: "11:18:03 26-03-2025", title: "Design review notes", text: "Refine hero section spacing and use softer gradients for cards background." },
  { id: "pin-8", tone: "success", stamp: "08:45:12 10-04-2025", title: "Team meeting recap", text: "Discussed key milestones, delegated tasks, and set deadlines for the next sprint." },
];
