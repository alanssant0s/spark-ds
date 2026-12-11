import type { DateTimeLabel, Person } from "./types";

export type ReviewStatus = "Published" | "Pending";

export type ReviewRow = {
  id: string;
  product: string;
  reviewer: Person;
  rating: number;
  title: string;
  quote: string;
  posted: DateTimeLabel;
  status: ReviewStatus;
};

export const REVIEWS: ReviewRow[] = [
  { id: "r-1", product: "Navy Over-Ear Headphones", reviewer: { name: "Denis Moura", email: "denis.moura@digitalshop.com" }, rating: 5, title: "Great product, would buy again!", quote: "The headphones are light, and the sound stays clear at a low volume.", posted: { date: "22 Apr, 2025", time: "04:10 PM" }, status: "Published" },
  { id: "r-2", product: "Slate Water Bottle", reviewer: { name: "Yara Moura", email: "yara.moura@healthstore.com" }, rating: 4, title: "Decent, but overpriced", quote: "It does the job, but I feel like it's a little expensive for what it offers.", posted: { date: "23 Apr, 2025", time: "02:20 PM" }, status: "Pending" },
  { id: "r-3", product: "Articulated Desk Lamp", reviewer: { name: "Paulo Neri", email: "paulo.neri@homesupplies.com" }, rating: 5, title: "Amazing quality!", quote: "The arm reaches across the desk, and the shade keeps the light off the screen.", posted: { date: "24 Apr, 2025", time: "09:15 AM" }, status: "Published" },
  { id: "r-4", product: "White Leather Sneaker", reviewer: { name: "Kael Neri", email: "kael.neri@mobileshop.com" }, rating: 5, title: "Perfect phone, highly recommended!", quote: "The leather is soft and the sole stays quiet on a hard floor.", posted: { date: "25 Apr, 2025", time: "11:30 AM" }, status: "Published" },
  { id: "r-5", product: "Ice Dial Steel Watch", reviewer: { name: "Nina Moura", email: "nina.moura@gamestore.com" }, rating: 4, title: "Great for gaming but heavy", quote: "The case is light and the pale dial is easy to read.", posted: { date: "26 Apr, 2025", time: "10:00 AM" }, status: "Pending" },
];

export const REVIEW_SUMMARY = {
  average: "4.92",
  basedOn: "Based on 245 verified reviews",
  caption: "Feedback collected from real customers who purchased our templates",
  recent: "+12 new this week",
  breakdown: [
    { stars: 5, count: 128, percent: 85 },
    { stars: 4, count: 37, percent: 10 },
    { stars: 3, count: 15, percent: 3 },
    { stars: 2, count: 7, percent: 1 },
    { stars: 1, count: 2, percent: 1 },
  ],
} as const;

export const REVIEW_STATUS_FILTERS = ["All", "Pending", "Approved", "Disabled"] as const;

/** Avaliações por dia nos últimos 30 dias (gráfico de área do resumo). */
export const REVIEWS_LAST_30_DAYS: readonly number[] = [5, 8, 6, 7, 10, 12, 9, 14, 11, 15, 17, 19, 14, 13, 16, 18, 22, 20, 19, 17, 15, 18, 20, 23, 21, 22, 24, 26, 25, 28];
