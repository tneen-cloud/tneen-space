"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const QUOTES = [
  {
    quote:
      "We cut triage time by more than half. The agent narrative is actually usable in exec briefings — not another PDF graveyard.",
    name: "Sarah Chen",
    role: "VP Security",
    org: "Fortune 500 Fintech",
  },
  {
    quote:
      "Finally something that speaks both red-team and GRC. Audit loved the immutable run logs.",
    name: "Marcus Webb",
    role: "Head of AppSec",
    org: "Global SaaS Platform",
  },
  {
    quote:
      "Deployed in a regulated environment with strict data residency. The architecture review was the smoothest we've had.",
    name: "Dr. Elena Varga",
    role: "CISO",
    org: "Healthcare Network EU",
  },
] as const;

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="mb-24 scroll-mt-24">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="flex items-center gap-4 mb-10"
      >
        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[rgba(255,0,85,0.15)] to-transparent" />
        <span className="font-display text-[10px] tracking-[0.4em] text-[#2a5a6a] uppercase">
          Field reports
        </span>
        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[rgba(255,0,85,0.15)] to-transparent" />
      </motion.div>

      <div className="grid md:grid-cols-3 gap-4 lg:gap-6">
        {QUOTES.map((t, i) => (
          <motion.blockquote
            key={t.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="glass-card-crimson glow-border-crimson p-6 lg:p-7 relative"
          >
            <Quote
              className="w-8 h-8 text-[#FF0055] opacity-30 mb-4"
              style={{ filter: "drop-shadow(0 0 8px #FF0055)" }}
            />
            <p className="text-[12px] font-mono text-[#b8d4dc] leading-relaxed mb-6">
              &ldquo;{t.quote}&rdquo;
            </p>
            <footer className="border-t border-[rgba(255,0,85,0.12)] pt-4">
              <cite className="not-italic font-display text-sm text-white font-bold tracking-wide block">
                {t.name}
              </cite>
              <span className="text-[10px] font-mono text-[#4a7a8a] mt-1 block">
                {t.role} · {t.org}
              </span>
            </footer>
          </motion.blockquote>
        ))}
      </div>
    </section>
  );
}
