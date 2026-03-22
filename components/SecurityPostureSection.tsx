"use client";

import { motion } from "framer-motion";
import {
  BadgeCheck,
  Binary,
  FileLock2,
  Fingerprint,
  Lock,
  ServerCog,
  ShieldCheck,
} from "lucide-react";
import Link from "next/link";

const PRACTICES = [
  {
    icon: Lock,
    title: "Headers & CSP",
    body: "Strict-Transport-Security, frame denial, MIME sniffing protection, CORP/COOP, and a locked-down Content-Security-Policy in production.",
  },
  {
    icon: Binary,
    title: "No unsafe HTML",
    body: "Zero `dangerouslySetInnerHTML`. All UI is React-rendered text nodes — XSS surface minimized by design.",
  },
  {
    icon: FileLock2,
    title: "Input boundaries",
    body: "Terminal and agent targets are length-limited, control-character stripped, and hostname-validated before any simulated workload.",
  },
  {
    icon: ServerCog,
    title: "Dependency hygiene",
    body: "Lockfile commits, `npm audit` in CI, and pinned majors. Upgrade path documented for critical CVEs.",
  },
  {
    icon: Fingerprint,
    title: "External links",
    body: "Only validated https:// URLs render as real links; `rel=noopener noreferrer` on every new-tab target.",
  },
  {
    icon: ShieldCheck,
    title: "Disclosure",
    body: "Responsible disclosure policy and security contact published. We treat reports with priority severity routing.",
  },
] as const;

export default function SecurityPostureSection() {
  return (
    <section id="security" className="mb-24 scroll-mt-24">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <div className="inline-flex items-center gap-2 text-[9px] font-mono tracking-[0.4em] text-[#2a5a6a] uppercase mb-3">
          <BadgeCheck className="w-3 h-3 text-[#00F0FF]" />
          Security engineering
        </div>
        <h2 className="font-display text-2xl lg:text-3xl font-black text-white mb-3">
          Production <span className="text-[#00F0FF]">defense in depth</span>
        </h2>
        <p className="text-[12px] font-mono text-[#4a7a8a] max-w-2xl mx-auto leading-relaxed">
          No site can promise &ldquo;zero vulnerabilities forever&rdquo; — that would be dishonest. We embed security controls in the
          codebase and delivery pipeline so risk is measurable, reduced, and continuously improved.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {PRACTICES.map((p, i) => (
          <motion.div
            key={p.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            className="glass-card glow-border-cyan p-5 text-left"
          >
            <p.icon className="w-4 h-4 text-[#00F0FF] mb-3" style={{ filter: "drop-shadow(0 0 6px #00F0FF)" }} />
            <h3 className="font-display text-xs font-bold text-white tracking-wide mb-2">{p.title}</h3>
            <p className="text-[10px] font-mono text-[#4a7a8a] leading-relaxed">{p.body}</p>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="mt-8 text-center"
      >
        <Link
          href="/security"
          className="inline-flex items-center gap-2 text-[10px] font-mono tracking-[0.25em] uppercase text-[#00F0FF] border border-[rgba(0,240,255,0.35)] px-5 py-2.5 hover:bg-[rgba(0,240,255,0.06)] transition-colors"
        >
          Full security overview
        </Link>
      </motion.div>
    </section>
  );
}
