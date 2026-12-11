import type { Priority, TaskStatus } from "./types";

export type TodoItem = {
  id: string;
  title: string;
  /** Nomes de exibição (podem trazer emoji, como no tema). */
  assignees: readonly string[];
  status: TaskStatus;
  due: string;
  subtasksDone: number;
  subtasksTotal: number;
  comments: number;
  priority: Priority;
  completed: boolean;
};

export const TODO_PRIORITY_FILTERS = ["All", "High", "Medium", "Low"] as const;
export const TODO_STATUS_FILTERS = ["All", "New", "Pending", "In Progress", "Completed", "Urgent", "Scheduled"] as const;

/** Lista inicial do Todo (ordem do tema). */
export const TODO_ITEMS: readonly TodoItem[] = [
  { id: "todo-1", title: "Complete Presentation Slides for Meeting", assignees: ["Cruise ⚒️", "Kevin", "Thomas 🏠"], status: "New", due: "Today", subtasksDone: 3, subtasksTotal: 7, comments: 21, priority: "High", completed: false },
  { id: "todo-2", title: "Finalize Product Roadmap for Launch", assignees: ["Maria 💻", "James", "Sophia 🚀"], status: "In Progress", due: "Tomorrow", subtasksDone: 5, subtasksTotal: 10, comments: 14, priority: "Medium", completed: false },
  { id: "todo-3", title: "Design Marketing Assets for Campaign", assignees: ["Olivia 🎨", "Daniel", "Liam 📷"], status: "Pending", due: "Next Week", subtasksDone: 2, subtasksTotal: 8, comments: 8, priority: "High", completed: false },
  { id: "todo-4", title: "Prepare Financial Report for Q3 Review", assignees: ["Emma 💼", "Michael", "Chloe 📊"], status: "In Progress", due: "Friday", subtasksDone: 6, subtasksTotal: 12, comments: 18, priority: "Medium", completed: false },
  { id: "todo-5", title: "Organize Client Feedback Workshop", assignees: ["Isabella 📝", "Lucas", "Noah 🎤"], status: "Scheduled", due: "Next Monday", subtasksDone: 1, subtasksTotal: 5, comments: 4, priority: "Low", completed: false },
  { id: "todo-6", title: "Update Company Website Content", assignees: ["Mason 🌐", "Ava", "Ethan 🖋"], status: "Urgent", due: "Today", subtasksDone: 9, subtasksTotal: 15, comments: 27, priority: "High", completed: false },
  { id: "todo-7", title: "Conduct Security Audit for New App", assignees: ["Alice 🔒", "David", "Sophia"], status: "Urgent", due: "15 Sep, 2025", subtasksDone: 4, subtasksTotal: 12, comments: 9, priority: "High", completed: false },
  { id: "todo-8", title: "Draft Press Release for Product Launch", assignees: ["Ben 📰", "Chloe", "Olivia"], status: "In Progress", due: "16 Sep, 2025", subtasksDone: 3, subtasksTotal: 6, comments: 5, priority: "Medium", completed: false },
  { id: "todo-9", title: "Update CRM Database Records", assignees: ["Liam 📁", "Emily", "Nathan"], status: "Pending", due: "17 Sep, 2025", subtasksDone: 8, subtasksTotal: 20, comments: 11, priority: "High", completed: false },
  { id: "todo-10", title: "Plan Internal Team Training Session", assignees: ["Sophie 🎓", "Jack", "Ava"], status: "Scheduled", due: "18 Sep, 2025", subtasksDone: 2, subtasksTotal: 7, comments: 3, priority: "Low", completed: false },
  { id: "todo-11", title: "Review Supplier Contract Renewals", assignees: ["Ella 📑", "Henry", "Mia"], status: "Pending", due: "19 Sep, 2025", subtasksDone: 5, subtasksTotal: 15, comments: 7, priority: "Medium", completed: false },
  { id: "todo-12", title: "Compile Monthly Marketing Metrics", assignees: ["Noah 📈", "Grace", "Leo"], status: "In Progress", due: "20 Sep, 2025", subtasksDone: 6, subtasksTotal: 10, comments: 15, priority: "Low", completed: false },
  { id: "todo-13", title: "Prepare Year-End Performance Review", assignees: ["Lucas 📝", "Avery", "Ella"], status: "Scheduled", due: "21 Sep, 2025", subtasksDone: 1, subtasksTotal: 3, comments: 2, priority: "Medium", completed: false },
  { id: "todo-14", title: "Coordinate Social Media Influencer Outreach", assignees: ["Maya 📱", "Oliver", "Zoe"], status: "Pending", due: "22 Sep, 2025", subtasksDone: 3, subtasksTotal: 8, comments: 6, priority: "High", completed: false },
  { id: "todo-15", title: "Test and Deploy New Checkout System", assignees: ["Harper 🧪", "Ethan", "Amelia", "Maria 💻", "James", "Sophia 🚀"], status: "Urgent", due: "23 Sep, 2025", subtasksDone: 7, subtasksTotal: 14, comments: 19, priority: "High", completed: false },
];
