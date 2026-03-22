"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, HelpCircle } from "lucide-react";

const FAQS = [
  {
    q: "How does TNEEN handle sensitive source code and credentials?",
    a: "All workloads run in isolated execution contexts with optional customer-managed keys. Secrets are never persisted in model context beyond the active session, and you can deploy entirely inside your VPC with our self-hosted relay.",
  },
  {
    q: "Is this a replacement for our existing DAST or SAST tools?",
    a: "No — TNEEN orchestrates and correlates across them. Think of it as an intelligence layer: agents reason about findings, de-duplicate noise, and produce narratives your teams can act on without replacing proven scanners.",
  },
  {
    q: "What compliance frameworks are supported out of the box?",
    a: "Reporting packs map to SOC 2, ISO 27001, PCI-DSS, and HIPAA control language. Custom frameworks and evidence exports are available on Enterprise plans.",
  },
  {
    q: "Can we restrict which models or regions process our data?",
    a: "Yes. Region pinning, model allowlists, and zero-retention inference options are configurable per workspace. EU and US sovereign deployments are supported.",
  },
  {
    q: "How is pricing structured?",
    a: "Team plans are seat-based with included agent minutes. Enterprise includes dedicated success engineering, SLAs, and custom connectors. Contact sales for a tailored quote.",
  },
] as const;

export default function FAQSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="mb-24 scroll-mt-24">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-3xl mx-auto mb-10 text-center"
      >
        <div className="inline-flex items-center gap-2 text-[9px] font-mono tracking-[0.4em] text-[#2a5a6a] uppercase mb-3">
          <HelpCircle className="w-3 h-3 text-[#00F0FF]" />
          Knowledge base
        </div>
        <h2 className="font-display text-2xl lg:text-3xl font-black text-white">
          Questions <span className="text-[#00F0FF]">security leaders</span> ask
        </h2>
      </motion.div>

      <div className="max-w-3xl mx-auto space-y-2">
        {FAQS.map((item, i) => {
          const isOpen = open === i;
          return (
            <motion.div
              key={item.q}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04 }}
              className="glass-card glow-border-cyan overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : i)}
                className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left hover:bg-[rgba(0,240,255,0.03)] transition-colors"
              >
                <span className="font-mono text-[12px] text-white font-medium leading-snug pr-2">
                  {item.q}
                </span>
                <motion.span
                  animate={{ rotate: isOpen ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                  className="shrink-0 text-[#00F0FF]"
                >
                  <ChevronDown className="w-4 h-4" />
                </motion.span>
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <p className="px-5 pb-5 pt-0 text-[11px] font-mono text-[#4a7a8a] leading-relaxed border-t border-[rgba(0,240,255,0.08)]">
                      {item.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
