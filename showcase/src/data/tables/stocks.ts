/** Sentimento exibido como badge na coluna Status. */
export type StockStatus = "Bullish" | "Bearish";

/** Linha de ações exibida nas páginas DataTables (valores já formatados, como no original). */
export interface StockRow {
  company: string;
  symbol: string;
  price: string;
  change: string;
  volume: string;
  marketCap: string;
  rating: string;
  status: StockStatus;
}

export const STOCK_ROWS: readonly StockRow[] = [
  { company: "Apple Inc.", symbol: "AAPL", price: "$2109.53", change: "-0.42%", volume: "48,374,838", marketCap: "$53.59B", rating: "4.7 ★", status: "Bearish" },
  { company: "Microsoft Corp.", symbol: "MSFT", price: "$450.98", change: "-2.04%", volume: "26,604,335", marketCap: "$927.77B", rating: "3.8 ★", status: "Bearish" },
  { company: "Alphabet Inc.", symbol: "GOOGL", price: "$2803.77", change: "+0.68%", volume: "22,545,332", marketCap: "$1.88T", rating: "4.6 ★", status: "Bullish" },
  { company: "Amazon.com Inc.", symbol: "AMZN", price: "$3470.79", change: "+1.34%", volume: "32,548,923", marketCap: "$1.75T", rating: "4.3 ★", status: "Bullish" },
  { company: "Meta Platforms", symbol: "META", price: "$395.68", change: "-0.76%", volume: "21,134,438", marketCap: "$1.06T", rating: "4.2 ★", status: "Bearish" },
  { company: "Tesla Inc.", symbol: "TSLA", price: "$1034.48", change: "+2.04%", volume: "18,622,988", marketCap: "$1.08T", rating: "5.0 ★", status: "Bullish" },
  { company: "NVIDIA Corp.", symbol: "NVDA", price: "$288.63", change: "+3.12%", volume: "27,014,934", marketCap: "$710.89B", rating: "4.8 ★", status: "Bullish" },
  { company: "JPMorgan Chase", symbol: "JPM", price: "$158.47", change: "-0.23%", volume: "13,523,487", marketCap: "$464.93B", rating: "3.9 ★", status: "Bearish" },
  { company: "Johnson & Johnson", symbol: "JNJ", price: "$174.89", change: "+0.45%", volume: "12,789,456", marketCap: "$457.43B", rating: "4.1 ★", status: "Bullish" },
  { company: "Visa Inc.", symbol: "V", price: "$226.44", change: "+0.19%", volume: "17,532,998", marketCap: "$472.35B", rating: "4.7 ★", status: "Bullish" },
  { company: "Walmart Inc.", symbol: "WMT", price: "$150.76", change: "+0.55%", volume: "14,888,342", marketCap: "$421.57B", rating: "3.9 ★", status: "Bullish" },
  { company: "Procter & Gamble", symbol: "PG", price: "$136.44", change: "-0.21%", volume: "9,563,721", marketCap: "$338.56B", rating: "4.5 ★", status: "Bearish" },
  { company: "UnitedHealth Group", symbol: "UNH", price: "$438.57", change: "+1.34%", volume: "7,903,765", marketCap: "$385.26B", rating: "4.4 ★", status: "Bullish" },
  { company: "Home Depot", symbol: "HD", price: "$340.78", change: "+0.23%", volume: "10,245,120", marketCap: "$283.74B", rating: "4.2 ★", status: "Bullish" },
  { company: "Mastercard Inc.", symbol: "MA", price: "$392.90", change: "-1.01%", volume: "8,431,999", marketCap: "$390.87B", rating: "4.3 ★", status: "Bearish" },
  { company: "Pfizer Inc.", symbol: "PFE", price: "$45.22", change: "+2.07%", volume: "15,345,324", marketCap: "$252.53B", rating: "4.0 ★", status: "Bullish" },
  { company: "Intel Corp.", symbol: "INTC", price: "$54.83", change: "-0.72%", volume: "18,442,560", marketCap: "$224.67B", rating: "3.7 ★", status: "Bearish" },
  { company: "Coca-Cola Co.", symbol: "KO", price: "$59.63", change: "+0.11%", volume: "19,870,902", marketCap: "$255.45B", rating: "4.4 ★", status: "Bullish" },
  { company: "Disney", symbol: "DIS", price: "$179.56", change: "-0.93%", volume: "8,502,109", marketCap: "$328.72B", rating: "3.9 ★", status: "Bearish" },
  { company: "Cisco Systems", symbol: "CSCO", price: "$54.12", change: "+0.88%", volume: "14,730,222", marketCap: "$233.78B", rating: "4.3 ★", status: "Bullish" },
  { company: "PepsiCo Inc.", symbol: "PEP", price: "$155.68", change: "+0.75%", volume: "6,578,987", marketCap: "$215.58B", rating: "4.2 ★", status: "Bullish" },
  { company: "Verizon Communications", symbol: "VZ", price: "$50.74", change: "-0.67%", volume: "16,346,523", marketCap: "$205.38B", rating: "3.8 ★", status: "Bearish" },
  { company: "AT&T Inc.", symbol: "T", price: "$22.51", change: "+1.22%", volume: "27,528,906", marketCap: "$161.83B", rating: "4.0 ★", status: "Bullish" },
  { company: "AbbVie Inc.", symbol: "ABBV", price: "$148.13", change: "+1.15%", volume: "9,582,210", marketCap: "$259.78B", rating: "4.5 ★", status: "Bullish" },
  { company: "Merck & Co.", symbol: "MRK", price: "$85.27", change: "-0.31%", volume: "11,402,899", marketCap: "$217.74B", rating: "4.4 ★", status: "Bearish" },
  { company: "Lockheed Martin", symbol: "LMT", price: "$385.12", change: "+0.68%", volume: "3,251,432", marketCap: "$105.02B", rating: "4.8 ★", status: "Bullish" },
  { company: "3M Company", symbol: "MMM", price: "$178.36", change: "-0.14%", volume: "5,643,980", marketCap: "$106.95B", rating: "4.2 ★", status: "Bearish" },
  { company: "American Express", symbol: "AXP", price: "$160.95", change: "+0.88%", volume: "7,125,347", marketCap: "$146.57B", rating: "4.4 ★", status: "Bullish" },
  { company: "McDonald's Corp.", symbol: "MCD", price: "$258.68", change: "+0.45%", volume: "10,023,576", marketCap: "$194.35B", rating: "4.6 ★", status: "Bullish" },
  { company: "ExxonMobil", symbol: "XOM", price: "$62.32", change: "+0.12%", volume: "15,658,723", marketCap: "$264.59B", rating: "4.0 ★", status: "Bullish" },
  { company: "Chevron Corp.", symbol: "CVX", price: "$172.94", change: "-0.11%", volume: "8,203,474", marketCap: "$318.75B", rating: "4.5 ★", status: "Bearish" },
  { company: "Colgate-Palmolive", symbol: "CL", price: "$78.92", change: "+0.27%", volume: "10,298,121", marketCap: "$67.95B", rating: "4.1 ★", status: "Bullish" },
  { company: "Abbott Laboratories", symbol: "ABT", price: "$119.93", change: "+0.51%", volume: "7,287,634", marketCap: "$209.33B", rating: "4.6 ★", status: "Bullish" },
  { company: "NextEra Energy", symbol: "NEE", price: "$74.31", change: "-0.76%", volume: "8,146,257", marketCap: "$151.48B", rating: "4.3 ★", status: "Bearish" },
  { company: "Danaher Corporation", symbol: "DHR", price: "$256.12", change: "+1.20%", volume: "6,241,544", marketCap: "$186.57B", rating: "4.7 ★", status: "Bullish" },
  { company: "Raytheon Technologies", symbol: "RTX", price: "$89.45", change: "+0.81%", volume: "10,123,556", marketCap: "$133.83B", rating: "4.4 ★", status: "Bullish" },
  { company: "Intel Corp.", symbol: "INTC", price: "$45.13", change: "-0.98%", volume: "14,015,888", marketCap: "$185.77B", rating: "3.7 ★", status: "Bearish" },
  { company: "Target Corp.", symbol: "TGT", price: "$252.12", change: "+0.45%", volume: "7,412,658", marketCap: "$132.18B", rating: "4.2 ★", status: "Bullish" },
  { company: "AbbVie", symbol: "ABBV", price: "$142.83", change: "+1.19%", volume: "9,725,439", marketCap: "$246.68B", rating: "4.4 ★", status: "Bullish" },
  { company: "Philip Morris", symbol: "PM", price: "$98.21", change: "+0.35%", volume: "10,653,122", marketCap: "$157.56B", rating: "4.3 ★", status: "Bullish" },
  { company: "General Dynamics", symbol: "GD", price: "$220.57", change: "+0.78%", volume: "6,232,367", marketCap: "$75.99B", rating: "4.6 ★", status: "Bullish" },
  { company: "Johnson & Johnson", symbol: "JNJ", price: "$175.98", change: "+1.02%", volume: "9,124,487", marketCap: "$461.98B", rating: "4.8 ★", status: "Bullish" },
  { company: "Biogen Inc.", symbol: "BIIB", price: "$273.62", change: "-0.56%", volume: "5,890,444", marketCap: "$41.88B", rating: "4.0 ★", status: "Bearish" },
  { company: "Uber Technologies", symbol: "UBER", price: "$51.26", change: "+0.18%", volume: "11,298,673", marketCap: "$87.89B", rating: "4.3 ★", status: "Bullish" },
];

/** Primeiros N registros, usados pelas páginas com tabelas menores (select, scroll, rows-add). */
export function takeStocks(count: number): readonly StockRow[] {
  return STOCK_ROWS.slice(0, count);
}
