/**
 * Tiny nanoid-like ID generator (no external dep beyond crypto).
 * Produces a 10-char URL-safe random string.
 */
export function nanoid(size = 10): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  const bytes = crypto.getRandomValues(new Uint8Array(size));
  return Array.from(bytes, (b) => chars[b % chars.length]).join('');
}
