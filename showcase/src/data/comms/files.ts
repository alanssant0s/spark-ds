export type FileItem = {
  id: string;
  /** Nome Iconify do ícone do tipo de arquivo. */
  icon: string;
  name: string;
  size: string;
  type: string;
  modified: string;
  owner: string;
  /** Quantidade de avatares exibidos em "Shared with". */
  sharedCount: number;
};

export type FolderItem = { id: string; name: string; size: string };

export const FOLDERS: FolderItem[] = [
  { id: "folder-1", name: "Premium Multi", size: "2.3 GB" },
  { id: "folder-2", name: "Material Design", size: "105.3MB" },
  { id: "folder-3", name: "DashPro UI Kit", size: "512MB" },
  { id: "folder-4", name: "VueStudio Pack", size: "880MB" },
  { id: "folder-5", name: "Nextify Pro", size: "1.1 GB" },
  { id: "folder-6", name: "Blazor Studio", size: "780MB" },
  { id: "folder-7", name: "Angular Prime", size: "940MB" },
  { id: "folder-8", name: "React Kit Pro", size: "1.6 GB" },
];

export const FILES: FileItem[] = [
  { id: "file-1", icon: "tabler:video", name: "Project Overview Video", size: "120MB", type: "MP4", modified: "April 2, 2025", owner: "john@techgroup.com", sharedCount: 4 },
  { id: "file-2", icon: "tabler:video", name: "Team Meeting Video", size: "200MB", type: "MP4", modified: "April 15, 2025", owner: "michael@devteam.com", sharedCount: 3 },
  { id: "file-3", icon: "tabler:brand-figma", name: "Marketing Strategy Design", size: "150MB", type: "Figma", modified: "April 20, 2025", owner: "susan@marketing.com", sharedCount: 4 },
  { id: "file-4", icon: "tabler:file-type-pdf", name: "Client Proposal PDF", size: "45MB", type: "PDF", modified: "May 5, 2025", owner: "mark@clientservices.com", sharedCount: 3 },
  { id: "file-5", icon: "tabler:database", name: "Database Schema", size: "30MB", type: "MySQL", modified: "April 1, 2025", owner: "alex@creatix.io", sharedCount: 2 },
  { id: "file-6", icon: "tabler:code", name: "Website Script", size: "15MB", type: "JS", modified: "April 2, 2025", owner: "john@techgroup.com", sharedCount: 4 },
  { id: "file-7", icon: "tabler:package", name: "Dependency Package", size: "5MB", type: "DEP", modified: "April 15, 2025", owner: "michael@devteam.com", sharedCount: 3 },
  { id: "file-8", icon: "tabler:folder", name: "Internet Portal", size: "87MB", type: "Folder", modified: "March 10, 2025", owner: "emma@devcore.com", sharedCount: 5 },
  { id: "file-9", icon: "tabler:music", name: "Podcast Episode 12", size: "55MB", type: "Audio", modified: "April 1, 2025", owner: "alex@creatix.io", sharedCount: 2 },
];

export const FILE_TYPE_OPTIONS: string[] = ["Folder", "MySQL", "MP4", "Audio", "Figma"];

export type FileNavItem = { id: string; label: string; icon: string; count?: number };

export const FILE_NAV: FileNavItem[] = [
  { id: "my-files", label: "My Files", icon: "tabler:folder", count: 21 },
  { id: "shared", label: "Shared with Me", icon: "tabler:share" },
  { id: "recent", label: "Recent", icon: "tabler:clock" },
  { id: "favourites", label: "Favourites", icon: "tabler:star" },
  { id: "downloads", label: "Downloads", icon: "tabler:download" },
  { id: "trash", label: "Trash", icon: "tabler:trash" },
];

export const FILE_CATEGORIES: Array<{ id: string; label: string; tone: "primary" | "secondary" | "info" | "warning" }> = [
  { id: "work", label: "Work", tone: "primary" },
  { id: "projects", label: "Projects", tone: "secondary" },
  { id: "media", label: "Media", tone: "info" },
  { id: "documents", label: "Documents", tone: "warning" },
];

/** Linhas visíveis por padrão (o tema abre com "8"). */
export const FILE_DEFAULT_PAGE_SIZE = 8;
