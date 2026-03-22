/**
 * Validates external URLs before rendering in <a href>.
 * Blocks javascript:, data:, and other non-https schemes.
 */

const ALLOWED_PROTOCOLS = new Set(["https:"]);

export function isSafeExternalHttpsUrl(href: string): boolean {
  try {
    const u = new URL(href);
    return ALLOWED_PROTOCOLS.has(u.protocol);
  } catch {
    return false;
  }
}

/** Returns normalized https URL or null if unsafe / invalid. */
export function parseSafeExternalUrl(href: string): string | null {
  const trimmed = href.trim();
  if (!trimmed) return null;
  try {
    const u = new URL(trimmed);
    if (!ALLOWED_PROTOCOLS.has(u.protocol)) return null;
    // Disallow credentials in links we render
    if (u.username || u.password) return null;
    return u.toString();
  } catch {
    return null;
  }
}
