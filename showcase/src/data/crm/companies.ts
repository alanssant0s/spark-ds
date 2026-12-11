import type { BrandKey } from "./types";

export type CompanyTicker = { symbol: string; exchange: string };

export type Company = {
  id: string;
  name: string;
  brand: BrandKey;
  /** Domínio sem protocolo, ex.: "www.amazon.com". */
  website: string;
  location: string;
  industry: string;
  founded: string;
  description: string;
  employees: string;
  revenue: string;
  ceo: string;
  ticker: CompanyTicker;
  /** Estrelas preenchidas, 0 a 5. */
  rating: number;
};

export const COMPANY_LOCATIONS: readonly string[] = ["USA", "Canada", "Germany", "India", "United Kingdom"];
export const COMPANY_CATEGORIES: readonly string[] = ["Tech", "Finance", "eCommerce", "Healthcare", "Automotive"];

export const COMPANIES: Company[] = [
  { id: "company-01", name: "Amazon Inc.", brand: "amazon", website: "www.amazon.com", location: "Seattle, WA", industry: "eCommerce", founded: "1994", description: "Amazon.com, Inc. is an American multinational technology company focusing on e-commerce, cloud computing, digital streaming, and artificial intelligence. It's one of the Big Five tech companies alongside Google, Apple, Microsoft, and Meta.", employees: "1.5M+", revenue: "$514B", ceo: "Helena Leal", ticker: { symbol: "AMZN", exchange: "Nasdaq" }, rating: 4 },
  { id: "company-02", name: "Apple Inc.", brand: "apple", website: "www.apple.com", location: "Cupertino, CA", industry: "Technology", founded: "1976", description: "Apple Inc. is an American multinational technology company that designs, develops, and sells consumer electronics, software, and online services. It's one of the Big Five tech companies alongside Google, Amazon, Microsoft, and Meta.", employees: "164K+", revenue: "$394B", ceo: "Tim Cook", ticker: { symbol: "AAPL", exchange: "Nasdaq" }, rating: 4 },
  { id: "company-03", name: "Starbucks Corporation", brand: "starbucks", website: "www.starbucks.com", location: "Seattle, WA", industry: "Coffeehouse", founded: "1971", description: "Starbucks Corporation is an American multinational chain of coffeehouses and roastery reserves. It's the world's largest coffeehouse chain and a premier roaster and retailer of specialty coffee.", employees: "400K+", revenue: "$36B", ceo: "Laxman Narasimhan", ticker: { symbol: "SBUX", exchange: "Nasdaq" }, rating: 4 },
  { id: "company-04", name: "Meta Platforms, Inc.", brand: "meta", website: "www.meta.com", location: "Menlo Park, CA", industry: "Social Media", founded: "2004", description: "Meta Platforms, Inc. is an American multinational technology conglomerate. It owns Facebook, Instagram, WhatsApp, and Quest VR products, focusing on social networking, virtual reality, and the metaverse.", employees: "66K+", revenue: "$134B", ceo: "M. Zuckerberg", ticker: { symbol: "META", exchange: "Nasdaq" }, rating: 4 },
  { id: "company-05", name: "Spotify Technology S.A.", brand: "spotify", website: "www.spotify.com", location: "Stockholm, Sweden", industry: "Music Streaming", founded: "2006", description: "Spotify Technology S.A. is a Swedish audio streaming and media services provider. It's one of the world's largest music streaming service providers with millions of active users worldwide.", employees: "8.9K+", revenue: "$13B", ceo: "Miguel Farias", ticker: { symbol: "SPOT", exchange: "NYSE" }, rating: 4 },
  { id: "company-06", name: "Google LLC", brand: "google", website: "www.google.com", location: "Mountain View, CA", industry: "Technology", founded: "1998", description: "Google LLC is an American multinational technology company focusing on search, online advertising, cloud computing, and artificial intelligence. It is a subsidiary of Alphabet Inc.", employees: "182K+", revenue: "$307B", ceo: "Sundar Pichai", ticker: { symbol: "GOOGL", exchange: "Nasdaq" }, rating: 4 },
  { id: "company-07", name: "Airbnb, Inc.", brand: "airbnb", website: "www.airbnb.com", location: "San Francisco, CA", industry: "Travel & Hospitality", founded: "2008", description: "Airbnb, Inc. is an American company operating an online marketplace for short-term homestays and experiences. It connects hosts with travelers looking for accommodations worldwide.", employees: "6K+", revenue: "$9.9B", ceo: "Ines Duarte", ticker: { symbol: "ABNB", exchange: "Nasdaq" }, rating: 4 },
  { id: "company-08", name: "Shell plc", brand: "shell", website: "www.shell.com", location: "London, UK", industry: "Energy & Oil", founded: "1907", description: "Shell plc is a British multinational oil and gas company. It is one of the largest energy companies in the world, involved in oil, natural gas, and renewable energy development.", employees: "90K+", revenue: "$381B", ceo: "Wael Sawan", ticker: { symbol: "SHEL", exchange: "NYSE" }, rating: 4 },
  { id: "company-09", name: "Asana, Inc.", brand: "asana", website: "www.asana.com", location: "San Francisco, CA", industry: "Work Management", founded: "2008", description: "Asana, Inc. is an American software company that provides a work management platform for teams to organize, track, and manage their work. It's widely used for task, project, and workflow management.", employees: "1.7K+", revenue: "$652M", ceo: "D. Moskovitz", ticker: { symbol: "ASAN", exchange: "NYSE" }, rating: 4 },
];
