"use client";

import { motion } from "framer-motion";
import { Lock, Gauge, ClipboardCheck } from "lucide-react";

const PROPS = [
  {
    icon: Lock,
    title: "Security-first by design",
    body: "Zero-trust agent mesh, hardware-backed attestation on Enterprise, and cryptographically signed audit trails for every run.",
  },
  {
    icon: Gauge,
    title: "Velocity without chaos",
    body: "Parallel sub-agents collapse weeks of manual testing into hours. Prioritized findings with exploitability context, not alert fatigue.",
  },
  {
    icon: ClipboardCheck,
    title: "Board-ready governance",
    body: "Role-based access, immutable logs, and exportable evidence packs mapped to the frameworks your auditors already expect.",
  },
] as const;

export default function ValueProps() {
  return (
    <section id="platform" className="mb-24 scroll-mt-24">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <span className="text-[9px] font-mono tracking-[0.45em] text-[#2a5a6a] uppercase block mb-3">
          Why teams standardize on TNEEN
        </span>
        <h2 className="font-display text-2xl lg:text-3xl font-black text-white max-w-2xl mx-auto">
          Built for <span className="text-[#FF0055]">operators</span>,{" "}
          <span className="text-[#00F0FF]">approved by compliance</span>
        </h2>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-4 lg:gap-6">
        {PROPS.map((p, i) => (
          <motion.div
            key={p.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="glass-card glow-border-cyan p-6 text-center md:text-left"
          >
            <div className="inline-flex md:block mx-auto md:mx-0 w-11 h-11 items-center justify-center border border-[rgba(0,240,255,0.2)] bg-[rgba(0,240,255,0.04)] mb-4">
              <p.icon className="w-5 h-5 text-[#00F0FF]" style={{ filter: "drop-shadow(0 0 6px #00F0FF)" }} />
            </div>
            <h3 className="font-display text-sm font-bold text-white tracking-wide mb-2">
              {p.title}
            </h3>
            <p className="text-[11px] font-mono text-[#4a7a8a] leading-relaxed">
              {p.body}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
