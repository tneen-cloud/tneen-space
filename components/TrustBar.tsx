"use client";

import { motion } from "framer-motion";
import { Activity, Globe, ShieldCheck, Zap } from "lucide-react";

const METRICS = [
  {
    icon: Activity,
    value: "12.4M+",
    label: "Security events analyzed",
    accent: "#00F0FF",
  },
  {
    icon: Globe,
    value: "47",
    label: "Regions & data residency",
    accent: "#00F0FF",
  },
  {
    icon: ShieldCheck,
    value: "99.97%",
    label: "Platform availability SLA",
    accent: "#00FF88",
  },
  {
    icon: Zap,
    value: "< 90s",
    label: "Mean time to first findings",
    accent: "#FF0055",
  },
] as const;

export default function TrustBar() {
  return (
    <section id="metrics" className="mb-24 scroll-mt-24">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.5 }}
        className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4"
      >
        {METRICS.map((m, i) => (
          <motion.div
            key={m.label}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.06 }}
            className="glass-card glow-border-cyan p-4 lg:p-5 relative overflow-hidden group"
          >
            <div
              className="absolute top-0 right-0 w-16 h-16 opacity-20 pointer-events-none transition-opacity group-hover:opacity-35"
              style={{
                background: `radial-gradient(circle at 100% 0%, ${m.accent}, transparent 70%)`,
              }}
            />
            <m.icon
              className="w-4 h-4 mb-3"
              style={{ color: m.accent, filter: `drop-shadow(0 0 6px ${m.accent})` }}
            />
            <div
              className="font-display text-xl lg:text-2xl font-black tabular-nums mb-1"
              style={{ color: m.accent }}
            >
              {m.value}
            </div>
            <p className="text-[10px] font-mono text-[#4a7a8a] leading-snug tracking-wide uppercase">
              {m.label}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
