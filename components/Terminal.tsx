"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal as TerminalIcon, Zap, Shield, Activity, ChevronRight } from "lucide-react";
import { spawnAgent, type AgentEvent, type AgentTask } from "@/lib/agents/openClaw";
import {
  MAX_TERMINAL_INPUT_CHARS,
  sanitizeAgentTarget,
  sanitizeCommandToken,
  sanitizeTerminalLine,
  stripControlCharsAndTruncate,
} from "@/lib/security/terminal-input";

interface TerminalLine {
  id: string;
  timestamp: string;
  type: "system" | "agent" | "finding" | "input" | "idle";
  content: string;
  severity?: "info" | "warn" | "critical";
}

const BOOT_SEQUENCE: string[] = [
  "[SYSTEM]: TNEEN.SPACE CORE v2.4.1 — Initializing...",
  "[SYSTEM]: Loading cryptographic modules... OK",
  "[SYSTEM]: Establishing secure enclave... OK",
  "[SYSTEM]: Connecting to threat intelligence mesh... OK",
  "[SYSTEM]: Calibrating dual-agent protocol... OK",
  "[SYSTEM]: All systems nominal. Awaiting directives.",
  "─".repeat(64),
];

const IDLE_MESSAGES: string[] = [
  "[HEARTBEAT]: Agent mesh pulse — 847 nodes active",
  "[MONITOR]: Threat feed ingestion — 2,341 IOCs indexed",
  "[DRIFT]: Zero-day signatures updated (CVE-2025-XXXXXX)",
  "[SYNC]: Federated intelligence sync — 14ms latency",
  "[SCAN]: Background recon cycle — 0 anomalies detected",
  "[AUDIT]: Log integrity verification — PASS",
  "[NET]: TOR exit node list refreshed — 7,892 entries",
  "[INTEL]: Dark web crawler — 3 mentions of target surface",
  "[HEALTH]: Sub-agent pool status — 12/12 online",
  "[ENTROPY]: System entropy pool — 512 bytes available",
];

const QUICK_TASKS: { label: string; task: AgentTask; icon: React.ReactNode }[] = [
  { label: "RECON", task: "recon", icon: <Activity className="w-3 h-3" /> },
  { label: "FUZZ API", task: "fuzzing", icon: <Zap className="w-3 h-3" /> },
  { label: "VULN SCAN", task: "vuln-scan", icon: <Shield className="w-3 h-3" /> },
  { label: "AUDIT CODE", task: "code-audit", icon: <TerminalIcon className="w-3 h-3" /> },
];

function getTimestamp(): string {
  return new Date().toISOString().replace("T", " ").slice(0, 23);
}

function getLineColor(line: TerminalLine): string {
  if (line.type === "finding") {
    if (line.severity === "critical") return "text-[#FF0055]";
    if (line.severity === "warn") return "text-[#FF9500]";
  }
  if (line.type === "system") return "text-[#00F0FF]";
  if (line.type === "input") return "text-white";
  if (line.type === "idle") return "text-[#2a5a6a]";
  return "text-[#7ecfda]";
}

export default function Terminal() {
  const [lines, setLines] = useState<TerminalLine[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  const [input, setInput] = useState("");
  const [activeTask, setActiveTask] = useState<string | null>(null);
  const [lineCount, setLineCount] = useState(0);
  const feedRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const idleTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const addLine = useCallback((line: Omit<TerminalLine, "id" | "timestamp">) => {
    const newLine: TerminalLine = {
      ...line,
      id: `line-${Date.now()}-${Math.random()}`,
      timestamp: getTimestamp(),
    };
    setLines((prev) => [...prev.slice(-200), newLine]);
    setLineCount((c) => c + 1);
  }, []);

  // Boot sequence
  useEffect(() => {
    let i = 0;
    const bootInterval = setInterval(() => {
      if (i < BOOT_SEQUENCE.length) {
        addLine({
          type: "system",
          content: BOOT_SEQUENCE[i],
          severity: "info",
        });
        i++;
      } else {
        clearInterval(bootInterval);
        startIdleFeed();
      }
    }, 280);

    return () => clearInterval(bootInterval);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const startIdleFeed = useCallback(() => {
    if (idleTimerRef.current) clearInterval(idleTimerRef.current);
    idleTimerRef.current = setInterval(() => {
      const msg = IDLE_MESSAGES[Math.floor(Math.random() * IDLE_MESSAGES.length)];
      addLine({ type: "idle", content: msg, severity: "info" });
    }, 4000 + Math.random() * 3000);
  }, [addLine]);

  // Auto-scroll only inside the terminal pane — scrollIntoView() was scrolling the whole page
  useEffect(() => {
    const el = feedRef.current;
    if (!el) return;
    el.scrollTop = el.scrollHeight;
  }, [lineCount]);

  const runTask = useCallback(
    async (task: AgentTask, target = "tneen.space") => {
      if (isRunning) return;
      const safeTarget = sanitizeAgentTarget(target);
      setIsRunning(true);
      setActiveTask(task);

      if (idleTimerRef.current) clearInterval(idleTimerRef.current);

      addLine({
        type: "input",
        content: `> execute --task ${task} --target ${safeTarget}`,
      });

      const gen = spawnAgent({ task, target: safeTarget, depth: "deep" });

      for await (const event of gen) {
        const agentEvent = event as AgentEvent;
        addLine({
          type: agentEvent.type === "finding" ? "finding" : "agent",
          content: agentEvent.message,
          severity: agentEvent.severity,
        });
        // Small visual pause between events
        await new Promise((r) => setTimeout(r, 80));
      }

      addLine({
        type: "system",
        content: "─".repeat(64),
        severity: "info",
      });

      setIsRunning(false);
      setActiveTask(null);
      startIdleFeed();
    },
    [isRunning, addLine, startIdleFeed]
  );

  const handleInput = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key !== "Enter") return;
    const line = sanitizeTerminalLine(input);
    if (!line) return;

    const parts = line.split(/\s+/);
    const taskMap: Record<string, AgentTask> = {
      recon: "recon",
      fuzz: "fuzzing",
      fuzzing: "fuzzing",
      scan: "vuln-scan",
      "vuln-scan": "vuln-scan",
      audit: "code-audit",
      identity: "identity-probe",
    };
    const cmd = parts[0].toLowerCase();
    const rawTarget = parts.slice(1).join(" ");
    const target = rawTarget ? sanitizeAgentTarget(rawTarget) : "tneen.space";

    if (taskMap[cmd]) {
      runTask(taskMap[cmd], target);
    } else {
      addLine({
        type: "system",
        content: `[ERROR]: Unknown command '${sanitizeCommandToken(cmd)}'. Try: recon, fuzz, scan, audit, identity`,
        severity: "warn",
      });
    }
    setInput("");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.3 }}
      className="glass-card glow-border-cyan w-full relative overflow-hidden"
    >
      {/* Header bar */}
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-[rgba(0,240,255,0.1)] bg-[rgba(0,240,255,0.03)]">
        <div className="flex items-center gap-3">
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-[#FF0055] shadow-[0_0_6px_#FF0055]" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#FF9500] shadow-[0_0_6px_#FF9500]" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#00F0FF] shadow-[0_0_6px_#00F0FF]" />
          </div>
          <span className="font-display text-[10px] tracking-[0.3em] text-[#00F0FF] uppercase">
            Global Command Center
          </span>
        </div>
        <div className="flex items-center gap-4">
          {isRunning && (
            <motion.div
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{ duration: 0.8, repeat: Infinity }}
              className="flex items-center gap-1.5 text-[10px] text-[#FF9500]"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-[#FF9500]" />
              <span>AGENT ACTIVE — {activeTask?.toUpperCase()}</span>
            </motion.div>
          )}
          <span className="text-[10px] text-[#2a5a6a] tabular-nums">
            {lineCount.toString().padStart(5, "0")} EVENTS
          </span>
        </div>
      </div>

      {/* Quick action bar */}
      <div className="flex items-center gap-2 px-4 py-2 border-b border-[rgba(0,240,255,0.06)] flex-wrap">
        <span className="text-[10px] text-[#2a5a6a] tracking-widest mr-1">SPAWN:</span>
        {QUICK_TASKS.map((qt) => (
          <button
            key={qt.task}
            onClick={() => runTask(qt.task)}
            disabled={isRunning}
            className="flex items-center gap-1 px-2.5 py-1 text-[10px] tracking-widest
                       border border-[rgba(0,240,255,0.15)] text-[#00b8cc]
                       hover:border-[#00F0FF] hover:text-[#00F0FF] hover:bg-[rgba(0,240,255,0.05)]
                       disabled:opacity-30 disabled:cursor-not-allowed
                       transition-all duration-200 rounded-[2px] uppercase font-mono"
          >
            {qt.icon}
            {qt.label}
          </button>
        ))}
      </div>

      {/* Terminal feed — ref scrolls this box only, never the document */}
      <div
        ref={feedRef}
        className="h-72 overflow-y-auto overflow-x-hidden p-4 space-y-0.5 font-mono text-[11px] leading-relaxed relative"
      >
        <div className="data-stream absolute inset-0 pointer-events-none" />
        <AnimatePresence initial={false}>
          {lines.map((line) => (
            <motion.div
              key={line.id}
              initial={{ opacity: 0, x: -4 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.15 }}
              className={`flex gap-3 ${getLineColor(line)}`}
            >
              <span className="text-[#1a3a4a] shrink-0 tabular-nums select-none">
                {line.timestamp.slice(11)}
              </span>
              <span className="break-all">{line.content}</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Input line */}
      <div className="flex items-center gap-2 px-4 py-2.5 border-t border-[rgba(0,240,255,0.1)] bg-[rgba(0,240,255,0.02)]">
        <ChevronRight className="w-3 h-3 text-[#00F0FF] shrink-0" />
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(stripControlCharsAndTruncate(e.target.value))}
          onKeyDown={handleInput}
          placeholder="recon tneen.space | fuzz | scan | audit | identity..."
          disabled={isRunning}
          maxLength={MAX_TERMINAL_INPUT_CHARS}
          className="flex-1 bg-transparent outline-none text-[11px] text-white font-mono
                     placeholder:text-[#1a3a4a] disabled:opacity-40"
          spellCheck={false}
          autoComplete="off"
        />
        <span className="term-cursor" />
      </div>
    </motion.div>
  );
}
