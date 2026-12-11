const USD = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

export function formatPrice(price: number): string {
  return USD.format(price);
}

/** "18 Apr, 2025". */
export function formatPublishedDate(iso: string): string {
  const date = new Date(iso);
  const dayMonth = date.toLocaleDateString("en-GB", { day: "numeric", month: "short" });
  return `${dayMonth}, ${date.getFullYear()}`;
}

/** "12:24 PM". */
export function formatPublishedTime(iso: string): string {
  return new Date(iso).toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });
}
