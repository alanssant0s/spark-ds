import type { AvatarTone } from "./people";

export type MailSummary = {
  id: string;
  sender: string;
  subject: string;
  preview: string;
  attachments: number;
  /** Data/hora já formatada como no tema. */
  receivedAt: string;
  starred: boolean;
  read: boolean;
};

export type MailFolder = {
  id: string;
  label: string;
  icon: string;
  /** Contagem exibida à direita; `tone` define a cor do badge. */
  count?: number;
  countTone?: "danger" | "secondary";
};

export type MailLabel = {
  id: string;
  label: string;
  tone: AvatarTone;
};

export const MAIL_FOLDERS: MailFolder[] = [
  { id: "inbox", label: "Inbox", icon: "tabler:inbox", count: 21, countTone: "danger" },
  { id: "sent", label: "Sent", icon: "tabler:send-2" },
  { id: "starred", label: "Starred", icon: "tabler:star" },
  { id: "scheduled", label: "Scheduled", icon: "tabler:clock" },
  { id: "drafts", label: "Drafts", icon: "tabler:pencil", count: 9, countTone: "secondary" },
  { id: "important", label: "Important", icon: "tabler:alert-circle" },
  { id: "spam", label: "Spam", icon: "tabler:ban" },
  { id: "trash", label: "Trash", icon: "tabler:trash" },
];

export const MAIL_LABELS: MailLabel[] = [
  { id: "business", label: "Business", tone: "primary" },
  { id: "personal", label: "Personal", tone: "secondary" },
  { id: "friends", label: "Friends", tone: "info" },
  { id: "family", label: "Family", tone: "warning" },
];

export const INBOX_MAILS: MailSummary[] = [
  { id: "mail-1", sender: "Katia Duarte", subject: "Design Review & Feedback", preview: "I’ve reviewed the updated UI mockups. Great work overall—just a few...", attachments: 3, receivedAt: "Apr 20, 10:12 AM", starred: true, read: false },
  { id: "mail-2", sender: "George Thomas", subject: "Request for Meeting", preview: "Are you available for a quick sync-up this week regarding the roadmap?", attachments: 1, receivedAt: "Apr 19, 4:45 PM", starred: true, read: false },
  { id: "mail-3", sender: "Vitor Neri", subject: "Q2 Marketing Strategy", preview: "Here's the proposed outline for our Q2 campaign and goals...", attachments: 2, receivedAt: "Apr 19, 11:30 AM", starred: false, read: true },
  { id: "mail-4", sender: "Denis Moura", subject: "Final Invoice Attached", preview: "Attached is the invoice for the April sprint deliverables. Let me know...", attachments: 1, receivedAt: "Apr 18, 6:05 PM", starred: true, read: true },
  { id: "mail-5", sender: "Hugo Leal", subject: "Team Offsite Agenda", preview: "Here’s a rough outline for the team offsite activities next month...", attachments: 0, receivedAt: "Apr 18, 1:20 PM", starred: false, read: true },
  { id: "mail-6", sender: "Ines Neri", subject: "Welcome to the Project!", preview: "Excited to have you on board. Let’s have a quick intro call tomorrow...", attachments: 0, receivedAt: "Apr 17, 9:18 AM", starred: false, read: true },
  { id: "mail-7", sender: "Nara Duarte", subject: "Meeting Follow-up Notes", preview: "Thanks for the insights today. Please find the summary and action points...", attachments: 1, receivedAt: "Apr 17, 2:45 PM", starred: true, read: false },
  { id: "mail-8", sender: "Beto Duarte", subject: "Project Files Delivered", preview: "The final batch of designs and documentation has been uploaded to the drive...", attachments: 2, receivedAt: "Apr 16, 11:05 AM", starred: false, read: true },
  { id: "mail-9", sender: "Yasmin Duarte", subject: "Re: Budget Estimate", preview: "The budget looks good overall, but we might need to adjust the Q3 allocations...", attachments: 1, receivedAt: "Apr 15, 6:28 PM", starred: false, read: false },
  { id: "mail-10", sender: "Tomas Pacheco", subject: "Collaboration Opportunity", preview: "I’d love to chat about a possible partnership on our upcoming launch event...", attachments: 0, receivedAt: "Apr 14, 3:59 PM", starred: false, read: true },
  { id: "mail-11", sender: "Gabi Pacheco", subject: "Reschedule Request", preview: "Can we move our call to Friday afternoon instead? Something urgent came up...", attachments: 0, receivedAt: "Apr 13, 10:20 AM", starred: true, read: true },
  { id: "mail-12", sender: "Caio Duarte", subject: "Monthly Report Submission", preview: "Please find the attached monthly performance report for your review...", attachments: 1, receivedAt: "Apr 16, 11:42 AM", starred: true, read: true },
  { id: "mail-13", sender: "Lia Duarte", subject: "Design Assets Update", preview: "I’ve uploaded the latest illustrations and icons to the shared folder...", attachments: 0, receivedAt: "Apr 16, 8:09 AM", starred: false, read: false },
  { id: "mail-14", sender: "Ines Leal", subject: "Updated Meeting Schedule", preview: "Please review the adjusted times for next week's client meetings...", attachments: 2, receivedAt: "Apr 15, 4:55 PM", starred: true, read: true },
  { id: "mail-15", sender: "Ursula Neri", subject: "Client Feedback Notes", preview: "Attached is the client feedback from last week’s demo session...", attachments: 1, receivedAt: "Apr 15, 9:32 AM", starred: false, read: true },
  { id: "mail-16", sender: "Celia Pacheco", subject: "Weekly SynDaniel KimMeeting", preview: "Let’s discuss blockers and updates on the current sprints in our sync...", attachments: 0, receivedAt: "Apr 14, 3:30 PM", starred: false, read: true },
];

/** Bloco do corpo de um e-mail: parágrafo, lista ou fecho (saudação + nome). */
export type MailBlock =
  | { type: "paragraph"; text: string }
  | { type: "list"; items: string[] }
  | { type: "closing"; salutation: string; name: string };

export type MailAttachment = { name: string; size: string; icon: string; tone: AvatarTone };

export type MailThreadMessage = {
  id: string;
  senderName: string;
  senderEmail: string;
  sentAt: string;
  body: MailBlock[];
  attachments?: MailAttachment[];
  /** Mensagem aberta ao carregar (as demais ficam recolhidas). */
  expanded?: boolean;
};

export const MAIL_THREAD_SUBJECT = "Design Reviews & Feedback";

export const MAIL_THREAD: MailThreadMessage[] = [
  {
    id: "thread-1",
    senderName: "Celia Duarte",
    senderEmail: "celia.duarte@uxstudio.com",
    sentAt: "Apr 11, 07:47 AM",
    body: [
      { type: "paragraph", text: "Hey team," },
      { type: "paragraph", text: "I reviewed the new dashboard layout and overall it's looking solid. The spacing and typography are much better than the previous version." },
      { type: "paragraph", text: "A couple of suggestions:" },
      { type: "list", items: ["Make the chart legends slightly smaller and lighter in color.", "Try a softer drop shadow for the card components – they feel a bit harsh right now."] },
      { type: "paragraph", text: "Let me know if you need a quick call to discuss." },
      { type: "closing", salutation: "Cheers,", name: "John" },
    ],
  },
  {
    id: "thread-2",
    senderName: "Lina Moura",
    senderEmail: "anika@creativemix.net",
    sentAt: "Apr 11, 09:05 AM",
    body: [
      { type: "paragraph", text: "Hello team," },
      { type: "paragraph", text: "I did a final check on the landing page animations. Everything works smoothly except the testimonial slider – there's a tiny jitter on loop transition." },
      { type: "paragraph", text: "Maybe easing timing or delay tweaks can help fix it. Otherwise, great job!" },
      { type: "paragraph", text: "Let me know once it's deployed to staging so I can do one last run-through." },
      { type: "closing", salutation: "Thanks,", name: "Anika" },
    ],
  },
  {
    id: "thread-3",
    senderName: "Jonas Leal",
    senderEmail: "jonas.leal@designteam.co",
    sentAt: "Apr 12, 11:42 AM",
    expanded: true,
    body: [
      { type: "paragraph", text: "Hi folks," },
      { type: "paragraph", text: "Thanks for sharing the prototype. The color scheme and layout look clean, but I think we can still refine the mobile responsiveness on the pricing page." },
      { type: "paragraph", text: "Also, the button contrast on the footer needs more WCAG-friendly contrast – it's currently a bit hard to read." },
      { type: "paragraph", text: "I’ve attached some screenshots with markup for clarity." },
      { type: "closing", salutation: "Regards,", name: "Laura" },
    ],
    attachments: [
      { name: "footer-contrast-notes.pdf", size: "1.2 MB", icon: "tabler:file", tone: "danger" },
      { name: "responsive-issues.png", size: "850 KB", icon: "tabler:photo", tone: "secondary" },
    ],
  },
];

/** Corpo padrão do editor da tela de composição. */
export const COMPOSE_DEFAULT_BODY_HTML =
  "<p>Hi <strong><em>James</em></strong>,</p>" +
  "<p>I hope you\u0027re doing well.</p>" +
  "<p>I\u0027m reaching out regarding the latest updates on our project. Please find the summary below:</p>" +
  "<ul><li>All UI components have been reviewed and finalized.</li><li>The mobile responsiveness is now optimized across all breakpoints.</li><li>We’re awaiting final client feedback before deployment.</li></ul>" +
  "<p>Let me know if you need anything else or if there\u0027s anything you\u0027d like us to adjust.</p>" +
  "<p><br></p><p>Best regards,</p><p><em>Damian</em></p>";
