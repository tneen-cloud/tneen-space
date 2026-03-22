import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import {
  SECURITY_HEADER_ENTRIES,
  HSTS_HEADER,
  buildContentSecurityPolicyProduction,
} from "@/lib/security/headers";

/**
 * Global security headers on every matched response.
 * CSP is production-only so `next dev` (HMR) is not blocked.
 */
export function middleware(_request: NextRequest) {
  const res = NextResponse.next();

  for (const { key, value } of SECURITY_HEADER_ENTRIES) {
    res.headers.set(key, value);
  }

  if (process.env.NODE_ENV === "production") {
    res.headers.set(HSTS_HEADER.key, HSTS_HEADER.value);
    res.headers.set("Content-Security-Policy", buildContentSecurityPolicyProduction());
  }

  return res;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
