export type AiNavItem = { id: string; label: string; icon: string };

export const AI_MAIN_NAV: AiNavItem[] = [
  { id: "chat", label: "Start Chat", icon: "tabler:message-circle" },
  { id: "threads", label: "Find Threads", icon: "tabler:search" },
  { id: "saved", label: "Saved Sessions", icon: "tabler:archive" },
  { id: "tools", label: "AI Tools", icon: "tabler:cpu" },
  { id: "vision", label: "AI Vision", icon: "tabler:video" },
  { id: "models", label: "Explore Models", icon: "tabler:grid-pattern" },
];

export const AI_WORKSPACES: AiNavItem[] = [
  { id: "new", label: "New Workspace", icon: "tabler:folder-plus" },
  { id: "marketing", label: "Marketing", icon: "tabler:folder" },
  { id: "design", label: "Design Team", icon: "tabler:folder" },
  { id: "devops", label: "DevOps", icon: "tabler:folder" },
  { id: "legal", label: "Legal", icon: "tabler:folder" },
  { id: "freelancers", label: "Freelancers", icon: "tabler:folder" },
];

export const AI_RECENT_CONVERSATIONS: string[] = [
  "Website Redesign Brief",
  "Sprint Planning Q2",
  "Client Onboarding Script",
  "Legal Agreement Review",
  "Product Launch Sequence",
  "Budget Automation Draft",
];

export type AiSuggestion = { id: string; icon: string; prompt: string; reply: string };

export const AI_SUGGESTIONS: AiSuggestion[] = [
  {
    id: "insights",
    icon: "tabler:brain",
    prompt: "Generate AI-powered insights from customer reviews",
    reply:
      "I grouped the reviews into three themes: onboarding speed (positive), pricing clarity (mixed) and mobile performance (negative). Want me to rank them by impact and draft an action list?",
  },
  {
    id: "chatbot",
    icon: "tabler:robot",
    prompt: "Create chatbot responses for common support questions",
    reply:
      "Here is a starter set: 1) Password reset \u2013 send the secure link and confirm expiry. 2) Billing question \u2013 share the invoice and offer a human handoff. 3) Feature request \u2013 thank the user and log it. Should I adapt the tone to your brand?",
  },
  {
    id: "summary",
    icon: "tabler:text-recognition",
    prompt: "Summarize lengthy documents using AI",
    reply:
      "Paste the document or upload a file and I will return a one-paragraph summary, the key decisions and any open questions. I can also produce a bullet version for slides.",
  },
];

/** Respostas usadas, em ordem, para mensagens livres (determinístico, sem aleatoriedade). */
export const AI_FALLBACK_REPLIES: string[] = [
  "Great question. Let me break it down into steps: define the goal, gather the inputs, and validate with a small sample first. Want a detailed plan?",
  "Based on what you shared, I would start with the highest-impact item and iterate. I can draft the first version if you like.",
  "Understood. Here is a concise answer, plus two alternatives you can compare. Tell me which direction to expand.",
];

export const AI_COMPOSER_TOOLS: Array<{ id: string; icon: string; label: string }> = [
  { id: "attach", icon: "tabler:paperclip", label: "Attach files" },
  { id: "link", icon: "tabler:link", label: "Insert link" },
  { id: "photo", icon: "tabler:photo-up", label: "Insert photo" },
  { id: "voice", icon: "tabler:microphone", label: "Voice" },
];
