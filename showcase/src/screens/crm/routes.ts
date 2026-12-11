import type { RouteMap } from "@/routes/types";

export const routes: RouteMap = {
  "apps-crm-contacts": { load: () => import("./ContactsScreen") },
  "apps-users-contacts": { load: () => import("./UsersContactsScreen") },
  "apps-crm-pipeline": { load: () => import("./PipelineScreen") },
  "apps-crm-activities": { load: () => import("./ActivitiesScreen") },
  "apps-users-profile": { load: () => import("./ProfileScreen") },
  "apps-users-account-settings": { load: () => import("./AccountSettingsScreen") },
  "apps-users-roles": { load: () => import("./RolesScreen"), title: "Manage Roles", breadcrumb: ["Pages", "Roles"] },
  "apps-users-role-details": { load: () => import("./RoleDetailsScreen"), title: "Role Details", breadcrumb: ["Pages", "Role Details"] },
  "apps-users-permissions": { load: () => import("./PermissionsScreen") },
  "apps-companies": { load: () => import("./CompaniesScreen") },
  "apps-crm-opportunities": { load: () => import("./OpportunitiesScreen") },
  "apps-crm-deals": { load: () => import("./DealsScreen") },
  "apps-crm-leads": { load: () => import("./LeadsScreen") },
  "apps-crm-campaign": { load: () => import("./CampaignScreen") },
  "apps-crm-proposals": { load: () => import("./ProposalsScreen") },
  "apps-crm-estimations": { load: () => import("./EstimationsScreen") },
  "apps-crm-customers": { load: () => import("./CustomersScreen") },
  "apps-clients": { load: () => import("./ClientsScreen") },
};
