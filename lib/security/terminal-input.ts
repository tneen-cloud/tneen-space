/**
 * Terminal / demo input hardening — defense in depth.
 * React text nodes escape HTML; this layer limits abuse (DoS, confusing output, protocol tricks).
 */

export const MAX_TERMINAL_INPUT_CHARS = 512;
export const MAX_TARGET_CHARS = 253;

const CTRL_CHARS = /[\u0000-\u001F\u007F]/g;

/** Labels: letters, digits, hyphen; dots separate labels; no leading/trailing dots or hyphens per label. */
const HOSTNAME_LIKE =
  /^(?=.{1,253}$)(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)*[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i;

/** Strip control characters and trim; cap length (use on submit). */
export function sanitizeTerminalLine(raw: string, max = MAX_TERMINAL_INPUT_CHARS): string {
  return raw.replace(CTRL_CHARS, "").trim().slice(0, max);
}

/** Live input: no trim (preserves spaces while typing); strips NUL etc. */
export function stripControlCharsAndTruncate(raw: string, max = MAX_TERMINAL_INPUT_CHARS): string {
  return raw.replace(CTRL_CHARS, "").slice(0, max);
}

/**
 * Allow only safe target tokens for the demo (hostname-like).
 * Rejects URLs, schemes, spaces, and path traversal patterns.
 */
export function sanitizeAgentTarget(raw: string): string {
  const cleaned = sanitizeTerminalLine(raw, MAX_TARGET_CHARS)
    .replace(/\s+/g, "")
    .toLowerCase();

  if (!cleaned) return "tneen.space";

  if (/^(https?|file|javascript|data|vbscript):/i.test(cleaned)) {
    return "tneen.space";
  }
  if (cleaned.includes("://") || cleaned.includes("@") || cleaned.includes("/") || cleaned.includes("\\")) {
    return "tneen.space";
  }
  if (cleaned.includes("..")) {
    return "tneen.space";
  }

  if (!HOSTNAME_LIKE.test(cleaned)) {
    return "tneen.space";
  }

  return cleaned.slice(0, MAX_TARGET_CHARS);
}

/** Safe echo of user command token for error messages. */
export function sanitizeCommandToken(cmd: string): string {
  return sanitizeTerminalLine(cmd, 64).replace(/[^a-z0-9_-]/gi, "") || "unknown";
}
