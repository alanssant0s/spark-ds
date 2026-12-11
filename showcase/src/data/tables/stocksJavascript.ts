/** Linha do array JavaScript da página "Javascript Source" (a primeira linha do original repete os cabeçalhos). */
export interface JavascriptSourceRow {
  company: string;
  symbol: string;
  price: string;
  change: string;
  volume: string;
  marketCap: string;
  rating: string;
  status: string;
}

export const JAVASCRIPT_SOURCE_ROWS: readonly JavascriptSourceRow[] = [
  { company: "Company", symbol: "Symbol", price: "Price", change: "Change", volume: "Volume", marketCap: "Market Cap", rating: "Rating", status: "Status" },
  { company: "Apple Inc.", symbol: "AAPL", price: "174.55", change: "+0.82%", volume: "75214350", marketCap: "2.80T", rating: "Buy", status: "Bullish" },
  { company: "Microsoft Corporation", symbol: "MSFT", price: "315.50", change: "-0.14%", volume: "23412340", marketCap: "2.45T", rating: "Buy", status: "Bullish" },
  { company: "Alphabet Inc.", symbol: "GOOGL", price: "130.25", change: "+1.23%", volume: "18452123", marketCap: "1.72T", rating: "Hold", status: "Bullish" },
  { company: "Amazon.com Inc.", symbol: "AMZN", price: "120.10", change: "+0.94%", volume: "31232145", marketCap: "1.55T", rating: "Buy", status: "Bullish" },
  { company: "Tesla Inc.", symbol: "TSLA", price: "680.75", change: "-2.10%", volume: "28954320", marketCap: "800B", rating: "Sell", status: "Bearish" },
  { company: "NVIDIA Corporation", symbol: "NVDA", price: "425.60", change: "+1.80%", volume: "19843210", marketCap: "1.10T", rating: "Buy", status: "Bullish" },
  { company: "Meta Platforms Inc.", symbol: "META", price: "240.45", change: "-0.75%", volume: "16543250", marketCap: "700B", rating: "Hold", status: "Neutral" },
  { company: "Berkshire Hathaway Inc.", symbol: "BRK.A", price: "520000.00", change: "+0.35%", volume: "85000", marketCap: "850B", rating: "Buy", status: "Bullish" },
  { company: "Johnson & Johnson", symbol: "JNJ", price: "162.30", change: "-0.25%", volume: "7243120", marketCap: "450B", rating: "Hold", status: "Neutral" },
  { company: "JPMorgan Chase & Co.", symbol: "JPM", price: "145.80", change: "+0.60%", volume: "9823140", marketCap: "450B", rating: "Buy", status: "Bullish" },
  { company: "Visa Inc.", symbol: "V", price: "235.50", change: "+0.25%", volume: "5432123", marketCap: "500B", rating: "Buy", status: "Bullish" },
  { company: "UnitedHealth Group", symbol: "UNH", price: "510.75", change: "-0.40%", volume: "4321120", marketCap: "470B", rating: "Hold", status: "Neutral" },
  { company: "Procter & Gamble Co.", symbol: "PG", price: "155.30", change: "+0.10%", volume: "3210000", marketCap: "370B", rating: "Hold", status: "Neutral" },
  { company: "Mastercard Incorporated", symbol: "MA", price: "380.25", change: "+1.05%", volume: "5123120", marketCap: "420B", rating: "Buy", status: "Bullish" },
  { company: "Pfizer Inc.", symbol: "PFE", price: "39.10", change: "-0.80%", volume: "10243120", marketCap: "220B", rating: "Hold", status: "Neutral" },
  { company: "Walmart Inc.", symbol: "WMT", price: "148.90", change: "+0.30%", volume: "6523120", marketCap: "400B", rating: "Buy", status: "Bullish" },
  { company: "Bank of America Corporation", symbol: "BAC", price: "28.45", change: "-0.15%", volume: "18923140", marketCap: "270B", rating: "Hold", status: "Neutral" },
  { company: "Home Depot Inc.", symbol: "HD", price: "325.75", change: "+0.50%", volume: "4321450", marketCap: "350B", rating: "Buy", status: "Bullish" },
  { company: "Chevron Corporation", symbol: "CVX", price: "158.60", change: "-0.90%", volume: "7543120", marketCap: "300B", rating: "Hold", status: "Neutral" },
  { company: "The Walt Disney Company", symbol: "DIS", price: "98.75", change: "+0.65%", volume: "8321450", marketCap: "180B", rating: "Hold", status: "Neutral" },
  { company: "Intel Corporation", symbol: "INTC", price: "32.50", change: "+1.20%", volume: "43211450", marketCap: "150B", rating: "Hold", status: "Neutral" },
  { company: "Cisco Systems Inc.", symbol: "CSCO", price: "48.10", change: "-0.50%", volume: "14523120", marketCap: "200B", rating: "Hold", status: "Neutral" },
  { company: "Comcast Corporation", symbol: "CMCSA", price: "42.30", change: "+0.75%", volume: "9321450", marketCap: "180B", rating: "Hold", status: "Neutral" },
  { company: "Coca-Cola Company", symbol: "KO", price: "62.45", change: "+0.20%", volume: "8452310", marketCap: "270B", rating: "Hold", status: "Neutral" },
  { company: "PepsiCo Inc.", symbol: "PEP", price: "180.30", change: "+0.40%", volume: "6321540", marketCap: "250B", rating: "Hold", status: "Neutral" },
  { company: "McDonald’s Corporation", symbol: "MCD", price: "290.75", change: "+0.50%", volume: "5214300", marketCap: "210B", rating: "Buy", status: "Bullish" },
  { company: "AbbVie Inc.", symbol: "ABBV", price: "152.10", change: "-0.20%", volume: "4123150", marketCap: "270B", rating: "Hold", status: "Neutral" },
  { company: "Adobe Inc.", symbol: "ADBE", price: "515.60", change: "+1.10%", volume: "3214320", marketCap: "240B", rating: "Buy", status: "Bullish" },
  { company: "Salesforce Inc.", symbol: "CRM", price: "220.45", change: "+0.90%", volume: "4325120", marketCap: "210B", rating: "Buy", status: "Bullish" },
  { company: "Netflix Inc.", symbol: "NFLX", price: "450.30", change: "+2.00%", volume: "6321540", marketCap: "200B", rating: "Buy", status: "Bullish" },
  { company: "Broadcom Inc.", symbol: "AVGO", price: "880.75", change: "+1.50%", volume: "1987450", marketCap: "400B", rating: "Buy", status: "Bullish" },
  { company: "Costco Wholesale Corporation", symbol: "COST", price: "680.40", change: "+0.80%", volume: "3214300", marketCap: "300B", rating: "Buy", status: "Bullish" },
  { company: "AT&T Inc.", symbol: "T", price: "16.45", change: "-0.25%", volume: "41235400", marketCap: "120B", rating: "Hold", status: "Neutral" },
  { company: "Verizon Communications Inc.", symbol: "VZ", price: "36.30", change: "-0.15%", volume: "28974500", marketCap: "150B", rating: "Hold", status: "Neutral" },
  { company: "Qualcomm Incorporated", symbol: "QCOM", price: "140.50", change: "+1.30%", volume: "11234500", marketCap: "180B", rating: "Buy", status: "Bullish" },
  { company: "Texas Instruments Inc.", symbol: "TXN", price: "170.60", change: "+0.55%", volume: "6234500", marketCap: "160B", rating: "Hold", status: "Neutral" },
  { company: "Amgen Inc.", symbol: "AMGN", price: "255.30", change: "-0.10%", volume: "5213000", marketCap: "140B", rating: "Hold", status: "Neutral" },
  { company: "Oracle Corporation", symbol: "ORCL", price: "105.20", change: "+1.10%", volume: "7432500", marketCap: "300B", rating: "Buy", status: "Bullish" },
  { company: "Union Pacific Corporation", symbol: "UNP", price: "225.60", change: "+0.75%", volume: "4321200", marketCap: "140B", rating: "Buy", status: "Bullish" },
  { company: "Honeywell International Inc.", symbol: "HON", price: "210.30", change: "+0.20%", volume: "3124500", marketCap: "150B", rating: "Hold", status: "Neutral" },
  { company: "Boeing Company", symbol: "BA", price: "215.40", change: "-0.60%", volume: "6321000", marketCap: "130B", rating: "Hold", status: "Neutral" },
  { company: "Goldman Sachs Group Inc.", symbol: "GS", price: "360.50", change: "+0.80%", volume: "1984500", marketCap: "120B", rating: "Buy", status: "Bullish" },
  { company: "3M Company", symbol: "MMM", price: "95.30", change: "-0.50%", volume: "5234100", marketCap: "50B", rating: "Hold", status: "Neutral" },
  { company: "Lockheed Martin Corporation", symbol: "LMT", price: "465.20", change: "+0.40%", volume: "1542300", marketCap: "120B", rating: "Hold", status: "Neutral" },
  { company: "Caterpillar Inc.", symbol: "CAT", price: "240.60", change: "+1.20%", volume: "4321000", marketCap: "130B", rating: "Buy", status: "Bullish" },
  { company: "Starbucks Corporation", symbol: "SBUX", price: "100.10", change: "+0.15%", volume: "7231500", marketCap: "115B", rating: "Hold", status: "Neutral" },
  { company: "General Electric Company", symbol: "GE", price: "110.45", change: "+0.60%", volume: "8213000", marketCap: "120B", rating: "Buy", status: "Bullish" },
  { company: "American Express Company", symbol: "AXP", price: "185.30", change: "+0.80%", volume: "3124500", marketCap: "140B", rating: "Buy", status: "Bullish" },
];
