/**
 * Shared security header definitions for next.config.mjs (Node) and documentation.
 * Keep in sync with middleware / config.
 */

export const SECURITY_HEADER_ENTRIES = [
  { key: "X-DNS-Prefetch-Control", value: "on" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Permitted-Cross-Domain-Policies", value: "none" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value:
      "camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()",
  },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "Cross-Origin-Resource-Policy", value: "same-origin" },
] as const;

/** HSTS — only send over HTTPS in production deployments. */
export const HSTS_HEADER = {
  key: "Strict-Transport-Security",
  value: "max-age=63072000; includeSubDomains; preload",
} as const;

/**
 * Production CSP — Next.js App Router + Tailwind + Framer Motion (inline styles).
 * Fonts via `next/font` (self-hosted) — no third-party font origins.
 *
 * Note: `unsafe-eval` is required by some Next.js runtime paths; track upstream and
 * migrate to strict `script-src` + nonces when the framework fully supports it.
 * @see https://nextjs.org/docs/app/building-your-application/configuring/content-security-policy
 */
export function buildContentSecurityPolicyProduction(): string {
  const directives = [
    "default-src 'self'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    "object-src 'none'",
    "script-src 'self' 'unsafe-inline' 'unsafe-eval'",
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob:",
    "font-src 'self'",
    "connect-src 'self'",
    "upgrade-insecure-requests",
  ];
  return directives.join("; ");
}

/** Stricter target — enable after verifying `next build && next start` with your Next version. */
export function buildContentSecurityPolicyStrict(): string {
  const directives = [
    "default-src 'self'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    "object-src 'none'",
    "script-src 'self' 'unsafe-inline'",
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob:",
    "font-src 'self'",
    "connect-src 'self'",
    "upgrade-insecure-requests",
  ];
  return directives.join("; ");
}
