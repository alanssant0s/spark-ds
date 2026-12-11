import type { AvatarSpec, Tone } from "./types";

export type ContactTag = { label: string; tone: Tone };

export type ContactMetric = { value: string; label: string };

/** Cartão da grade de contatos do CRM (`apps-crm-contacts`). */
export type CrmContact = {
  id: string;
  name: string;
  avatar: AvatarSpec;
  status: ContactTag;
  /** Cargo e empresa, ex.: "Marketing Director at GreenTech". */
  role: string;
  email: string;
  phone: string;
  tags: ContactTag[];
  /** Três indicadores do rodapé do cartão. */
  metrics: ContactMetric[];
};

export const CRM_CONTACTS: CrmContact[] = [
  { id: "contact-01", name: "Milo Leal", avatar: { photo: "user-10" }, status: { label: "Prospect", tone: "success" }, role: "Marketing Director at GreenTech", email: "milo.leal@greentech.com", phone: "+44 7911 112233", tags: [{ label: "Eco", tone: "info" }, { label: "Newsletter", tone: "neutral" }, { label: "Follow-up", tone: "secondary" }], metrics: [{ value: "98", label: "Posts" }, { value: "12.5k", label: "Followers" }, { value: "860", label: "Followings" }] },
  { id: "contact-02", name: "Estela Duarte", avatar: { photo: "user-9" }, status: { label: "Cold Lead", tone: "info" }, role: "Product Strategist at NovaX Labs", email: "estela.duarte@novaxlabs.com", phone: "+1 347 445 8890", tags: [{ label: "Technology", tone: "primary" }, { label: "Outbound", tone: "neutral" }, { label: "Low Engagement", tone: "danger" }], metrics: [{ value: "$4.2k", label: "Total Value" }, { value: "1", label: "Open Deal" }, { value: "0", label: "Meetings" }] },
  { id: "contact-03", name: "Elisa Pacheco", avatar: { photo: "user-8" }, status: { label: "Qualified", tone: "success" }, role: "VP of Sales at MetricOne", email: "elisa.pacheco@metricone.com", phone: "+1 646 901 2200", tags: [{ label: "B2B", tone: "success" }, { label: "Referral", tone: "neutral" }, { label: "High Potential", tone: "info" }], metrics: [{ value: "$19.6k", label: "Total Value" }, { value: "3", label: "Open Deals" }, { value: "2", label: "Meetings" }] },
  { id: "contact-04", name: "Diego Neri", avatar: { photo: "user-7" }, status: { label: "Negotiation", tone: "warning" }, role: "Head of Growth at ElevateX", email: "diego.neri@elevatex.com", phone: "+1 213 778 0923", tags: [{ label: "SaaS", tone: "info" }, { label: "Demo Scheduled", tone: "neutral" }, { label: "Strategic", tone: "primary" }], metrics: [{ value: "$32.1k", label: "Total Value" }, { value: "4", label: "Open Deals" }, { value: "3", label: "Meetings" }] },
  { id: "contact-05", name: "Diego Pacheco", avatar: { photo: "user-6" }, status: { label: "Cold Lead", tone: "info" }, role: "CTO at Cloudbyte", email: "diego.pacheco@cloudbyte.io", phone: "+91 98100 11223", tags: [{ label: "Cloud", tone: "warning" }, { label: "India", tone: "neutral" }, { label: "Low Engagement", tone: "danger" }], metrics: [{ value: "$8.7k", label: "Total Value" }, { value: "1", label: "Open Deal" }, { value: "0", label: "Meetings" }] },
  { id: "contact-06", name: "Kael Alves", avatar: { tone: "secondary" }, status: { label: "Prospect", tone: "primary" }, role: "Digital Strategy Lead at Marvia", email: "kael.alves@marvia.com", phone: "+44 7910 556677", tags: [{ label: "Marketing", tone: "info" }, { label: "EU", tone: "neutral" }, { label: "Newsletter", tone: "secondary" }], metrics: [{ value: "$15.4k", label: "Total Value" }, { value: "2", label: "Open Deals" }, { value: "1", label: "Meetings" }] },
  { id: "contact-07", name: "Paulo Alves", avatar: { photo: "user-5" }, status: { label: "Closed - Won", tone: "success" }, role: "Enterprise Sales at Nexora", email: "carlos.jimenez@nexora.com", phone: "+34 612 345 678", tags: [{ label: "Enterprise", tone: "dark" }, { label: "Spain", tone: "neutral" }, { label: "Repeat Client", tone: "success" }], metrics: [{ value: "$45.9k", label: "Total Value" }, { value: "5", label: "Open Deals" }, { value: "4", label: "Meetings" }] },
  { id: "contact-08", name: "Iara Leal", avatar: { photo: "user-4" }, status: { label: "In Progress", tone: "secondary" }, role: "Partnership Manager at ZentroHub", email: "iara.leal@zentrohub.com", phone: "+61 480 123 456", tags: [{ label: "Partnership", tone: "secondary" }, { label: "APAC", tone: "neutral" }, { label: "Mid Priority", tone: "warning" }], metrics: [{ value: "$21.3k", label: "Total Value" }, { value: "2", label: "Open Deals" }, { value: "1", label: "Meetings" }] },
  { id: "contact-09", name: "Sergio Neri", avatar: { photo: "user-3" }, status: { label: "Churn Risk", tone: "danger" }, role: "Customer Success Manager at LumiPay", email: "sergio.neri@lumipay.io", phone: "+39 06 9456 2345", tags: [{ label: "High Churn Risk", tone: "danger" }, { label: "Renewal Due", tone: "neutral" }, { label: "EMEA", tone: "info" }], metrics: [{ value: "$5.2k", label: "Total Value" }, { value: "1", label: "Open Deal" }, { value: "0", label: "Meetings" }] },
  { id: "contact-10", name: "Nara Farias", avatar: { photo: "user-2" }, status: { label: "Follow-Up", tone: "primary" }, role: "Account Executive at BrightCore", email: "nara.farias@brightcore.com", phone: "+1 310 555 7890", tags: [{ label: "US Market", tone: "primary" }, { label: "Email Outreach", tone: "neutral" }, { label: "Warm Lead", tone: "success" }], metrics: [{ value: "$11.9k", label: "Total Value" }, { value: "2", label: "Open Deals" }, { value: "1", label: "Meetings" }] },
  { id: "contact-11", name: "Fatima Al-Mansoori", avatar: { photo: "user-1" }, status: { label: "Pending Review", tone: "warning" }, role: "Regional Director at GulfNext", email: "fatima.m@gulfnxt.com", phone: "+971 55 667 3412", tags: [{ label: "Middle East", tone: "warning" }, { label: "Partner Channel", tone: "neutral" }, { label: "Pending Docs", tone: "secondary" }], metrics: [{ value: "$26.8k", label: "Total Value" }, { value: "2", label: "Open Deals" }, { value: "2", label: "Meetings" }] },
  { id: "contact-12", name: "Cora Alves", avatar: { tone: "primary" }, status: { label: "Active Client", tone: "success" }, role: "Operations Manager at Nordexa AG", email: "markus.h@nordexa.de", phone: "+49 160 445 7788", tags: [{ label: "Logistics", tone: "primary" }, { label: "DACH", tone: "neutral" }, { label: "Long-Term", tone: "success" }], metrics: [{ value: "$39.2k", label: "Total Value" }, { value: "3", label: "Open Deals" }, { value: "2", label: "Meetings" }] },
];
