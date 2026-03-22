"use client";

import { motion } from "framer-motion";
import { Shield, ExternalLink, Github, Twitter } from "lucide-react";
import dynamic from "next/dynamic";
import Link from "next/link";
import SafeExternalLink from "@/components/SafeExternalLink";

const HeroCore = dynamic(() => import("@/components/HeroCore"), { ssr: false });
const Terminal = dynamic(() => import("@/components/Terminal"), { ssr: false });
const SecurityGrid = dynamic(() => import("@/components/SecurityGrid"), { ssr: false });
const TrustBar = dynamic(() => import("@/components/TrustBar"));
const WorkflowSection = dynamic(() => import("@/components/WorkflowSection"));
const ValueProps = dynamic(() => import("@/components/ValueProps"));
const IntegrationsSection = dynamic(() => import("@/components/IntegrationsSection"));
const TestimonialsSection = dynamic(() => import("@/components/TestimonialsSection"));
const FAQSection = dynamic(() => import("@/components/FAQSection"));
const SecurityPostureSection = dynamic(() => import("@/components/SecurityPostureSection"));
const PricingSection = dynamic(() => import("@/components/PricingSection"));

export default function Home() {
  return (
    <div className="min-h-screen bg-[#050505] cyber-grid relative">
      {/* Ambient background glows */}
      <div
        className="fixed pointer-events-none"
        style={{
          top: "-20%",
          left: "50%",
          transform: "translateX(-50%)",
          width: "800px",
          height: "600px",
          background:
            "radial-gradient(ellipse at center, rgba(0,240,255,0.04) 0%, transparent 70%)",
          zIndex: 0,
        }}
      />
      <div
        className="fixed pointer-events-none"
        style={{
          bottom: "10%",
          right: "-10%",
          width: "500px",
          height: "500px",
          background:
            "radial-gradient(ellipse at center, rgba(255,0,85,0.04) 0%, transparent 70%)",
          zIndex: 0,
        }}
      />

      {/* ─── Navigation ─────────────────────────────── */}
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-50 flex items-center justify-between px-6 lg:px-12 py-4 border-b border-[rgba(0,240,255,0.06)]"
      >
        <div className="flex items-center gap-3">
          <div className="relative">
            <Shield
              className="w-5 h-5 text-[#00F0FF]"
              style={{ filter: "drop-shadow(0 0 8px #00F0FF)" }}
            />
            <div
              className="absolute inset-0 rounded-full"
              style={{ boxShadow: "0 0 12px #00F0FF", opacity: 0.3 }}
            />
          </div>
          <span className="font-display text-sm font-bold tracking-[0.2em] text-white">
            TNEEN<span className="text-[#00F0FF]">.</span>SPACE
          </span>
          <span className="hidden sm:block text-[9px] font-mono tracking-[0.3em] text-[#2a5a6a] border border-[rgba(0,240,255,0.1)] px-2 py-0.5">
            BETA // v0.1.0
          </span>
        </div>

        <div className="flex items-center gap-6">
          <nav className="hidden md:flex items-center gap-6 text-[11px] font-mono tracking-widest text-[#2a5a6a]">
            {(
              [
                { label: "Modules", href: "#modules" },
                { label: "Agents", href: "#terminal" },
                { label: "Workflow", href: "#workflow" },
                { label: "Pricing", href: "#pricing" },
                { label: "Security", href: "#security" },
                { label: "FAQ", href: "#faq" },
              ] as const
            ).map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="hover:text-[#00F0FF] transition-colors duration-200 uppercase"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <SafeExternalLink
              href="https://github.com/"
              className="text-[#2a5a6a] hover:text-[#00F0FF] transition-colors"
              aria-label="GitHub organization"
            >
              <Github className="w-4 h-4" />
            </SafeExternalLink>
            <SafeExternalLink
              href="https://x.com/"
              className="text-[#2a5a6a] hover:text-[#00F0FF] transition-colors"
              aria-label="Official X account"
            >
              <Twitter className="w-4 h-4" />
            </SafeExternalLink>
          </div>
          <a
            href="#cta"
            className="glow-btn-cyan inline-flex items-center text-[10px] font-mono tracking-[0.2em] px-4 py-2 text-[#00F0FF] border border-[rgba(0,240,255,0.4)] hover:bg-[rgba(0,240,255,0.06)] transition-all duration-300 uppercase"
          >
            Access Platform
          </a>
        </div>
      </motion.nav>

      {/* ─── Main Content ─────────────────────────────── */}
      <main className="relative z-10 px-6 lg:px-12 pt-16 pb-24 max-w-[1440px] mx-auto">
        {/* ─── Hero Section ─────────────────────────── */}
        <section className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-24">
          {/* Left: copy */}
          <div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="flex items-center gap-2 mb-6"
            >
              <div className="w-2 h-2 rounded-full bg-[#00F0FF] shadow-[0_0_8px_#00F0FF]" />
              <span className="text-[10px] font-mono tracking-[0.4em] text-[#2a5a6a] uppercase">
                The Double Agent Protocol — Active
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="font-display text-4xl lg:text-5xl xl:text-6xl font-black leading-[1.05] mb-6"
            >
              <span className="text-white">AI-NATIVE</span>
              <br />
              <span className="glow-cyan text-[#00F0FF]">SECURITY</span>
              <br />
              <span className="text-white">INTELLIGENCE</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45 }}
              className="text-[13px] font-mono text-[#4a7a8a] leading-relaxed mb-8 max-w-lg"
            >
              TNEEN deploys dual-layered AI agents that think like attackers and report like
              defenders. Recon, fuzz, scan, and audit — orchestrated autonomously, returned as
              structured intelligence.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55 }}
              className="flex flex-wrap gap-3 mb-10"
            >
              <button className="glow-btn-cyan flex items-center gap-2 px-6 py-3 text-[11px] font-mono tracking-[0.2em] uppercase text-[#00F0FF] border border-[rgba(0,240,255,0.5)] hover:bg-[rgba(0,240,255,0.06)] transition-all duration-300">
                <Shield className="w-3.5 h-3.5" />
                Initialize Space
              </button>
              <button className="flex items-center gap-2 px-6 py-3 text-[11px] font-mono tracking-[0.2em] uppercase text-[#2a5a6a] border border-[rgba(0,240,255,0.1)] hover:text-[#00F0FF] hover:border-[rgba(0,240,255,0.3)] transition-all duration-300">
                <ExternalLink className="w-3.5 h-3.5" />
                View Docs
              </button>
            </motion.div>

            {/* Divider */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.65, duration: 0.6 }}
              className="origin-left h-px bg-gradient-to-r from-[rgba(0,240,255,0.3)] via-[rgba(0,240,255,0.1)] to-transparent mb-6"
            />

            {/* Trust indicators */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.75 }}
              className="flex flex-wrap gap-4 text-[9px] font-mono tracking-widest text-[#1e4050]"
            >
              {[
                "SOC2 COMPLIANT",
                "ZERO-TRUST ARCH",
                "E2E ENCRYPTED",
                "GDPR READY",
              ].map((label) => (
                <div key={label} className="flex items-center gap-1.5">
                  <div className="w-1 h-1 rounded-full bg-[#00F0FF] opacity-60" />
                  {label}
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right: HeroCore orb */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex justify-center items-center"
          >
            <HeroCore />
          </motion.div>
        </section>

        <TrustBar />

        {/* ─── Global Command Center (Terminal) ─────── */}
        <section id="terminal" className="mb-24 scroll-mt-24">
          <div className="flex items-center justify-between mb-6">
            <div>
              <div className="text-[9px] font-mono tracking-[0.4em] text-[#2a5a6a] mb-1 uppercase">
                System Core
              </div>
              <h2 className="font-display text-xl font-bold text-white tracking-wide">
                Global Command Center
              </h2>
            </div>
            <div className="flex items-center gap-2 text-[9px] font-mono text-[#2a5a6a]">
              <motion.div
                animate={{ opacity: [1, 0.2, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="w-1.5 h-1.5 rounded-full bg-[#00FF88]"
              />
              LIVE // ENCRYPTED CHANNEL
            </div>
          </div>
          <Terminal />
        </section>

        {/* ─── Security Intelligence Grid ───────────── */}
        <section className="mb-24 scroll-mt-24">
          <SecurityGrid />
        </section>

        <WorkflowSection />

        <ValueProps />

        <IntegrationsSection />

        <TestimonialsSection />

        <SecurityPostureSection />

        <PricingSection />

        <FAQSection />

        {/* ─── CTA Banner ───────────────────────────── */}
        <motion.section
          id="cta"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="scroll-mt-24 relative glass-card glow-border-cyan overflow-hidden text-center py-16 px-8"
        >
          {/* Background pulse */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: "radial-gradient(ellipse at 50% 0%, rgba(0,240,255,0.06) 0%, transparent 70%)",
            }}
          />
          <div className="scan-line opacity-30" />

          <div className="relative z-10">
            <div className="text-[9px] font-mono tracking-[0.5em] text-[#2a5a6a] mb-4 uppercase">
              Protocol Active
            </div>
            <h2 className="font-display text-3xl lg:text-4xl font-black text-white mb-4">
              READY TO DEPLOY <span className="glow-cyan text-[#00F0FF]">THE AGENT</span>?
            </h2>
            <p className="text-[12px] font-mono text-[#4a7a8a] mb-8 max-w-xl mx-auto leading-relaxed">
              Join 400+ security teams running autonomous AI reconnaissance. No false positives.
              Full audit trails. Structured findings you can act on today.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <button className="glow-btn-cyan flex items-center gap-2 px-8 py-3.5 text-[11px] font-mono tracking-[0.25em] uppercase text-[#00F0FF] border border-[rgba(0,240,255,0.5)] hover:bg-[rgba(0,240,255,0.08)] transition-all duration-300">
                <Shield className="w-4 h-4" />
                Start Free Trial
              </button>
              <button className="flex items-center gap-2 px-8 py-3.5 text-[11px] font-mono tracking-[0.25em] uppercase text-[#2a5a6a] border border-[rgba(0,240,255,0.1)] hover:text-[#00F0FF] hover:border-[rgba(0,240,255,0.25)] transition-all duration-300">
                Schedule Demo
              </button>
            </div>
          </div>
        </motion.section>
      </main>

      {/* ─── Footer ──────────────────────────────────── */}
      <footer className="relative z-10 border-t border-[rgba(0,240,255,0.06)] px-6 lg:px-12 py-8">
        <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-[#00F0FF]" style={{ filter: "drop-shadow(0 0 4px #00F0FF)" }} />
            <span className="font-display text-xs font-bold tracking-[0.2em] text-white">
              TNEEN<span className="text-[#00F0FF]">.</span>SPACE
            </span>
          </div>
          <div className="text-[9px] font-mono tracking-widest text-[#1a3a4a]">
            © 2025 TNEEN.SPACE — ALL SYSTEMS SECURED — BUILT WITH NEXT.JS + AI ORCHESTRATION
          </div>
          <div className="flex flex-wrap justify-center gap-4 text-[9px] font-mono tracking-widest text-[#1a3a4a]">
            <span className="hover:text-[#00F0FF] cursor-default">PRIVACY</span>
            <span className="hover:text-[#00F0FF] cursor-default">TERMS</span>
            <Link href="/security" className="hover:text-[#00F0FF] transition-colors">
              SECURITY
            </Link>
            <span className="hover:text-[#00F0FF] cursor-default">STATUS</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
