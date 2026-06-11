/** Format a minor-unit (cents) amount as currency. */
export function formatCurrency(cents: number, currency = "USD"): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
  }).format(cents / 100);
}

/** Parse a currency string ("1,200.50") into integer cents. */
export function parseAmountToCents(value: string): number {
  const normalized = value.replace(/[^0-9.]/g, "");
  const amount = Number.parseFloat(normalized);
  if (Number.isNaN(amount)) return 0;
  return Math.round(amount * 100);
}

export function formatDate(date?: Date | string | null): string {
  if (!date) return "—";
  return new Intl.DateTimeFormat("en-US", { dateStyle: "medium" }).format(
    new Date(date),
  );
}

/** YYYY-MM-DD for <input type="date"> default values. */
export function toDateInput(date?: Date | string | null): string {
  if (!date) return "";
  return new Date(date).toISOString().slice(0, 10);
}
