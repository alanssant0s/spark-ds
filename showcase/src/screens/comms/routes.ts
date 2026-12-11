import type { RouteMap } from "@/routes/types";

export const routes: RouteMap = {
  "apps-chat": { load: () => import("./ChatScreen"), title: "Chat", breadcrumb: ["Apps", "Chat"] },
  "apps-email-inbox": { load: () => import("./EmailInboxScreen"), title: "Email", breadcrumb: ["Apps", "Email"] },
  "apps-email-details": { load: () => import("./EmailDetailsScreen"), title: "Email Details", breadcrumb: ["Apps", "Email Details"] },
  "apps-email-compose": { load: () => import("./EmailComposeScreen"), title: "New Email (Compose)", breadcrumb: ["Apps", "New Email (Compose)"] },
  "apps-ticket-list": { load: () => import("./TicketListScreen"), title: "Tickets", breadcrumb: ["Support", "Tickets"] },
  "apps-ticket-details": { load: () => import("./TicketDetailsScreen"), title: "Ticket Details", breadcrumb: ["Support", "Ticket Details"] },
  "apps-ticket-create": { load: () => import("./TicketCreateScreen"), title: "Create New Ticket", breadcrumb: ["Support", "Create New Ticket"] },
  "apps-blog-list": { load: () => import("./BlogListScreen"), title: "List", breadcrumb: ["Blog", "List"] },
  "apps-blog-grid": { load: () => import("./BlogGridScreen"), title: "Blog Grid", breadcrumb: ["Blog", "Blog Grid"] },
  "apps-blog-article": { load: () => import("./BlogArticleScreen"), title: "Article", breadcrumb: ["Blog", "Article"] },
  "apps-blog-add": { load: () => import("./BlogAddScreen"), title: "Create Article", breadcrumb: ["Blog", "Create Article"] },
  "apps-forum-view": { load: () => import("./ForumViewScreen"), title: "Forum", breadcrumb: ["Forum", "Forum"] },
  "apps-forum-post": { load: () => import("./ForumPostScreen"), title: "Forum Post", breadcrumb: ["Forum", "Forum Post"] },
  "apps-social-feed": { load: () => import("./SocialFeedScreen"), title: "Social Feed", breadcrumb: ["Apps", "Social Feed"] },
  "apps-pro-ai": { load: () => import("./ProAiScreen"), title: "Pro AI", breadcrumb: ["Apps", "Pro AI"] },
  "apps-outlook": { load: () => import("./OutlookScreen"), title: "Outlook View", breadcrumb: ["Apps", "Outlook View"] },
  "apps-calendar": { load: () => import("./CalendarScreen"), title: "Calendar", breadcrumb: ["Apps", "Calendar"] },
  "apps-file-manager": { load: () => import("./FileManagerScreen"), title: "File Manager", breadcrumb: ["Apps", "File Manager"] },
};
