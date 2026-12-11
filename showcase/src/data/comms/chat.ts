import type { AvatarTone } from "./people";

/** Autor de uma mensagem: o próprio usuário logado ou o contato da conversa. */
export type ChatSender = "me" | "contact";

export type ChatMessage = {
  sender: ChatSender;
  text: string;
  /** Horário já formatado, como exibido no tema (ex.: "08:55 am"). */
  time: string;
};

export type ChatConversation = {
  id: string;
  contactName: string;
  /** Prévia da última mensagem na lista lateral. */
  preview: string;
  /** Rótulo de tempo da lista lateral (ex.: "Just Now", "12 Jun"). */
  lastSeen: string;
  unread: number;
  /** Cor fixa do avatar quando o tema usa iniciais em vez de foto. */
  avatarTone?: AvatarTone;
  messages: ChatMessage[];
};

export const CHAT_CONVERSATIONS: ChatConversation[] = [
  {
    id: "chat1",
    contactName: "Ursula Neri",
    preview: "I'll send the invoice by evening. Please check and confirm.",
    lastSeen: "Just Now",
    unread: 2,
    messages: [
      { sender: "contact", text: "Hey! Are you available for a quick call? 📞", time: "08:55 am" },
      { sender: "me", text: "Sure, give me 5 minutes. Just wrapping something up.", time: "08:57 am" },
      { sender: "contact", text: "Perfect. Let me know when you're ready 👍", time: "08:58 am" },
      { sender: "me", text: "Ready now. Calling you!", time: "09:00 am" },
      { sender: "contact", text: "Thanks for your time earlier!", time: "09:45 am" },
      { sender: "me", text: "Of course! It was a productive discussion.", time: "09:46 am" },
      { sender: "contact", text: "I’ll send over the updated files by noon.", time: "09:50 am" },
      { sender: "me", text: "Great, I’ll review them once they arrive.", time: "09:52 am" },
      { sender: "contact", text: "Just sent them via Drive. Let me know if you have issues accessing.", time: "12:03 pm" },
      { sender: "me", text: "Got them. Everything looks good so far!", time: "12:10 pm" },
      { sender: "contact", text: "Awesome 😊 Looking forward to your feedback!", time: "12:12 pm" },
      { sender: "me", text: "Will get back to you after lunch 🍴", time: "12:13 pm" },
      { sender: "contact", text: "No rush, enjoy your lunch! 😄", time: "12:14 pm" },
      { sender: "me", text: "Thanks! Talk soon.", time: "12:15 pm" },
    ],
  },
  {
    id: "chat2",
    contactName: "Gabi Leal",
    preview: "Can you check the shared doc? Added some feedback.",
    lastSeen: "5 Min",
    unread: 1,
    messages: [
      { sender: "contact", text: "Hey, quick question—did you check the latest design mockups?", time: "10:05 am" },
      { sender: "me", text: "Not yet, just logging in now. Want me to prioritize that?", time: "10:06 am" },
      { sender: "contact", text: "Yes please. I need your feedback before the client review at noon.", time: "10:07 am" },
      { sender: "me", text: "Got it. I’ll go through them and send notes in a bit.", time: "10:08 am" },
      { sender: "contact", text: "Thanks a ton!", time: "10:08 am" },
      { sender: "me", text: "First impression: very clean. Minor spacing issues though.", time: "10:20 am" },
      { sender: "contact", text: "Noted. Fixing those now.", time: "10:21 am" },
      { sender: "me", text: "Sent detailed feedback via email too 📬", time: "10:25 am" },
      { sender: "contact", text: "Got it. Appreciate the quick turnaround!", time: "10:26 am" },
    ],
  },
  {
    id: "chat3",
    contactName: "Lia Pacheco",
    preview: "Please approve the design so we can move to development.",
    lastSeen: "3:45 PM",
    unread: 0,
    messages: [
      { sender: "contact", text: "Morning! Did you update the backend endpoints yet?", time: "09:15 am" },
      { sender: "me", text: "Morning! Just pushed the changes to dev branch.", time: "09:16 am" },
      { sender: "contact", text: "Awesome, I’ll pull and test on my side.", time: "09:17 am" },
      { sender: "me", text: "Let me know if anything breaks ⚠️", time: "09:18 am" },
      { sender: "contact", text: "Looks good so far. Just one CORS error.", time: "09:20 am" },
      { sender: "me", text: "Ah, forgot the whitelist entry. Fixing now.", time: "09:21 am" },
      { sender: "contact", text: "Reloaded… and it's working. All green ✅", time: "09:23 am" },
      { sender: "me", text: "Nice! That wraps our side for this sprint then?", time: "09:24 am" },
      { sender: "contact", text: "Yep. Good work 💪", time: "09:25 am" },
    ],
  },
  {
    id: "chat4",
    contactName: "Fran Moura",
    preview: "All tasks are completed. Do you want me to deploy?",
    lastSeen: "2 hr",
    unread: 0,
    avatarTone: "primary",
    messages: [
      { sender: "contact", text: "Hey! Are you available for a quick call? 📞", time: "08:55 am" },
      { sender: "me", text: "Sure, give me 5 minutes. Just wrapping something up.", time: "08:57 am" },
      { sender: "contact", text: "Perfect. Let me know when you're ready 👍", time: "08:58 am" },
      { sender: "me", text: "Ready now. Calling you!", time: "09:00 am" },
      { sender: "contact", text: "Thanks for your time earlier!", time: "09:45 am" },
      { sender: "me", text: "Of course! It was a productive discussion.", time: "09:46 am" },
      { sender: "contact", text: "I’ll send over the updated files by noon.", time: "09:50 am" },
      { sender: "me", text: "Great, I’ll review them once they arrive.", time: "09:52 am" },
    ],
  },
  {
    id: "chat5",
    contactName: "Dora Alves",
    preview: "Meeting rescheduled to Friday at 11 AM.",
    lastSeen: "4 hr",
    unread: 0,
    messages: [
      { sender: "contact", text: "Thanks a ton!", time: "10:08 am" },
      { sender: "me", text: "First impression: very clean. Minor spacing issues though.", time: "10:20 am" },
      { sender: "contact", text: "Noted. Fixing those now.", time: "10:21 am" },
      { sender: "me", text: "Sent detailed feedback via email too 📬", time: "10:25 am" },
      { sender: "contact", text: "Got it. Appreciate the quick turnaround!", time: "10:26 am" },
    ],
  },
  {
    id: "chat6",
    contactName: "Clara Alves",
    preview: "I'm working on the bug fix, will update soon.",
    lastSeen: "Yesterday",
    unread: 3,
    avatarTone: "secondary",
    messages: [
      { sender: "contact", text: "Looks good so far. Just one CORS error.", time: "09:20 am" },
      { sender: "me", text: "Ah, forgot the whitelist entry. Fixing now.", time: "09:21 am" },
      { sender: "contact", text: "Reloaded… and it's working. All green ✅", time: "09:23 am" },
      { sender: "me", text: "Nice! That wraps our side for this sprint then?", time: "09:24 am" },
      { sender: "contact", text: "Yep. Good work 💪", time: "09:25 am" },
    ],
  },
  {
    id: "chat7",
    contactName: "Wanda Neri",
    preview: "Final draft is ready. Let me know your thoughts.",
    lastSeen: "Yesterday",
    unread: 0,
    messages: [
      { sender: "me", text: "Of course! It was a productive discussion.", time: "09:46 am" },
      { sender: "contact", text: "I’ll send over the updated files by noon.", time: "09:50 am" },
      { sender: "me", text: "Great, I’ll review them once they arrive.", time: "09:52 am" },
      { sender: "contact", text: "Just sent them via Drive. Let me know if you have issues accessing.", time: "12:03 pm" },
      { sender: "me", text: "Got them. Everything looks good so far!", time: "12:10 pm" },
      { sender: "contact", text: "Awesome 😊 Looking forward to your feedback!", time: "12:12 pm" },
      { sender: "me", text: "Will get back to you after lunch 🍴", time: "12:13 pm" },
      { sender: "contact", text: "No rush, enjoy your lunch! 😄", time: "12:14 pm" },
      { sender: "me", text: "Thanks! Talk soon.", time: "12:15 pm" },
    ],
  },
  {
    id: "chat8",
    contactName: "Jackson Lee",
    preview: "I've uploaded the assets. Please review them tonight.",
    lastSeen: "12 Jun",
    unread: 0,
    messages: [
      { sender: "contact", text: "Thanks a ton!", time: "10:08 am" },
      { sender: "me", text: "First impression: very clean. Minor spacing issues though.", time: "10:20 am" },
      { sender: "contact", text: "Noted. Fixing those now.", time: "10:21 am" },
      { sender: "me", text: "Sent detailed feedback via email too 📬", time: "10:25 am" },
      { sender: "contact", text: "Got it. Appreciate the quick turnaround!", time: "10:26 am" },
    ],
  },
  {
    id: "chat9",
    contactName: "Gabi Alves",
    preview: "Need your approval before pushing this live.",
    lastSeen: "10 Jun",
    unread: 0,
    messages: [
      { sender: "contact", text: "Looks good so far. Just one CORS error.", time: "09:20 am" },
      { sender: "me", text: "Ah, forgot the whitelist entry. Fixing now.", time: "09:21 am" },
      { sender: "contact", text: "Reloaded… and it's working. All green ✅", time: "09:23 am" },
      { sender: "me", text: "Nice! That wraps our side for this sprint then?", time: "09:24 am" },
      { sender: "contact", text: "Yep. Good work 💪", time: "09:25 am" },
    ],
  },
  {
    id: "chat10",
    contactName: "Kael Duarte",
    preview: "Client call moved to tomorrow. Will share notes later.",
    lastSeen: "9 May",
    unread: 0,
    avatarTone: "info",
    messages: [
      { sender: "me", text: "Great, I’ll review them once they arrive.", time: "09:52 am" },
      { sender: "contact", text: "Just sent them via Drive. Let me know if you have issues accessing.", time: "12:03 pm" },
      { sender: "me", text: "Got them. Everything looks good so far!", time: "12:10 pm" },
      { sender: "contact", text: "Awesome 😊 Looking forward to your feedback!", time: "12:12 pm" },
      { sender: "me", text: "Will get back to you after lunch 🍴", time: "12:13 pm" },
      { sender: "contact", text: "No rush, enjoy your lunch! 😄", time: "12:14 pm" },
      { sender: "me", text: "Thanks! Talk soon.", time: "12:15 pm" },
    ],
  },
  {
    id: "chat11",
    contactName: "Tomas Leal",
    preview: "Everything looks good. Waiting for your go-ahead.",
    lastSeen: "13 Apr",
    unread: 0,
    messages: [
      { sender: "me", text: "First impression: very clean. Minor spacing issues though.", time: "10:20 am" },
      { sender: "contact", text: "Noted. Fixing those now.", time: "10:21 am" },
      { sender: "me", text: "Sent detailed feedback via email too 📬", time: "10:25 am" },
      { sender: "contact", text: "Got it. Appreciate the quick turnaround!", time: "10:26 am" },
    ],
  },
  {
    id: "chat12",
    contactName: "Fran Alves",
    preview: "Checked your updates. Left a few suggestions.",
    lastSeen: "10 Mar",
    unread: 2,
    messages: [
      { sender: "contact", text: "Looks good so far. Just one CORS error.", time: "09:20 am" },
      { sender: "me", text: "Ah, forgot the whitelist entry. Fixing now.", time: "09:21 am" },
      { sender: "contact", text: "Reloaded… and it's working. All green ✅", time: "09:23 am" },
      { sender: "me", text: "Nice! That wraps our side for this sprint then?", time: "09:24 am" },
      { sender: "contact", text: "Yep. Good work 💪", time: "09:25 am" },
    ],
  },
];

/** Respostas automáticas determinísticas (o tema sorteia; aqui seguem em ordem). */
export const CHAT_AUTO_REPLIES: readonly string[] = [
  "Can't chat, calls only",
  "😑😑😑",
  "👍",
  "Thanks!",
  "Talk soon.",
  "No worries 😄",
];
