"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import Link from "next/link";

type Tier = {
  name: string;
  price: string;
  period: string;
  blurb: string;
  features: string[];
  cta: string;
  href: string;
  accent: "cyan" | "crimson";
  featured?: boolean;
};

const TIERS: Tier[] = [
  {
    name: "Developer",
    price: "$0",
    period: "/ seat / mo",
    blurb: "Individual builders and small repos.",
    features: ["5 agent hours / mo", "SARIF export", "Community Slack", "Public roadmap access"],
    cta: "Start free",
    href: "#cta",
    accent: "cyan",
  },
  {
    name: "Team",
    price: "$149",
    period: "/ seat / mo",
    blurb: "Product and security teams shipping weekly.",
    features: [
      "Unlimited agent minutes (fair use)",
      "SSO (SAML)",
      "Jira & Linear sync",
      "Priority support SLA",
    ],
    cta: "Contact sales",
    href: "#cta",
    accent: "cyan",
    featured: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    blurb: "Regulated industries & dedicated infra.",
    features: [
      "VPC / self-hosted relay",
      "Custom connectors",
      "24/7 named CSM",
      "Pen-test attestation pack",
    ],
    cta: "Book architecture review",
    href: "#cta",
    accent: "crimson",
  },
];

export default function PricingSection() {
  return (
    <section id="pricing" className="mb-24 scroll-mt-24">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="flex items-center gap-4 mb-10"
      >
        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[rgba(0,240,255,0.2)] to-transparent" />
        <span className="font-display text-[10px] tracking-[0.4em] text-[#2a5a6a] uppercase">
          Plans
        </span>
        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[rgba(0,240,255,0.2)] to-transparent" />
      </motion.div>

      <div className="grid md:grid-cols-3 gap-4 lg:gap-6 items-stretch">
        {TIERS.map((tier, i) => {
          const isCrimson = tier.accent === "crimson";
          return (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className={`relative flex flex-col p-6 lg:p-8 ${
                tier.featured
                  ? "glass-card glow-border-cyan border-[rgba(0,240,255,0.35)]"
                  : isCrimson
                    ? "glass-card-crimson glow-border-crimson"
                    : "glass-card glow-border-cyan"
              }`}
            >
              {tier.featured && (
                <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 text-[8px] font-mono tracking-[0.3em] uppercase px-2 py-0.5 bg-[#00F0FF] text-[#050505]">
                  Most popular
                </div>
              )}
              <h3 className="font-display text-sm font-black text-white tracking-wide mb-1">{tier.name}</h3>
              <p className="text-[10px] font-mono text-[#4a7a8a] mb-4 min-h-[2rem]">{tier.blurb}</p>
              <div className="flex items-baseline gap-1 mb-6">
                <span
                  className="font-display text-3xl font-black tabular-nums"
                  style={{ color: isCrimson ? "#FF0055" : "#00F0FF" }}
                >
                  {tier.price}
                </span>
                <span className="text-[10px] font-mono text-[#2a5a6a]">{tier.period}</span>
              </div>
              <ul className="space-y-2 mb-8 flex-1">
                {tier.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-[11px] font-mono text-[#b8d4dc]">
                    <Check className="w-3.5 h-3.5 shrink-0 text-[#00FF88] mt-0.5" />
                    {f}
                  </li>
                ))}
              </ul>
              <Link
                href={tier.href}
                className={`block text-center py-3 text-[10px] font-mono tracking-[0.2em] uppercase transition-colors ${
                  tier.featured || !isCrimson
                    ? "border border-[rgba(0,240,255,0.45)] text-[#00F0FF] hover:bg-[rgba(0,240,255,0.08)]"
                    : "border border-[rgba(255,0,85,0.4)] text-[#FF0055] hover:bg-[rgba(255,0,85,0.08)]"
                }`}
              >
                {tier.cta}
              </Link>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
