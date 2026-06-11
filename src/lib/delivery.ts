/** Cookie name used to remember that a visitor unlocked a protected link. */
export function deliveryCookieName(linkId: string): string {
  return `dl_${linkId}`;
}
