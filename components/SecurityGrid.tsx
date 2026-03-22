"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Network, Cpu, Fingerprint, Code2, ChevronRight, AlertTriangle, CheckCircle2, Loader } from "lucide-react";
import { spawnAgent, type AgentTask, type AgentEvent } from "@/lib/agents/openClaw";

interface SecurityFeature {
  id: AgentTask;
  label: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  accentColor: string;
  shadowColor: string;
  metrics: { label: string; value: string }[];
  tags: string[];
}

const FEATURES: SecurityFeature[] = [
  {
    id: "recon",
    label: "01 // NETWORK",
    title: "Network Recon",
    description:
      "Passive and active reconnaissance across DNS, BGP, ASN topology. Maps your full external attack surface before adversaries do.",
    icon: <Network className="w-5 h-5" />,
    accentColor: "#00F0FF",
    shadowColor: "rgba(0,240,255,0.3)",
    metrics: [
      { label: "Scan Depth", value: "FULL-STACK" },
      { label: "Detection Rate", value: "99.4%" },
    ],
    tags: ["DNS-ENUM", "PORT-SCAN", "ASN-MAP", "CERT-TRANSPARENCY"],
  },
  {
    id: "fuzzing",
    label: "02 // API",
    title: "API Fuzzing",
    description:
      "Generates 2,400+ fuzz vectors from your API spec. Hunts mass assignment, BOLA, injection, and type confusion across every endpoint.",
    icon: <Cpu className="w-5 h-5" />,
    accentColor: "#FF0055",
    shadowColor: "rgba(255,0,85,0.3)",
    metrics: [
      { label: "Vector Library", value: "2,400+" },
      { label: "Coverage", value: "OWASP-T10" },
    ],
    tags: ["MASS-ASSIGN", "SQLi", "BOLA", "TYPE-CONFUSION"],
  },
  {
    id: "identity-probe",
    label: "03 // IDENTITY",
    title: "Identity Probing",
    description:
      "Audits OAuth flows, JWT signatures, session fixation, and IDOR chains. Breaks auth so you don't have to learn about it from your attacker.",
    icon: <Fingerprint className="w-5 h-5" />,
    accentColor: "#00F0FF",
    shadowColor: "rgba(0,240,255,0.3)",
    metrics: [
      { label: "Auth Vectors", value: "OIDC+JWT" },
      { label: "IDOR Patterns", value: "18 TYPES" },
    ],
    tags: ["JWT-ALG-SWAP", "IDOR", "SESSION-FIX", "MFA-BYPASS"],
  },
  {
    id: "code-audit",
    label: "04 // CODE",
    title: "Code Audit",
    description:
      "Static analysis with taint tracking across your entire AST. Detects secrets in plaintext, insecure crypto, and supply chain compromise.",
    icon: <Code2 className="w-5 h-5" />,
    accentColor: "#FF0055",
    shadowColor: "rgba(255,0,85,0.3)",
    metrics: [
      { label: "Analysis Mode", value: "TAINT-AST" },
      { label: "SARIF Output", value: "ENABLED" },
    ],
    tags: ["SECRETS-DETECT", "SUPPLY-CHAIN", "INSECURE-RAND", "PATH-TRAVERSE"],
  },
];

type CardState = "idle" | "scanning" | "complete" | "error";

interface CardLog {
  message: string;
  type: "spawn" | "log" | "finding" | "complete" | "error";
  severity?: string;
}

function ScanCard({ feature, index }: { feature: SecurityFeature; index: number }) {
  const [state, setState] = useState<CardState>("idle");
  const [logs, setLogs] = useState<CardLog[]>([]);
  const [findingCount, setFindingCount] = useState(0);
  const isCrimson = feature.accentColor === "#FF0055";

  const handleScan = useCallback(async () => {
    if (state === "scanning") return;
    setState("scanning");
    setLogs([]);
    setFindingCount(0);

    const gen = spawnAgent({ task: feature.id, target: "tneen.space", depth: "deep" });

    let findings = 0;
    for await (const event of gen) {
      const e = event as AgentEvent;
      setLogs((prev) => [
        ...prev.slice(-8),
        { message: e.message, type: e.type, severity: e.severity },
      ]);
      if (e.type === "finding") {
        findings++;
        setFindingCount(findings);
      }
    }

    setState("complete");
  }, [feature.id, state]);

  const scanLineDelay = index * 0.8;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 + index * 0.12 }}
      className={`relative overflow-hidden ${isCrimson ? "glass-card-crimson glow-border-crimson" : "glass-card glow-border-cyan"} group`}
    >
      {/* Scan line animation */}
      {state === "scanning" && (
        <div className={`scan-line ${isCrimson ? "scan-line-crimson" : ""}`} />
      )}

      {/* Idle slow scan */}
      {state === "idle" && (
        <motion.div
          className={`absolute left-0 right-0 h-px pointer-events-none`}
          style={{
            background: `linear-gradient(90deg, transparent, ${feature.accentColor}40, transparent)`,
          }}
          initial={{ top: "0%" }}
          animate={{ top: ["0%", "100%"] }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "linear",
            delay: scanLineDelay,
          }}
        />
      )}

      {/* Corner accent */}
      <div
        className="absolute top-0 right-0 w-8 h-8 pointer-events-none"
        style={{
          background: `linear-gradient(225deg, ${feature.accentColor}30 0%, transparent 60%)`,
          borderLeft: `1px solid ${feature.accentColor}30`,
          borderBottom: `1px solid ${feature.accentColor}30`,
        }}
      />
      <div
        className="absolute bottom-0 left-0 w-8 h-8 pointer-events-none"
        style={{
          background: `linear-gradient(45deg, ${feature.accentColor}20 0%, transparent 60%)`,
        }}
      />

      <div className="p-5 flex flex-col h-full">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div>
            <div
              className="text-[9px] tracking-[0.35em] mb-2 font-mono"
              style={{ color: feature.accentColor }}
            >
              {feature.label}
            </div>
            <div
              className="flex items-center gap-2 mb-1"
              style={{ color: feature.accentColor }}
            >
              <span style={{ filter: `drop-shadow(0 0 6px ${feature.accentColor})` }}>
                {feature.icon}
              </span>
              <h3 className="font-display text-sm font-bold tracking-wide text-white">
                {feature.title}
              </h3>
            </div>
          </div>

          {/* Status badge */}
          <div className="shrink-0 mt-0.5">
            {state === "idle" && (
              <div
                className="text-[9px] tracking-widest px-2 py-0.5 border font-mono"
                style={{
                  color: feature.accentColor,
                  borderColor: `${feature.accentColor}30`,
                  backgroundColor: `${feature.accentColor}08`,
                }}
              >
                READY
              </div>
            )}
            {state === "scanning" && (
              <motion.div
                animate={{ opacity: [1, 0.3, 1] }}
                transition={{ duration: 0.6, repeat: Infinity }}
                className="text-[9px] tracking-widest px-2 py-0.5 border font-mono text-[#FF9500] border-[#FF950040] bg-[#FF950008]"
              >
                SCANNING
              </motion.div>
            )}
            {state === "complete" && (
              <div className="text-[9px] tracking-widest px-2 py-0.5 border font-mono text-[#00FF88] border-[#00FF8840] bg-[#00FF8808]">
                COMPLETE
              </div>
            )}
          </div>
        </div>

        {/* Description */}
        <p className="text-[11px] text-[#4a7a8a] leading-relaxed mb-4 font-mono">
          {feature.description}
        </p>

        {/* Metrics */}
        <div className="grid grid-cols-2 gap-2 mb-4">
          {feature.metrics.map((m) => (
            <div
              key={m.label}
              className="border px-2 py-1.5"
              style={{ borderColor: `${feature.accentColor}15`, backgroundColor: `${feature.accentColor}04` }}
            >
              <div
                className="text-[10px] font-mono font-bold"
                style={{ color: feature.accentColor }}
              >
                {m.value}
              </div>
              <div className="text-[9px] text-[#2a5a6a] font-mono tracking-wide">
                {m.label}
              </div>
            </div>
          ))}
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1 mb-4">
          {feature.tags.map((tag) => (
            <span
              key={tag}
              className="text-[9px] font-mono tracking-widest px-1.5 py-0.5"
              style={{
                color: `${feature.accentColor}80`,
                backgroundColor: `${feature.accentColor}06`,
                border: `1px solid ${feature.accentColor}15`,
              }}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Live log feed (visible during/after scan) */}
        <AnimatePresence>
          {logs.length > 0 && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="mb-4 overflow-hidden"
            >
              <div
                className="p-2 border text-[9px] font-mono space-y-0.5 max-h-24 overflow-y-auto"
                style={{
                  borderColor: `${feature.accentColor}15`,
                  backgroundColor: `${feature.accentColor}04`,
                }}
              >
                {logs.slice(-5).map((log, i) => (
                  <div
                    key={i}
                    className={
                      log.severity === "critical"
                        ? "text-[#FF0055]"
                        : log.severity === "warn"
                        ? "text-[#FF9500]"
                        : log.type === "complete"
                        ? "text-[#00FF88]"
                        : "text-[#2a6a7a]"
                    }
                  >
                    {log.message.length > 60 ? log.message.slice(0, 60) + "…" : log.message}
                  </div>
                ))}
              </div>
              {findingCount > 0 && (
                <div className="flex items-center gap-1.5 mt-1.5 text-[9px] font-mono text-[#FF9500]">
                  <AlertTriangle className="w-2.5 h-2.5" />
                  {findingCount} finding{findingCount !== 1 ? "s" : ""} detected
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* CTA */}
        <div className="mt-auto">
          <button
            onClick={handleScan}
            disabled={state === "scanning"}
            className="w-full flex items-center justify-center gap-2 py-2.5 text-[10px] tracking-[0.2em] font-mono font-bold uppercase transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed"
            style={{
              color: feature.accentColor,
              border: `1px solid ${feature.accentColor}40`,
              backgroundColor: `${feature.accentColor}08`,
              ...(state !== "scanning"
                ? {
                    boxShadow: `0 0 0 0 ${feature.shadowColor}`,
                  }
                : {}),
            }}
            onMouseEnter={(e) => {
              if (state !== "scanning") {
                (e.currentTarget as HTMLButtonElement).style.boxShadow = `0 0 20px ${feature.shadowColor}, 0 0 40px ${feature.shadowColor.replace("0.3", "0.1")}`;
                (e.currentTarget as HTMLButtonElement).style.backgroundColor = `${feature.accentColor}15`;
              }
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.boxShadow = "";
              (e.currentTarget as HTMLButtonElement).style.backgroundColor = `${feature.accentColor}08`;
            }}
          >
            {state === "scanning" ? (
              <>
                <Loader className="w-3 h-3 animate-spin" />
                Agent Running...
              </>
            ) : state === "complete" ? (
              <>
                <CheckCircle2 className="w-3 h-3" />
                Re-Run Scan
              </>
            ) : (
              <>
                <ChevronRight className="w-3 h-3" />
                Spawn Agent
              </>
            )}
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export default function SecurityGrid() {
  return (
    <section id="modules" className="w-full scroll-mt-24">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="flex items-center gap-4 mb-8"
      >
        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[rgba(0,240,255,0.2)] to-transparent" />
        <span className="font-display text-[10px] tracking-[0.4em] text-[#2a5a6a] uppercase">
          Security Intelligence Modules
        </span>
        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[rgba(0,240,255,0.2)] to-transparent" />
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {FEATURES.map((feature, i) => (
          <ScanCard key={feature.id} feature={feature} index={i} />
        ))}
      </div>
    </section>
  );
}
