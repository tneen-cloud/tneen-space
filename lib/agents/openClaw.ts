/**
 * openClaw.ts — TNEEN.SPACE AI Agent Orchestration Layer
 *
 * Simulates the logic of spawning sub-agents for security reconnaissance,
 * API fuzzing, and vulnerability scanning tasks.
 * Designed to mirror the interface of an Anthropic Claude API integration.
 */

import { sanitizeAgentTarget } from "@/lib/security/terminal-input";

export type AgentTask = "recon" | "fuzzing" | "vuln-scan" | "identity-probe" | "code-audit";
export type AgentStatus = "idle" | "spawning" | "running" | "complete" | "error";

export interface AgentPayload {
  target: string;
  task: AgentTask;
  depth?: "surface" | "deep" | "full";
  options?: Record<string, unknown>;
}

export interface AgentEvent {
  timestamp: number;
  type: "spawn" | "log" | "finding" | "complete" | "error";
  agentId: string;
  message: string;
  severity?: "info" | "warn" | "critical";
  data?: Record<string, unknown>;
}

export interface AgentResult {
  agentId: string;
  task: AgentTask;
  target: string;
  status: AgentStatus;
  events: AgentEvent[];
  findings: Finding[];
  completedAt: number;
  durationMs: number;
}

export interface Finding {
  id: string;
  severity: "critical" | "high" | "medium" | "low" | "info";
  title: string;
  description: string;
  cvss?: number;
  remediation?: string;
}

const TASK_PROFILES: Record<AgentTask, { label: string; steps: string[]; findings: Finding[] }> = {
  recon: {
    label: "Network Reconnaissance",
    steps: [
      "Initializing passive DNS enumeration...",
      "Probing WHOIS and RDAP registries...",
      "Mapping ASN topology and BGP routes...",
      "Fingerprinting open ports via stealth SYN scan...",
      "Correlating certificate transparency logs...",
      "Building network topology graph...",
      "Recon phase complete. Handing off to analysis layer.",
    ],
    findings: [
      {
        id: "RCN-001",
        severity: "medium",
        title: "Exposed Admin Interface",
        description: "Port 8443 exposes an administrative panel without IP allowlisting.",
        remediation: "Restrict admin interface to VPN-only access via firewall rules.",
      },
      {
        id: "RCN-002",
        severity: "low",
        title: "Subdomain Enumeration Risk",
        description: "46 subdomains discovered via certificate transparency. 3 appear orphaned.",
        remediation: "Audit and decommission unused subdomains to reduce attack surface.",
      },
    ],
  },
  fuzzing: {
    label: "API Fuzzing",
    steps: [
      "Parsing OpenAPI/Swagger specification...",
      "Generating corpus of 2,400 fuzz vectors...",
      "Injecting malformed payloads into parameter endpoints...",
      "Testing boundary conditions and type confusion attacks...",
      "Probing for mass assignment vulnerabilities...",
      "Analyzing server responses for anomalous patterns...",
      "Fuzzing cycle complete. Compiling differential report.",
    ],
    findings: [
      {
        id: "FUZ-001",
        severity: "high",
        title: "Mass Assignment Vulnerability",
        description: "POST /api/users endpoint accepts undocumented `role` parameter, allowing privilege escalation.",
        cvss: 8.1,
        remediation: "Implement strict allowlist validation. Use DTOs to control accepted fields.",
      },
      {
        id: "FUZ-002",
        severity: "critical",
        title: "SQL Injection via Unparameterized Query",
        description: "GET /api/search?q= parameter is vulnerable to blind time-based SQLi.",
        cvss: 9.8,
        remediation: "Use parameterized queries or ORM. Never interpolate user input into SQL.",
      },
    ],
  },
  "vuln-scan": {
    label: "Vulnerability Scanning",
    steps: [
      "Loading CVE database snapshot (2025-Q1)...",
      "Fingerprinting software stack and library versions...",
      "Cross-referencing against NVD and OSV advisories...",
      "Testing for known exploit chains...",
      "Checking for misconfigurations in TLS/SSL configuration...",
      "Validating security headers and CSP policy...",
      "Scan complete. Severity matrix generated.",
    ],
    findings: [
      {
        id: "VSC-001",
        severity: "critical",
        title: "CVE-2024-XXXX: Prototype Pollution",
        description: "Installed version of `lodash@4.17.20` is vulnerable to prototype pollution.",
        cvss: 9.1,
        remediation: "Upgrade to lodash >= 4.17.21. Run `npm audit fix`.",
      },
      {
        id: "VSC-002",
        severity: "medium",
        title: "Missing Content-Security-Policy Header",
        description: "No CSP header configured, enabling XSS injection vectors.",
        remediation: "Configure a strict CSP. Start with 'default-src self' and expand as needed.",
      },
    ],
  },
  "identity-probe": {
    label: "Identity & Auth Probing",
    steps: [
      "Auditing OAuth 2.0 / OIDC flow configurations...",
      "Testing JWT signature algorithm confusion attacks...",
      "Probing session fixation and cookie security attributes...",
      "Attempting privilege escalation via IDOR patterns...",
      "Verifying MFA enforcement on all privilege levels...",
      "Checking for broken object-level authorization...",
      "Identity audit complete.",
    ],
    findings: [
      {
        id: "IDN-001",
        severity: "high",
        title: "JWT Algorithm Confusion (none Algorithm Accepted)",
        description: "Token verification endpoint accepts `alg: none`, allowing unsigned JWT forgery.",
        cvss: 8.8,
        remediation: "Explicitly reject 'none' algorithm. Pin to RS256 or ES256.",
      },
    ],
  },
  "code-audit": {
    label: "Static Code Audit",
    steps: [
      "Cloning repository and indexing AST...",
      "Running taint analysis on user-controlled data flows...",
      "Detecting hardcoded secrets and API keys...",
      "Scanning for insecure cryptographic primitives...",
      "Checking for path traversal and command injection patterns...",
      "Validating dependency supply chain integrity...",
      "Audit complete. SARIF report generated.",
    ],
    findings: [
      {
        id: "AUD-001",
        severity: "critical",
        title: "Hardcoded API Secret Detected",
        description: "AWS_SECRET_ACCESS_KEY found in plaintext in `config/production.js` line 42.",
        remediation: "Rotate the secret immediately. Use environment variables or a secrets manager.",
      },
      {
        id: "AUD-002",
        severity: "medium",
        title: "Insecure Random Number Generation",
        description: "Math.random() used for session token generation. Not cryptographically secure.",
        remediation: "Replace with crypto.getRandomValues() or Node.js crypto.randomBytes().",
      },
    ],
  },
};

function generateAgentId(): string {
  const prefix = "AGENT";
  const hex = Array.from({ length: 8 }, () =>
    Math.floor(Math.random() * 16).toString(16).toUpperCase()
  ).join("");
  return `${prefix}-${hex}`;
}

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Spawns a simulated AI security sub-agent for a given task.
 * Yields structured AgentEvent objects as the agent progresses.
 */
export async function* spawnAgent(
  payload: AgentPayload,
  onEvent?: (event: AgentEvent) => void
): AsyncGenerator<AgentEvent, AgentResult, unknown> {
  const agentId = generateAgentId();
  const startTime = Date.now();
  const profile = TASK_PROFILES[payload.task];
  const target = sanitizeAgentTarget(payload.target);
  const events: AgentEvent[] = [];

  const emit = (event: AgentEvent): AgentEvent => {
    events.push(event);
    onEvent?.(event);
    return event;
  };

  // Spawn acknowledgement
  const spawnEvent = emit({
    timestamp: Date.now(),
    type: "spawn",
    agentId,
    message: `[SYSTEM]: Spawning a sub-agent for ${profile.label}... Target: ${target}`,
    severity: "info",
  });
  yield spawnEvent;
  await delay(400);

  // Step-by-step execution
  for (const step of profile.steps) {
    const stepDelay = 600 + Math.random() * 900;
    await delay(stepDelay);

    const logEvent = emit({
      timestamp: Date.now(),
      type: "log",
      agentId,
      message: `[${agentId}]: ${step}`,
      severity: "info",
    });
    yield logEvent;
  }

  // Surface findings
  for (const finding of profile.findings) {
    await delay(300);

    const findingEvent = emit({
      timestamp: Date.now(),
      type: "finding",
      agentId,
      message: `[FINDING:${finding.severity.toUpperCase()}] ${finding.title}`,
      severity: finding.severity === "critical" || finding.severity === "high" ? "critical" : "warn",
      data: { finding },
    });
    yield findingEvent;
  }

  // Completion
  const completeEvent = emit({
    timestamp: Date.now(),
    type: "complete",
    agentId,
    message: `[SYSTEM]: Agent ${agentId} mission complete. ${profile.findings.length} findings logged.`,
    severity: "info",
  });
  yield completeEvent;

  const result: AgentResult = {
    agentId,
    task: payload.task,
    target,
    status: "complete",
    events,
    findings: profile.findings,
    completedAt: Date.now(),
    durationMs: Date.now() - startTime,
  };

  return result;
}

/**
 * Convenience wrapper — runs a full agent task and returns final result.
 * Use spawnAgent() directly for streaming event updates.
 */
export async function runAgent(
  payload: AgentPayload,
  onEvent?: (event: AgentEvent) => void
): Promise<AgentResult> {
  const gen = spawnAgent(payload, onEvent);
  let result: AgentResult | undefined;

  for await (const event of gen) {
    void event;
  }

  const finalValue = await gen.return(undefined as unknown as AgentResult);
  result = finalValue.value as AgentResult;

  return (
    result ?? {
      agentId: "UNKNOWN",
      task: payload.task,
      target: sanitizeAgentTarget(payload.target),
      status: "error",
      events: [],
      findings: [],
      completedAt: Date.now(),
      durationMs: 0,
    }
  );
}
