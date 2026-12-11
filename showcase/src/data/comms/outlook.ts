import type { AvatarTone } from "./people";

export type OutlookBlock =
  | { type: "paragraph"; text: string }
  | { type: "list"; items: string[] }
  | { type: "signature"; lines: string[] };

export type OutlookMessage = {
  id: string;
  sender: string;
  /** Data curta exibida na lista (dd.mm.yyyy). */
  shortDate: string;
  preview: string;
  location: string;
  tag?: { tone: AvatarTone; label: string };
  /** Data completa do cabeçalho do painel de leitura. */
  fullDate: string;
  subject: string;
  blocks: OutlookBlock[];
};

export const OUTLOOK_MESSAGES: OutlookMessage[] = [
  {
    id: "mail-1", sender: "Eva Pacheco", shortDate: "12.04.2025", preview: "Completed your project milestone and uploaded the final report to the shared folder.", location: "New Haven, CT",
    fullDate: "Tuesday, 16 April 2025, 11:48 AM", subject: "Potential Partnership Opportunity",
    blocks: [
      { type: "paragraph", text: "Hello Maria," },
      { type: "paragraph", text: "I hope you're well. I'm reaching out to explore a potential partnership between our teams. We've been following your recent product launches and believe there's strong synergy between our platforms." },
      { type: "paragraph", text: "We'd love to schedule a quick 30-minute call next week to discuss how we might collaborate on upcoming campaigns. Please let me know what your availability looks like." },
      { type: "paragraph", text: "Looking forward to your thoughts." },
      { type: "signature", lines: ["Best,", "Marina Leal", "Business Development Lead"] },
    ],
  },
  {
    id: "mail-2", sender: "Gael Leal", shortDate: "10.04.2025", preview: "Scheduled a team sync for next Monday to review current backlog and sprint goals.", location: "San Francisco, CA", tag: { tone: "primary", label: "Special" },
    fullDate: "Thursday, 18 April 2025, 2:15 PM", subject: "Project Feedback & Next Steps",
    blocks: [
      { type: "paragraph", text: "Hi Jason," },
      { type: "paragraph", text: "Thank you for sharing the latest draft of the landing page. The new layout looks clean and intuitive, especially the improvements made to the hero section and the pricing table. I also appreciated how responsive the mobile version feels." },
      { type: "paragraph", text: "Here are a few suggestions to consider before we proceed with deployment:" },
      { type: "list", items: ["Update the CTA button color to match our brand palette (#3A86FF).", "Replace the placeholder text in the testimonial section with actual client feedback.", "Add a subtle animation to the \"Features\" icons on hover."] },
      { type: "paragraph", text: "Once these changes are in place, we can finalize the QA pass and move on to staging. Let me know if you need any additional assets or approvals on my end." },
      { type: "signature", lines: ["Best regards,", "Otto Alves", "Senior Product Manager"] },
    ],
  },
  {
    id: "mail-3", sender: "Natalie Brooks", shortDate: "08.04.2025", preview: "Sent over the feedback for your design proposal. Waiting on final tweaks.", location: "Austin, TX",
    fullDate: "Friday, 19 April 2025, 9:22 AM", subject: "Invoice #INV-1043 Due Soon",
    blocks: [
      { type: "paragraph", text: "Dear Ms. Patel," },
      { type: "paragraph", text: "This is a gentle reminder that invoice #INV-1043 for your March 2025 subscription will be due on April 22, 2025 ." },
      { type: "paragraph", text: "Kindly ensure the payment is processed before the due date to avoid any disruption of services. You can view and pay the invoice via your account dashboard." },
      { type: "paragraph", text: "If you've already made the payment, please disregard this email." },
      { type: "signature", lines: ["Kind regards,", "Enzo Moura", "Finance Team – CloudCore Solutions"] },
    ],
  },
  {
    id: "mail-4", sender: "Hugo Leal", shortDate: "07.04.2025", preview: "Submitted the final invoice for Q1 deliverables. Let me know if anything's missing.", location: "Seattle, WA",
    fullDate: "Wednesday, 17 April 2025, 3:15 PM", subject: "We'd love your feedback!",
    blocks: [
      { type: "paragraph", text: "Hi Jordan," },
      { type: "paragraph", text: "We hope you're enjoying your experience with TaskFlow Pro. We'd really appreciate it if you could take 2 minutes to share your thoughts with us." },
      { type: "paragraph", text: "Your feedback helps us make TaskFlow better for everyone. Let us know what features you love and what we could improve." },
      { type: "paragraph", text: "Thanks for being part of our community!" },
      { type: "signature", lines: ["Cheers,", "Nicole Ray", "Customer Experience – TaskFlow Pro"] },
    ],
  },
  {
    id: "mail-5", sender: "Gabi Moura", shortDate: "06.04.2025", preview: "Your access to the internal beta environment has been approved. Welcome aboard!", location: "Denver, CO",
    fullDate: "Saturday, 20 April 2025, 5:42 PM", subject: "Your support ticket #45782 has been resolved",
    blocks: [
      { type: "paragraph", text: "Hello Elias," },
      { type: "paragraph", text: "We're pleased to inform you that your support ticket (#45782) regarding API rate limits has been resolved." },
      { type: "paragraph", text: "The issue was caused by a misconfigured webhook, which we've now fixed on our end. Please feel free to test your integration again." },
      { type: "paragraph", text: "If you experience any further issues, don't hesitate to reach out." },
      { type: "signature", lines: ["Best regards,", "Technical Support Team", "Apex Cloud Systems"] },
    ],
  },
  {
    id: "mail-6", sender: "Bruno Leal", shortDate: "05.04.2025", preview: "Please review the attached contract and let me know if you'd like to make edits.", location: "Boston, MA",
    fullDate: "Friday, 19 April 2025, 9:15 AM", subject: "Please review the attached contract",
    blocks: [
      { type: "paragraph", text: "Hi Elias," },
      { type: "paragraph", text: "I’ve attached the revised version of the partnership agreement we discussed during last week’s call. Please take a moment to review and let me know if you'd like to propose any changes." },
      { type: "paragraph", text: "Once approved, we can move forward with signatures and onboarding." },
      { type: "paragraph", text: "Looking forward to your feedback." },
      { type: "signature", lines: ["Best,", "Bruno Leal", "Contracts & Legal Affairs"] },
    ],
  },
  {
    id: "mail-7", sender: "Gabi Duarte", shortDate: "03.04.2025", preview: "Reminder: Your subscription will renew in 3 days. Update billing details if needed.", location: "Miami, FL", tag: { tone: "warning", label: "Reminder" },
    fullDate: "Wednesday, 17 April 2025, 2:10 PM", subject: "Upcoming Subscription Renewal Notice",
    blocks: [
      { type: "paragraph", text: "Dear Elias," },
      { type: "paragraph", text: "This is a reminder that your premium subscription to InsightPro will automatically renew on 20 April 2025." },
      { type: "paragraph", text: "If you wish to make changes to your billing or cancel your subscription, please visit your account settings before the renewal date." },
      { type: "paragraph", text: "We appreciate your continued support." },
      { type: "signature", lines: ["Warm regards,", "Gabi Duarte", "Billing Department", "InsightPro Services"] },
    ],
  },
];

/** Índice da mensagem aberta ao carregar a tela (a segunda, como no tema). */
export const OUTLOOK_INITIAL_INDEX = 1;
