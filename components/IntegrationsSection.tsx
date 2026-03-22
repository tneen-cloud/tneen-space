"use client";

import { motion } from "framer-motion";
import { Plug } from "lucide-react";

const INTEGRATIONS = [
  { name: "GitHub", category: "SCM" },
  { name: "GitLab", category: "SCM" },
  { name: "Jira", category: "ITSM" },
  { name: "Linear", category: "ITSM" },
  { name: "Slack", category: "Comms" },
  { name: "Microsoft Teams", category: "Comms" },
  { name: "Splunk", category: "SIEM" },
  { name: "Datadog", category: "Observability" },
  { name: "AWS Security Hub", category: "Cloud" },
  { name: "Azure Sentinel", category: "Cloud" },
  { name: "Okta", category: "Identity" },
  { name: "Snyk", category: "SCA" },
] as const;

export default function IntegrationsSection() {
  return (
    <section id="integrations" className="mb-24 scroll-mt-24">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-10"
      >
        <div className="inline-flex items-center gap-2 text-[9px] font-mono tracking-[0.4em] text-[#2a5a6a] uppercase mb-3">
          <Plug className="w-3 h-3 text-[#00F0FF]" />
          Ecosystem
        </div>
        <h2 className="font-display text-2xl lg:text-3xl font-black text-white mb-3">
          Fits your <span className="text-[#00F0FF]">existing stack</span>
        </h2>
        <p className="text-[12px] font-mono text-[#4a7a8a] max-w-2xl mx-auto leading-relaxed">
          Native connectors and webhooks. No rip-and-replace — TNEEN augments the tools your team
          already trusts.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="glass-card glow-border-cyan p-6 lg:p-8"
      >
        <div className="flex flex-wrap justify-center gap-2 lg:gap-3">
          {INTEGRATIONS.map((item, i) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.03 }}
              className="group px-3 py-2 border border-[rgba(0,240,255,0.12)] bg-[rgba(0,240,255,0.03)] hover:border-[rgba(0,240,255,0.35)] hover:bg-[rgba(0,240,255,0.06)] transition-all duration-200"
            >
              <span className="font-mono text-[11px] text-white font-medium block">{item.name}</span>
              <span className="text-[8px] font-mono tracking-widest text-[#2a5a6a] uppercase">
                {item.category}
              </span>
            </motion.div>
          ))}
        </div>
        <p className="text-center text-[10px] font-mono text-[#2a5a6a] mt-6 tracking-widest">
          CUSTOM ENTERPRISE CONNECTORS AVAILABLE ON REQUEST
        </p>
      </motion.div>
    </section>
  );
}
