import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Shield } from "lucide-react";

export const metadata: Metadata = {
  title: "Security — TNEEN.SPACE",
  description:
    "How we secure the TNEEN.SPACE web application: headers, CSP, input validation, and responsible disclosure.",
  robots: { index: true, follow: true },
};

const CHECKLIST = [
  "HTTP security headers applied via Next.js middleware (production).",
  "Content-Security-Policy restricts default-src; scripts and styles limited to same-origin with required Next.js inline allowances.",
  "HSTS enabled in production builds behind HTTPS.",
  "X-Frame-Options: DENY — clickjacking resistance.",
  "Cross-Origin-Opener-Policy & Cross-Origin-Resource-Policy: same-origin.",
  "Referrer-Policy: strict-origin-when-cross-origin.",
  "Permissions-Policy disables sensitive browser features by default.",
  "No dangerouslySetInnerHTML or document.write in application code.",
  "User-facing strings rendered as React text; external links validated as https only.",
  "Terminal / demo inputs: control-character stripping, max length, hostname validation for targets.",
  "Dependencies audited regularly; lockfile committed.",
];

export default function SecurityPage() {
  return (
    <div className="min-h-screen bg-[#050505] text-[#e0f7ff]">
      <header className="border-b border-[rgba(0,240,255,0.08)] px-6 lg:px-12 py-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-[10px] font-mono tracking-widest text-[#4a7a8a] hover:text-[#00F0FF] uppercase"
        >
          <ArrowLeft className="w-3 h-3" />
          Back to home
        </Link>
      </header>

      <main className="max-w-3xl mx-auto px-6 lg:px-12 py-16">
        <div className="flex items-center gap-3 mb-8">
          <Shield className="w-8 h-8 text-[#00F0FF]" style={{ filter: "drop-shadow(0 0 8px #00F0FF)" }} />
          <h1 className="font-display text-2xl font-black tracking-wide text-white">Security overview</h1>
        </div>

        <p className="text-[13px] font-mono text-[#4a7a8a] leading-relaxed mb-10">
          Security is a process, not a checkbox. This page summarizes technical controls implemented in the public site
          codebase. For vulnerability reports, see <code className="text-[#00F0FF]">SECURITY.md</code> in the repository.
        </p>

        <section className="glass-card glow-border-cyan p-6 lg:p-8 mb-10">
          <h2 className="font-display text-sm font-bold text-[#00F0FF] tracking-widest uppercase mb-4">
            Implemented controls
          </h2>
          <ul className="space-y-3">
            {CHECKLIST.map((item) => (
              <li key={item} className="text-[11px] font-mono text-[#b8d4dc] leading-relaxed flex gap-2">
                <span className="text-[#00FF88] shrink-0">▸</span>
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section className="text-[11px] font-mono text-[#4a7a8a] leading-relaxed space-y-4">
          <p>
            <strong className="text-white">Limitations.</strong> Client-side applications cannot guarantee server or
            infrastructure security from the browser alone. When you deploy APIs, databases, and AI backends, apply OWASP
            ASVS, secure SDLC reviews, and independent penetration testing.
          </p>
          <p>
            <strong className="text-white">CSP &amp; Next.js.</strong> Framework evolution may require CSP adjustments.
            Test with <code className="text-[#00F0FF]">next build && next start</code> after upgrades.
          </p>
        </section>
      </main>
    </div>
  );
}
