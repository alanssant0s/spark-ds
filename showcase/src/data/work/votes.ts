import type { WorkTone } from "./types";

export type VoteStatus = "Open" | "Closed" | "Ending Soon";
export type UserVote = "up" | "down" | null;

export type VoteTopic = {
  id: string;
  /** Pontuação base (sem o voto do usuário). */
  score: number;
  title: string;
  description: string;
  author: string;
  posted: string;
  tag: string;
  comments: number;
  endsIn: string;
  votes: number;
  status: VoteStatus;
  statusTone: WorkTone;
  /** Voto inicial do usuário (o tema marca duas linhas com ✓✓). */
  userVote: UserVote;
};

export const VOTE_SORT_OPTIONS = ["Latest", "Popular", "Low Votes", "High Votes"] as const;
export const VOTE_STATUS_OPTIONS = ["Voted", "Not Voted", "Pending", "Disqualified"] as const;

export const VOTE_TOPICS: readonly VoteTopic[] = [
  { id: "vote-1", score: 35, title: "Should remote work be a permanent option for all employees?", description: "Remote work has seen a massive rise in popularity since 2020. This vote explores whether it should remain a flexible option moving forward.", author: "Iris Duarte", posted: "Jan 12, 2025", tag: "Workplace", comments: 89, endsIn: "5 days", votes: 1284, status: "Closed", statusTone: "warning", userVote: null },
  { id: "vote-2", score: 52, title: "Should companies implement a 4-day workweek?", description: "As work-life balance becomes a higher priority, many advocate for a shorter workweek to improve productivity and employee well-being.", author: "Davi Duarte", posted: "Feb 1, 2025", tag: "Productivity", comments: 54, endsIn: "4 days", votes: 985, status: "Open", statusTone: "success", userVote: "up" },
  { id: "vote-3", score: 78, title: "Should AI be part of everyday business operations?", description: "As AI becomes more accessible, businesses are debating its integration into daily operations for tasks like customer support and analysis.", author: "Sergio Pacheco", posted: "Mar 3, 2025", tag: "Technology", comments: 112, endsIn: "2 days", votes: 1140, status: "Open", statusTone: "success", userVote: null },
  { id: "vote-4", score: 21, title: "Should companies go fully remote?", description: "With the success of remote setups, some argue that physical offices are no longer necessary. Others miss in-person collaboration.", author: "Maya Leal", posted: "Jan 28, 2025", tag: "Remote", comments: 40, endsIn: "3 days", votes: 800, status: "Closed", statusTone: "warning", userVote: null },
  { id: "vote-5", score: 96, title: "Is a degree still essential in tech hiring?", description: "Many argue that skills matter more than formal education in today’s tech industry. Should degrees still be a hiring requirement?", author: "Eli Pacheco", posted: "Jan 10, 2025", tag: "Career", comments: 87, endsIn: "1 day", votes: 1004, status: "Open", statusTone: "success", userVote: null },
  { id: "vote-6", score: 40, title: "Should meetings be reduced to increase efficiency?", description: "Teams spend hours in meetings weekly. Is cutting down on them the secret to improved focus and output?", author: "Rachel Lee", posted: "Feb 5, 2025", tag: "Efficiency", comments: 33, endsIn: "6 days", votes: 728, status: "Ending Soon", statusTone: "info", userVote: "down" },
  { id: "vote-7", score: 65, title: "Is hybrid work the best model moving forward?", description: "Hybrid setups offer flexibility and collaboration—but do they satisfy everyone? Let’s vote on the future of work.", author: "Harvey Nash", posted: "Jan 18, 2025", tag: "Hybrid", comments: 61, endsIn: "2 days", votes: 887, status: "Closed", statusTone: "warning", userVote: null },
];
