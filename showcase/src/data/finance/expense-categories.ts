export type CategoryStatus = "Active" | "Inactive";

export type ExpenseCategoryRow = {
  id: string;
  name: string;
  totalExpenses: number;
  status: CategoryStatus;
  /** ISO local, sem fuso. */
  updatedAt: string;
};

export const EXPENSE_CATEGORY_ROWS: ExpenseCategoryRow[] = [
  { id: "#CAT-001", name: "Office Supplies", totalExpenses: 2845.6, status: "Active", updatedAt: "2025-10-10T16:10:00" },
  { id: "#CAT-002", name: "Travel", totalExpenses: 5920.0, status: "Active", updatedAt: "2025-10-08T11:00:00" },
  { id: "#CAT-003", name: "Meals", totalExpenses: 1280.75, status: "Active", updatedAt: "2025-10-05T19:45:00" },
  { id: "#CAT-004", name: "Entertainment", totalExpenses: 2140.2, status: "Inactive", updatedAt: "2025-10-03T09:25:00" },
  { id: "#CAT-005", name: "Equipment", totalExpenses: 4580.0, status: "Active", updatedAt: "2025-10-01T15:15:00" },
  { id: "#CAT-006", name: "Maintenance", totalExpenses: 3210.4, status: "Active", updatedAt: "2025-09-28T14:00:00" },
  { id: "#CAT-007", name: "Training & Events", totalExpenses: 6845.0, status: "Active", updatedAt: "2025-09-25T10:35:00" },
  { id: "#CAT-008", name: "Subscriptions", totalExpenses: 980.75, status: "Inactive", updatedAt: "2025-09-21T09:50:00" },
  { id: "#CAT-009", name: "Marketing", totalExpenses: 9475.9, status: "Active", updatedAt: "2025-09-18T13:40:00" },
  { id: "#CAT-010", name: "Insurance", totalExpenses: 2540.0, status: "Inactive", updatedAt: "2025-09-15T17:15:00" },
];
