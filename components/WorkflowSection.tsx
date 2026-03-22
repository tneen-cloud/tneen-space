"use client";

import { motion } from "framer-motion";
import { Rocket, Crosshair, Cpu, FileJson } from "lucide-react";

const STEPS = [
  {
    step: "01",
    title: "Onboard & scope",
    description:
      "Connect your environment via read-only API keys or self-hosted relay. Define targets, policies, and blast-radius rules in minutes.",
    icon: Rocket,
  },
  {
    step: "02",
    title: "Orchestrate agents",
    description:
      "TNEEN spawns specialized sub-agents for recon, fuzzing, and static analysis. Every action is logged with full provenance and replay.",
    icon: Crosshair,
  },
  {
    step: "03",
    title: "Validate findings",
    description:
      "Dual-layer reasoning reduces noise: attacker-style hypotheses are cross-checked by defender-grade evidence before escalation.",
    icon: Cpu,
  },
  {
    step: "04",
    title: "Export & integrate",
    description:
      "Push SARIF to CI, tickets to Jira or Linear, and executive summaries to Slack. Your SOC keeps its existing toolchain.",
    icon: FileJson,
  },
] as const;

export default function WorkflowSection() {
  return (
    <section id="workflow" className="mb-24 scroll-mt-24">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="flex items-center gap-4 mb-10"
      >
        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[rgba(0,240,255,0.2)] to-transparent" />
        <span className="font-display text-[10px] tracking-[0.4em] text-[#2a5a6a] uppercase text-center px-2">
          Operational workflow
        </span>
        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[rgba(0,240,255,0.2)] to-transparent" />
      </motion.div>

      <div className="grid md:grid-cols-2 gap-4 lg:gap-6">
        {STEPS.map((s, i) => (
          <motion.article
            key={s.step}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: i * 0.08 }}
            className="glass-card glow-border-cyan p-6 lg:p-8 relative group"
          >
            <div className="flex items-start gap-5">
              <div className="shrink-0 w-12 h-12 border border-[rgba(0,240,255,0.25)] flex items-center justify-center bg-[rgba(0,240,255,0.04)]">
                <s.icon className="w-5 h-5 text-[#00F0FF]" style={{ filter: "drop-shadow(0 0 6px #00F0FF)" }} />
              </div>
              <div className="min-w-0">
                <span className="text-[9px] font-mono tracking-[0.35em] text-[#FF0055] mb-2 block">
                  PHASE {s.step}
                </span>
                <h3 className="font-display text-lg font-bold text-white tracking-wide mb-3">
                  {s.title}
                </h3>
                <p className="text-[12px] font-mono text-[#4a7a8a] leading-relaxed">
                  {s.description}
                </p>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
