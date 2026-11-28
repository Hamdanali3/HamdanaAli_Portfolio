"use client";

import React, { useEffect, useState } from "react";
import {
  Activity,
  AlertTriangle,
  BellRing,
  CheckCircle2,
  Cpu,
  GraduationCap,
  Radio,
  ShieldAlert,
  Sparkles,
  Zap,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { SimulatorKind } from "@/data/portfolio";

/* ============================================================================
 * 1. SENTINEL CHITRAL — 8-VALLEY GLOF RISK & FCM MULTICAST PREVIEW
 * ============================================================================ */
const CHITRAL_VALLEYS = [
  {
    name: "Reshun",
    risk: "Watch",
    confidence: 0.84,
    note: "Glacial meltwater index elevated (+14%) above seasonal baseline.",
  },
  {
    name: "Golain",
    risk: "Watch",
    confidence: 0.79,
    note: "Moraine lake gauge reporting elevated afternoon inflow.",
  },
  {
    name: "Bumburet",
    risk: "Normal",
    confidence: 0.92,
    note: "Channel discharge within normal baseline; clear conditions.",
  },
  {
    name: "Rumbur",
    risk: "Normal",
    confidence: 0.9,
    note: "All valley stream gauges nominal; zero landslide triggers.",
  },
  {
    name: "Birir",
    risk: "Normal",
    confidence: 0.88,
    note: "Slope moisture stable across upper watershed.",
  },
  {
    name: "Mastuj",
    risk: "Advisory",
    confidence: 0.81,
    note: "Afternoon snowmelt surge forecast across upper basin.",
  },
  {
    name: "Yarkhun",
    risk: "Normal",
    confidence: 0.86,
    note: "Glacial basin temperature steady below alert threshold.",
  },
  {
    name: "Torkhow",
    risk: "503 Fail-Safe",
    confidence: 0,
    note: "Telemetry document missing → explicit HTTP 503 returned (never faked).",
  },
] as const;

function SentinelSimulator() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [broadcasting, setBroadcasting] = useState(false);
  const [deliveredCount, setDeliveredCount] = useState<number | null>(null);
  const active = CHITRAL_VALLEYS[selectedIdx];

  const triggerBroadcast = () => {
    if (broadcasting) return;
    setBroadcasting(true);
    setDeliveredCount(null);
    setTimeout(() => {
      setBroadcasting(false);
      setDeliveredCount(492);
    }, 320);
  };

  return (
    <div className="rounded-xl border border-hairline bg-surface-1 p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline pb-3">
        <div className="flex items-center gap-2 text-xs font-semibold text-ink">
          <Radio className="h-3.5 w-3.5 text-signal" />
          <span>8-Valley Risk Telemetry</span>
        </div>
        <span className="rounded-md bg-surface-2 px-2 py-0.5 font-mono text-[11px] text-ink-muted">
          firestore/valleyRisks
        </span>
      </div>

      {/* 8 Valley Selector Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {CHITRAL_VALLEYS.map((v, i) => {
          const isCurrent = i === selectedIdx;
          const statusDot =
            v.risk === "Watch" || v.risk === "503 Fail-Safe"
              ? "bg-amber-500"
              : v.risk === "Advisory"
              ? "bg-signal"
              : "bg-telemetry";
          return (
            <button
              key={v.name}
              type="button"
              onClick={() => {
                setSelectedIdx(i);
                setDeliveredCount(null);
              }}
              className={cn(
                "flex h-10 items-center justify-between rounded-lg border px-3 text-left text-xs transition-colors duration-150 cursor-pointer",
                isCurrent
                  ? "border-strong bg-surface-2 text-ink font-semibold"
                  : "border-hairline bg-canvas text-ink-secondary hover:text-ink"
              )}
            >
              <span className="truncate">{v.name}</span>
              <span
                aria-hidden="true"
                className={cn("h-2 w-2 shrink-0 rounded-full", statusDot)}
              />
            </button>
          );
        })}
      </div>

      {/* Selected Valley Readout */}
      <div className="rounded-xl border border-hairline bg-surface-2/60 p-4 space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="text-xs font-semibold text-ink">
              {active.name} Valley
            </div>
            <p className="text-xs text-ink-secondary mt-0.5 leading-relaxed">
              {active.note}
            </p>
          </div>
          <span
            className={cn(
              "shrink-0 rounded-md px-2.5 py-1 font-mono text-[11px] font-medium border",
              active.risk === "503 Fail-Safe"
                ? "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/25"
                : active.risk === "Watch"
                ? "bg-signal/10 text-signal border-signal/25"
                : active.risk === "Advisory"
                ? "bg-surface-1 text-ink border-hairline"
                : "bg-telemetry/10 text-telemetry border-telemetry/25"
            )}
          >
            {active.risk}
          </span>
        </div>

        <div className="space-y-1.5">
          <div className="flex justify-between font-mono text-[11px] text-ink-muted tabular-nums">
            <span>Model confidence</span>
            <span>
              {active.confidence > 0
                ? `${Math.round(active.confidence * 100)}%`
                : "HTTP 503 Unavailable"}
            </span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-surface-1">
            <div
              className="h-full rounded-full bg-signal transition-[width] duration-300 ease-out"
              style={{ width: `${active.confidence * 100}%` }}
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
          <button
            type="button"
            onClick={triggerBroadcast}
            disabled={active.risk === "503 Fail-Safe"}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-ink px-3.5 text-xs font-medium text-canvas transition-opacity hover:opacity-90 disabled:opacity-40 cursor-pointer"
          >
            <BellRing className="h-3.5 w-3.5" />
            <span>
              {broadcasting ? "Dispatching batch..." : "Simulate 500-Token Push"}
            </span>
          </button>
          {deliveredCount !== null && (
            <span className="font-mono text-[11px] text-telemetry tabular-nums">
              ✓ {deliveredCount}/500 delivered · 8 stale pruned
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * 2. GRIDPULSE — 177+ MW FLEET TELEMETRY & WORK ORDER LIFECYCLE
 * ============================================================================ */
type AlertStage = "open" | "acknowledged" | "work_order" | "resolved";

const FLEET_STEPS = [164.8, 165.4, 166.1, 165.2, 164.3, 165.9] as const;

function GridPulseSimulator() {
  const [tick, setTick] = useState(0);
  const [stage, setStage] = useState<AlertStage>("open");

  useEffect(() => {
    const id = setInterval(() => {
      setTick((prev) => (prev + 1) % FLEET_STEPS.length);
    }, 3000);
    return () => clearInterval(id);
  }, []);

  const fleetMw = FLEET_STEPS[tick];

  const advanceStage = () => {
    setStage((prev) =>
      prev === "open"
        ? "acknowledged"
        : prev === "acknowledged"
        ? "work_order"
        : prev === "work_order"
        ? "resolved"
        : "open"
    );
  };

  return (
    <div className="rounded-xl border border-hairline bg-surface-1 p-4 sm:p-5 space-y-4">
      <div className="flex items-center justify-between border-b border-hairline pb-3">
        <div className="flex items-center gap-2 text-xs font-semibold text-ink">
          <Zap className="h-3.5 w-3.5 text-telemetry" />
          <span>Chitral Renewable Fleet Control</span>
        </div>
        <span className="flex items-center gap-1.5 font-mono text-[11px] text-telemetry">
          <span className="h-1.5 w-1.5 rounded-full bg-telemetry" />
          <span>5s cadence</span>
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        <div className="sm:col-span-1 rounded-xl border border-hairline bg-surface-2/60 p-3.5">
          <div className="text-[11px] text-ink-muted">Total Output</div>
          <div className="mt-1 font-mono text-2xl font-semibold text-ink tabular-nums">
            {fleetMw.toFixed(1)}{" "}
            <span className="text-xs font-normal text-ink-muted">MW</span>
          </div>
          <div className="mt-1 font-mono text-[11px] text-telemetry tabular-nums">
            91.4% capacity factor
          </div>
        </div>

        <div className="sm:col-span-2 rounded-xl border border-hairline bg-surface-2/60 p-3.5 space-y-2 text-xs">
          <div className="flex justify-between gap-2">
            <span className="text-ink-secondary">Golen Gol Hydro</span>
            <span className="font-mono font-medium text-ink tabular-nums">
              104.2 / 108 MW
            </span>
          </div>
          <div className="flex justify-between gap-2">
            <span className="text-ink-secondary">Lawi Hydro Station</span>
            <span className="font-mono font-medium text-ink tabular-nums">
              52.6 / 69 MW
            </span>
          </div>
          <div className="flex justify-between gap-2">
            <span className="text-ink-secondary">Mastuj Solar &amp; Wind</span>
            <span className="font-mono font-medium text-telemetry tabular-nums">
              8.0 MW online
            </span>
          </div>
        </div>
      </div>

      {/* Closed-Loop Alert -> Kanban Work Order Lifecycle */}
      <div className="rounded-xl border border-hairline bg-surface-2/60 p-4 space-y-3">
        <div className="flex items-center gap-2">
          {stage === "resolved" ? (
            <CheckCircle2 className="h-4 w-4 text-telemetry shrink-0" />
          ) : (
            <AlertTriangle className="h-4 w-4 text-amber-500 shrink-0" />
          )}
          <span className="text-xs font-medium text-ink">
            {stage === "open" &&
              "Alert #A-109 · Reshun Micro-Hydro bearing temperature (78°C)"}
            {stage === "acknowledged" &&
              "Acknowledged by Shift Engineer · Inspecting Turbine Unit #2"}
            {stage === "work_order" &&
              "Work Order #WO-412 · In Progress on Field Crew Kanban"}
            {stage === "resolved" &&
              "Work Order Completed → Alert #A-109 automatically resolved"}
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            {(["open", "acknowledged", "work_order", "resolved"] as const).map(
              (s) => (
                <span
                  key={s}
                  className={cn(
                    "h-1.5 w-7 rounded-full transition-colors duration-200",
                    stage === s ? "bg-signal" : "bg-surface-1"
                  )}
                />
              )
            )}
          </div>

          <button
            type="button"
            onClick={advanceStage}
            className="h-9 rounded-lg bg-ink px-3.5 text-xs font-medium text-canvas transition-opacity hover:opacity-90 cursor-pointer"
          >
            {stage === "open" && "Acknowledge Alert →"}
            {stage === "acknowledged" && "Create Kanban Work Order →"}
            {stage === "work_order" && "Mark Work Order Done →"}
            {stage === "resolved" && "Reset Demo ↺"}
          </button>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * 3. EDGE-IIOTSET PP-PSFE — LEAKAGE AUDIT & 15-CLASS BENCHMARK
 * ============================================================================ */
function EdgeIIoTSimulator() {
  const [mode, setMode] = useState<"sanitized" | "leaky">("sanitized");

  const bars =
    mode === "sanitized"
      ? [
          {
            name: "XGBoost + PP-PSFE (Selected)",
            val: 96.49,
            highlight: true,
            note: "3.54 ms / 1k",
          },
          {
            name: "LightGBM + PP-PSFE",
            val: 96.33,
            highlight: false,
            note: "18.35 ms / 1k",
          },
          {
            name: "Random Forest",
            val: 94.38,
            highlight: false,
            note: "10.35 ms / 1k",
          },
          {
            name: "Logistic Regression",
            val: 84.87,
            highlight: false,
            note: "Web F1: 0.44",
          },
        ]
      : [
          {
            name: "Unaudited Leaky Model",
            val: 99.82,
            highlight: false,
            note: "Memorizes lab IPs",
          },
          {
            name: "Naive Column Drop (No PP-PSFE)",
            val: 78.4,
            highlight: false,
            note: "Web-attack F1 collapses",
          },
        ];

  return (
    <div className="rounded-xl border border-hairline bg-surface-1 p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline pb-3">
        <div className="flex items-center gap-2 text-xs font-semibold text-ink">
          <ShieldAlert className="h-3.5 w-3.5 text-signal" />
          <span>PP-PSFE 15-Class Benchmark</span>
        </div>

        <div className="inline-flex rounded-lg border border-hairline bg-surface-2 p-0.5 text-xs">
          <button
            type="button"
            aria-pressed={mode === "sanitized"}
            onClick={() => setMode("sanitized")}
            className={cn(
              "rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer",
              mode === "sanitized"
                ? "bg-surface-1 text-ink shadow-2xs"
                : "text-ink-muted hover:text-ink"
            )}
          >
            Sanitized (62 features)
          </button>
          <button
            type="button"
            aria-pressed={mode === "leaky"}
            onClick={() => setMode("leaky")}
            className={cn(
              "rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer",
              mode === "leaky"
                ? "bg-surface-1 text-ink shadow-2xs"
                : "text-ink-muted hover:text-ink"
            )}
          >
            Leakage Comparison
          </button>
        </div>
      </div>

      <div className="space-y-3">
        {bars.map((b) => (
          <div key={b.name} className="space-y-1.5">
            <div className="flex items-center justify-between text-xs tabular-nums gap-2">
              <span
                className={
                  b.highlight ? "font-semibold text-ink" : "text-ink-secondary"
                }
              >
                {b.name}
              </span>
              <span className="flex items-center gap-2.5 shrink-0 font-mono">
                <span className="text-[11px] text-ink-muted">{b.note}</span>
                <span
                  className={b.highlight ? "text-signal font-semibold" : "text-ink"}
                >
                  {b.val.toFixed(2)}%
                </span>
              </span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-surface-2">
              <div
                style={{ width: `${b.val}%` }}
                className={cn(
                  "h-full rounded-full transition-[width] duration-300 ease-out",
                  b.highlight
                    ? "bg-signal"
                    : mode === "leaky"
                    ? "bg-amber-500"
                    : "bg-ink-muted/50"
                )}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-hairline bg-surface-2/50 px-3.5 py-2 font-mono text-[11px] text-ink-secondary">
        <span className="flex items-center gap-1.5">
          <Cpu className="h-3.5 w-3.5 text-telemetry" />
          Flask API + Angular 22 · ROC-AUC 0.9991
        </span>
        <span>152,386 deduplicated flows</span>
      </div>
    </div>
  );
}

/* ============================================================================
 * 4. UNISELECTION v2.0 — ELIGIBILITY & DETERMINISTIC SYNC PREVIEW
 * ============================================================================ */
const MERIT_PROFILES = [
  {
    label: "92% Aggregate",
    matchedUnis: 248,
    scholarships: 11,
    topTrack: "CS & Software Eng (NUST, Air, FAST & Global)",
  },
  {
    label: "81% Aggregate",
    matchedUnis: 194,
    scholarships: 8,
    topTrack: "Accredited Engineering & Computing (HEC Tier-1)",
  },
  {
    label: "72% Aggregate",
    matchedUnis: 136,
    scholarships: 5,
    topTrack: "BS Computing, Business & International Pathways",
  },
] as const;

function UniSelectionSimulator() {
  const [profileIdx, setProfileIdx] = useState(0);
  const current = MERIT_PROFILES[profileIdx];

  return (
    <div className="rounded-xl border border-hairline bg-surface-1 p-4 sm:p-5 space-y-4">
      <div className="flex items-center justify-between border-b border-hairline pb-3">
        <div className="flex items-center gap-2 text-xs font-semibold text-ink">
          <GraduationCap className="h-3.5 w-3.5 text-signal" />
          <span>UniSelection v2.0 Eligibility Engine</span>
        </div>
        <span className="font-mono text-[11px] text-telemetry">
          SHA-256 Verified
        </span>
      </div>

      <div className="flex flex-wrap gap-2">
        {MERIT_PROFILES.map((p, idx) => (
          <button
            key={p.label}
            type="button"
            aria-pressed={profileIdx === idx}
            onClick={() => setProfileIdx(idx)}
            className={cn(
              "h-9 rounded-lg border px-3 text-xs font-medium transition-colors cursor-pointer",
              profileIdx === idx
                ? "border-ink bg-ink text-canvas"
                : "border-hairline bg-surface-2/50 text-ink-secondary hover:text-ink"
            )}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-xl border border-hairline bg-surface-2/60 p-3.5">
          <div className="text-[11px] text-ink-muted">Eligible Universities</div>
          <div className="mt-1 font-mono text-2xl font-semibold text-ink tabular-nums">
            {current.matchedUnis}{" "}
            <span className="text-xs font-normal text-ink-muted">/ 284</span>
          </div>
          <div className="mt-0.5 text-[11px] text-ink-secondary">
            266 HEC + 18 Global
          </div>
        </div>
        <div className="rounded-xl border border-hairline bg-surface-2/60 p-3.5">
          <div className="text-[11px] text-ink-muted">Matched Aid Schemes</div>
          <div className="mt-1 font-mono text-2xl font-semibold text-telemetry tabular-nums">
            {current.scholarships}{" "}
            <span className="text-xs font-normal text-ink-muted">/ 12</span>
          </div>
          <div className="mt-0.5 text-[11px] text-ink-secondary">
            13 Official Visa Portals
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between rounded-lg border border-hairline bg-surface-2/50 px-3.5 py-2 text-xs text-ink-secondary">
        <span className="flex items-center gap-1.5 truncate">
          <Sparkles className="h-3.5 w-3.5 shrink-0 text-signal" />
          <span className="truncate">{current.topTrack}</span>
        </span>
        <span className="shrink-0 font-mono text-[11px] text-telemetry ml-2">
          40/40 Tests
        </span>
      </div>
    </div>
  );
}

/* ============================================================================
 * 5. TASKFLOW — DUAL-SURFACE KANBAN & SANCTUM REST API PROBE
 * ============================================================================ */
const SPRINT_COLUMNS = [
  {
    name: "Backlog",
    tasks: ["PRD-04: Multi-tenant project scoping", "FEAT-12: Audit trail migrations"],
  },
  {
    name: "In Progress",
    tasks: ["AUTH-08: Sanctum bearer token gates", "KAN-14: Shared Blade policy bus"],
  },
  {
    name: "Done",
    tasks: ["POL-01: ProjectPolicy RBAC invariants", "TEST-16: 16/16 PHPUnit feature suite"],
  },
] as const;

function TaskFlowSimulator() {
  const [colIdx, setColIdx] = useState(1);
  const [probing, setProbing] = useState(false);
  const [probeResult, setProbeResult] = useState<{
    latency: number;
    status: number;
    gate: string;
  } | null>(null);

  const activeCol = SPRINT_COLUMNS[colIdx];

  const runSanctumProbe = () => {
    if (probing) return;
    setProbing(true);
    setProbeResult(null);
    setTimeout(() => {
      setProbing(false);
      setProbeResult({
        latency: 38,
        status: 200,
        gate: "ProjectPolicy::update → Granted",
      });
    }, 280);
  };

  return (
    <div className="rounded-xl border border-hairline bg-surface-1 p-4 sm:p-5 space-y-4">
      <div className="flex items-center justify-between border-b border-hairline pb-3">
        <div className="flex items-center gap-2 text-xs font-semibold text-ink">
          <Radio className="h-3.5 w-3.5 text-signal" />
          <span>TaskFlow · Sanctum REST &amp; Kanban</span>
        </div>
        <span className="font-mono text-[11px] text-telemetry">16/16 PHPUnit</span>
      </div>

      <div className="grid grid-cols-3 gap-1 rounded-lg border border-hairline bg-surface-2 p-1 text-xs">
        {SPRINT_COLUMNS.map((col, idx) => (
          <button
            key={col.name}
            type="button"
            aria-pressed={colIdx === idx}
            onClick={() => setColIdx(idx)}
            className={cn(
              "h-8 rounded-md font-medium transition-colors cursor-pointer text-center",
              colIdx === idx
                ? "bg-surface-1 text-ink shadow-2xs"
                : "text-ink-secondary hover:text-ink"
            )}
          >
            {col.name} ({col.tasks.length})
          </button>
        ))}
      </div>

      <div className="rounded-xl border border-hairline bg-surface-2/60 p-3.5 space-y-2">
        {activeCol.tasks.map((task) => (
          <div
            key={task}
            className="flex items-center gap-2 rounded-lg border border-hairline bg-surface-1 px-3 py-2 text-xs text-ink"
          >
            <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-telemetry" />
            <span className="truncate font-mono text-[11px]">{task}</span>
          </div>
        ))}
      </div>

      <div className="space-y-2">
        <button
          type="button"
          onClick={runSanctumProbe}
          disabled={probing}
          className="flex h-9 w-full items-center justify-center gap-2 rounded-lg bg-ink px-4 text-xs font-medium text-canvas transition-opacity hover:opacity-90 cursor-pointer disabled:opacity-50"
        >
          <Zap className="h-3.5 w-3.5" />
          <span>
            {probing ? "Probing Sanctum endpoint..." : "Test Sanctum RBAC Policy"}
          </span>
        </button>

        {probeResult && (
          <div className="flex items-center justify-between rounded-lg border border-telemetry/25 bg-telemetry/10 px-3 py-2 font-mono text-[11px] text-telemetry">
            <span>
              HTTP {probeResult.status} · {probeResult.latency} ms
            </span>
            <span>{probeResult.gate}</span>
          </div>
        )}
      </div>
    </div>
  );
}

/* ============================================================================
 * 6. FULL-STACK CRM — PIPELINE STAGE & STATE LIFECYCLE
 * ============================================================================ */
const CRM_STAGES = [
  { name: "Prospects", count: 18, value: "$42,500", winProb: 25 },
  { name: "Demo", count: 9, value: "$84,000", winProb: 55 },
  { name: "Contract", count: 4, value: "$126,000", winProb: 85 },
  { name: "Closed Won", count: 7, value: "$182,500", winProb: 100 },
] as const;

function CrmSimulator() {
  const [stageIdx, setStageIdx] = useState(1);
  const stage = CRM_STAGES[stageIdx];

  return (
    <div className="rounded-xl border border-hairline bg-surface-1 p-4 sm:p-5 space-y-4">
      <div className="flex items-center justify-between border-b border-hairline pb-3">
        <div className="flex items-center gap-2 text-xs font-semibold text-ink">
          <Activity className="h-3.5 w-3.5 text-signal" />
          <span>CRM Deal Pipeline State</span>
        </div>
        <span className="font-mono text-[11px] text-ink-muted">React 19 SPA</span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-1 rounded-lg border border-hairline bg-surface-2 p-1 text-xs">
        {CRM_STAGES.map((s, idx) => (
          <button
            key={s.name}
            type="button"
            aria-pressed={stageIdx === idx}
            onClick={() => setStageIdx(idx)}
            className={cn(
              "h-8 rounded-md px-2 font-medium transition-colors cursor-pointer text-center",
              stageIdx === idx
                ? "bg-surface-1 text-ink shadow-2xs"
                : "text-ink-secondary hover:text-ink"
            )}
          >
            {s.name}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-xl border border-hairline bg-surface-2/60 p-3.5">
          <div className="text-[11px] text-ink-muted">Active Deals</div>
          <div className="mt-1 font-mono text-2xl font-semibold text-ink tabular-nums">
            {stage.count}
          </div>
          <div className="mt-0.5 text-[11px] text-ink-secondary">
            Win probability: {stage.winProb}%
          </div>
        </div>
        <div className="rounded-xl border border-hairline bg-surface-2/60 p-3.5">
          <div className="text-[11px] text-ink-muted">Stage Volume</div>
          <div className="mt-1 font-mono text-2xl font-semibold text-signal tabular-nums">
            {stage.value}
          </div>
          <div className="mt-0.5 text-[11px] text-ink-secondary">
            Typed React Router state
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProjectSimulator({ kind }: { kind: SimulatorKind }) {
  switch (kind) {
    case "sentinel":
      return <SentinelSimulator />;
    case "gridpulse":
      return <GridPulseSimulator />;
    case "edge-iiot":
      return <EdgeIIoTSimulator />;
    case "uniselection":
      return <UniSelectionSimulator />;
    case "taskflow":
      return <TaskFlowSimulator />;
    case "crm":
      return <CrmSimulator />;
    default:
      return null;
  }
}
