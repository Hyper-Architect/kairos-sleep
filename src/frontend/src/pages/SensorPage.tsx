import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import type { SensorPayload } from "@/services/sensorService";
import { useSensorStore } from "@/stores/sensorStore";
import type { SensorReading } from "@/types/sleep";
import { AnimatePresence, motion, useSpring, useTransform } from "motion/react";
import type React from "react";
import { useEffect, useRef, useState } from "react";

// ─── Color constants ──────────────────────────────────────────────────────────
const CYAN = "oklch(0.75 0.22 200)";
const CYAN_DIM = "oklch(0.55 0.18 200)";
const ORANGE = "oklch(0.72 0.18 50)";
const GREEN = "oklch(0.70 0.18 150)";

// ─── SVG Sparkline ────────────────────────────────────────────────────────────
function Sparkline({
  values,
  color,
  min,
  max,
  width = 280,
  height = 52,
}: {
  values: number[];
  color: string;
  min: number;
  max: number;
  width?: number;
  height?: number;
}) {
  if (values.length < 2) {
    return (
      <div
        className="w-full rounded"
        style={{ height, background: "oklch(0.12 0.04 260 / 0.4)" }}
      />
    );
  }

  const range = max - min || 1;
  const PAD = 3;
  const pts = values.map((v, i) => ({
    x: PAD + (i / (values.length - 1)) * (width - PAD * 2),
    y: PAD + (1 - (v - min) / range) * (height - PAD * 2),
  }));

  const polyline = pts.map((p) => `${p.x},${p.y}`).join(" ");
  const areaPath = `M ${pts[0].x},${height} ${pts.map((p) => `L ${p.x},${p.y}`).join(" ")} L ${pts[pts.length - 1].x},${height} Z`;

  const gradId = `sg-${color.replace(/[^a-z0-9]/gi, "").slice(0, 8)}`;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="w-full"
      style={{ height }}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity={0.35} />
          <stop offset="100%" stopColor={color} stopOpacity={0} />
        </linearGradient>
      </defs>
      <path d={areaPath} fill={`url(#${gradId})`} />
      <polyline
        points={polyline}
        fill="none"
        stroke={color}
        strokeWidth={2}
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      {pts.length > 0 && (
        <circle
          cx={pts[pts.length - 1].x}
          cy={pts[pts.length - 1].y}
          r={3.5}
          fill={color}
          opacity={0.9}
        />
      )}
    </svg>
  );
}

// ─── Movement histogram ───────────────────────────────────────────────────────
function MovementHistogram({
  values,
  height = 52,
}: {
  values: number[];
  height?: number;
}) {
  const MAX_BARS = 30;
  const bars = values.slice(-MAX_BARS);
  const THRESHOLD = 0.5;

  if (bars.length === 0) {
    return (
      <div
        className="w-full rounded"
        style={{ height, background: "oklch(0.12 0.04 260 / 0.4)" }}
      />
    );
  }

  return (
    <div
      className="w-full flex items-end gap-px"
      style={{ height }}
      aria-hidden
    >
      {Array.from({ length: MAX_BARS }, (_, i) => {
        const val = bars[i] ?? 0;
        const pct = Math.max(4, val * 100);
        const isHigh = val > THRESHOLD;
        return (
          <div
            key={`bar-pos-${MAX_BARS - i}`}
            className="flex-1 rounded-t-sm"
            style={{
              height: `${pct}%`,
              background: isHigh
                ? `oklch(0.72 0.18 50 / ${0.6 + val * 0.4})`
                : `oklch(0.75 0.22 200 / ${0.25 + val * 0.55})`,
              transition: "height 0.15s ease-out",
            }}
          />
        );
      })}
    </div>
  );
}

// ─── Pulsing active dot ───────────────────────────────────────────────────────
function ActiveDot() {
  return (
    <span className="relative flex h-2 w-2">
      <motion.span
        animate={{ scale: [1, 2.2, 1], opacity: [0.7, 0, 0.7] }}
        transition={{
          duration: 1.6,
          repeat: Number.POSITIVE_INFINITY,
          type: "tween",
          ease: "easeOut",
        }}
        className="absolute inline-flex h-full w-full rounded-full"
        style={{ background: CYAN }}
      />
      <span
        className="relative inline-flex rounded-full h-2 w-2"
        style={{ background: CYAN }}
      />
    </span>
  );
}

// ─── Heartbeat pulse animation on the HR value ────────────────────────────────
function HeartbeatValue({
  value,
  unit,
  color,
}: {
  value: number | null;
  unit: string;
  color: string;
}) {
  return (
    <AnimatePresence mode="wait">
      {value !== null ? (
        <motion.div
          key={value}
          initial={{ opacity: 0.5, scale: 0.97, y: 3 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 450, damping: 28 }}
          className="flex items-baseline gap-1.5"
        >
          <span
            className="font-mono text-4xl font-bold leading-none"
            style={{ color }}
          >
            {typeof value === "number"
              ? value % 1 !== 0
                ? value.toFixed(2)
                : String(value)
              : "—"}
          </span>
          <span className="text-xs font-mono" style={{ color: `${color}99` }}>
            {unit}
          </span>
        </motion.div>
      ) : (
        <Skeleton
          className="h-10 w-28 rounded-lg"
          style={{ background: "oklch(0.14 0.04 260 / 0.5)" }}
        />
      )}
    </AnimatePresence>
  );
}

// ─── Cyan data update glow flash ──────────────────────────────────────────────
function useDataFlash(value: number | null): boolean {
  const [flash, setFlash] = useState(false);
  const prev = useRef<number | null>(null);
  useEffect(() => {
    if (value !== null && value !== prev.current) {
      prev.current = value;
      setFlash(true);
      const t = setTimeout(() => setFlash(false), 600);
      return () => clearTimeout(t);
    }
  }, [value]);
  return flash;
}

// ─── Heart Rate Card ──────────────────────────────────────────────────────────
function HeartRateCard({
  reading,
  history,
}: {
  reading: SensorReading | null;
  history: SensorReading[];
}) {
  const flash = useDataFlash(reading?.heartRate ?? null);
  const hrValues = history.map((r) => r.heartRate);
  const visibleMin = hrValues.length ? Math.min(...hrValues) : 55;
  const visibleMax = hrValues.length ? Math.max(...hrValues) : 85;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 26, delay: 0.1 }}
      data-ocid="sensor.heart_rate.card"
      className="rounded-2xl p-5 flex flex-col gap-4 relative overflow-hidden"
      style={{
        background: "oklch(0.10 0.06 260 / 0.60)",
        border: flash
          ? "1px solid oklch(0.75 0.22 200 / 0.55)"
          : "1px solid oklch(0.25 0.08 260 / 0.35)",
        backdropFilter: "blur(16px)",
        boxShadow: flash
          ? "0 0 28px oklch(0.75 0.22 200 / 0.20), inset 0 0 20px oklch(0.75 0.22 200 / 0.04)"
          : undefined,
      }}
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          {reading && <ActiveDot />}
          <span
            className="font-mono text-[10px] uppercase tracking-[0.22em]"
            style={{ color: CYAN_DIM }}
          >
            Cardiac Rhythm
          </span>
        </div>
        <span
          className="font-mono text-[9px] px-2 py-0.5 rounded-full"
          style={{
            background: "oklch(0.75 0.22 200 / 0.10)",
            color: CYAN_DIM,
            border: "1px solid oklch(0.75 0.22 200 / 0.25)",
          }}
        >
          55–85 BPM
        </span>
      </div>

      {/* Value */}
      <HeartbeatValue
        value={reading?.heartRate ?? null}
        unit="BPM"
        color={CYAN}
      />

      {/* Sparkline */}
      <Sparkline
        values={hrValues}
        color="oklch(0.75 0.22 200)"
        min={50}
        max={90}
      />

      {/* Min / Max */}
      <div className="flex gap-4">
        <span
          className="font-mono text-[9px]"
          style={{ color: "oklch(0.45 0.06 260)" }}
        >
          MIN: <span style={{ color: CYAN_DIM }}>{visibleMin}</span>
        </span>
        <span
          className="font-mono text-[9px]"
          style={{ color: "oklch(0.45 0.06 260)" }}
        >
          MAX: <span style={{ color: CYAN_DIM }}>{visibleMax}</span>
        </span>
      </div>
    </motion.div>
  );
}

// ─── Respiration Card ─────────────────────────────────────────────────────────
function RespirationCard({
  reading,
  history,
}: {
  reading: SensorReading | null;
  history: SensorReading[];
}) {
  const flash = useDataFlash(reading ? Math.round(reading.respiration) : null);
  const respValues = history.map((r) => r.respiration);
  const inNormal =
    reading !== null
      ? reading.respiration >= 12 && reading.respiration <= 20
      : true;
  const statusColor = inNormal ? GREEN : ORANGE;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 26, delay: 0.18 }}
      data-ocid="sensor.respiration.card"
      className="rounded-2xl p-5 flex flex-col gap-4 relative overflow-hidden"
      style={{
        background: "oklch(0.10 0.06 260 / 0.60)",
        border: flash
          ? "1px solid oklch(0.75 0.22 200 / 0.55)"
          : "1px solid oklch(0.25 0.08 260 / 0.35)",
        backdropFilter: "blur(16px)",
        boxShadow: flash
          ? "0 0 28px oklch(0.75 0.22 200 / 0.18), inset 0 0 18px oklch(0.75 0.22 200 / 0.03)"
          : undefined,
      }}
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          {reading && <ActiveDot />}
          <span
            className="font-mono text-[10px] uppercase tracking-[0.22em]"
            style={{ color: CYAN_DIM }}
          >
            Respiratory Rate
          </span>
        </div>
        <motion.span
          animate={{
            color: statusColor,
            borderColor: `${statusColor}40`,
            backgroundColor: `${statusColor}12`,
          }}
          transition={{ duration: 0.4 }}
          className="font-mono text-[9px] px-2 py-0.5 rounded-full border"
          style={{ color: statusColor, border: `1px solid ${statusColor}40` }}
        >
          {inNormal ? "NORMAL" : "⚠ OUTSIDE RANGE"}
        </motion.span>
      </div>

      {/* Value */}
      <HeartbeatValue
        value={reading ? reading.respiration : null}
        unit="/min"
        color={CYAN}
      />

      {/* Sparkline */}
      <Sparkline
        values={respValues}
        color="oklch(0.75 0.22 200)"
        min={10}
        max={22}
      />

      {/* Normal range indicator */}
      <div className="flex gap-4">
        <span
          className="font-mono text-[9px]"
          style={{ color: "oklch(0.45 0.06 260)" }}
        >
          NORMAL: <span style={{ color: statusColor }}>12–20 /min</span>
        </span>
      </div>
    </motion.div>
  );
}

// ─── Movement Index Card ──────────────────────────────────────────────────────
function MovementCard({
  reading,
  history,
}: {
  reading: SensorReading | null;
  history: SensorReading[];
}) {
  const flash = useDataFlash(
    reading ? Math.round(reading.movementIndex * 1000) : null,
  );
  const movValues = history.map((r) => r.movementIndex);
  const isHigh = reading !== null && reading.movementIndex > 0.5;
  const valueColor = isHigh ? ORANGE : CYAN;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 26, delay: 0.26 }}
      data-ocid="sensor.movement.card"
      className="rounded-2xl p-5 flex flex-col gap-4 relative overflow-hidden"
      style={{
        background: "oklch(0.10 0.06 260 / 0.60)",
        border: flash
          ? `1px solid ${isHigh ? "oklch(0.72 0.18 50 / 0.55)" : "oklch(0.75 0.22 200 / 0.55)"}`
          : "1px solid oklch(0.25 0.08 260 / 0.35)",
        backdropFilter: "blur(16px)",
        boxShadow:
          isHigh && flash
            ? "0 0 28px oklch(0.72 0.18 50 / 0.22), inset 0 0 18px oklch(0.72 0.18 50 / 0.04)"
            : flash
              ? "0 0 28px oklch(0.75 0.22 200 / 0.18)"
              : undefined,
      }}
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          {reading && <ActiveDot />}
          <span
            className="font-mono text-[10px] uppercase tracking-[0.22em]"
            style={{ color: CYAN_DIM }}
          >
            Somatic Activity
          </span>
        </div>
        <motion.span
          animate={{ color: isHigh ? ORANGE : CYAN_DIM }}
          transition={{ duration: 0.3 }}
          className="font-mono text-[9px] px-2 py-0.5 rounded-full"
          style={{
            background: isHigh
              ? "oklch(0.72 0.18 50 / 0.12)"
              : "oklch(0.75 0.22 200 / 0.10)",
            border: isHigh
              ? "1px solid oklch(0.72 0.18 50 / 0.30)"
              : "1px solid oklch(0.75 0.22 200 / 0.25)",
          }}
        >
          {isHigh ? "⚡ HIGH ACTIVITY" : "THRESHOLD 0.50"}
        </motion.span>
      </div>

      {/* Value */}
      <HeartbeatValue
        value={reading ? reading.movementIndex : null}
        unit="idx"
        color={valueColor}
      />

      {/* Histogram bars */}
      <div className="relative">
        <MovementHistogram values={movValues} />
        {/* Threshold line at 50% */}
        <div
          className="absolute w-full"
          style={{
            bottom: "50%",
            height: "1px",
            background: `${ORANGE}55`,
            borderTop: `1px dashed ${ORANGE}55`,
            pointerEvents: "none",
          }}
        />
      </div>

      <div className="flex gap-4">
        <span
          className="font-mono text-[9px]"
          style={{ color: "oklch(0.45 0.06 260)" }}
        >
          THRESHOLD: <span style={{ color: ORANGE }}>0.50</span>
        </span>
      </div>
    </motion.div>
  );
}

// ─── JSON Token renderer ──────────────────────────────────────────────────────
function JsonToken({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex gap-1">
      <span style={{ color: CYAN }}> &quot;{label}&quot;</span>
      <span style={{ color: "oklch(0.55 0.06 260)" }}>:</span>
      <span style={{ color: ORANGE }}>{value}</span>
      <span style={{ color: "oklch(0.35 0.04 260)" }}>,</span>
    </div>
  );
}

// ─── Live JSON Payload Panel ──────────────────────────────────────────────────
function LiveJsonPanel({ reading }: { reading: SensorReading | null }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 260, damping: 26, delay: 0.32 }}
      data-ocid="sensor.json-panel"
      className="rounded-2xl overflow-hidden"
      style={{
        background: "oklch(0.08 0.05 260 / 0.75)",
        border: "1px solid oklch(0.22 0.06 260 / 0.4)",
        backdropFilter: "blur(16px)",
      }}
    >
      {/* Panel Header */}
      <div
        className="flex items-center justify-between px-5 py-3"
        style={{
          borderBottom: "1px solid oklch(0.20 0.06 260 / 0.4)",
          background: "oklch(0.11 0.07 260 / 0.5)",
        }}
      >
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <div
              className="w-2.5 h-2.5 rounded-full"
              style={{ background: "oklch(0.60 0.18 22 / 0.7)" }}
            />
            <div
              className="w-2.5 h-2.5 rounded-full"
              style={{ background: "oklch(0.65 0.18 70 / 0.7)" }}
            />
            <div
              className="w-2.5 h-2.5 rounded-full"
              style={{ background: "oklch(0.60 0.18 150 / 0.7)" }}
            />
          </div>
          <span
            className="font-mono text-[10px] uppercase tracking-[0.22em] ml-2"
            style={{ color: CYAN_DIM }}
          >
            Live Payload — mmWave Schema
          </span>
        </div>
        {reading && (
          <span
            className="font-mono text-[9px]"
            style={{ color: "oklch(0.40 0.06 260)" }}
          >
            ts:{reading.timestamp}
          </span>
        )}
      </div>

      {/* JSON Body */}
      <div className="px-5 py-4">
        <AnimatePresence mode="wait">
          {reading ? (
            <motion.div
              key={reading.timestamp}
              initial={{ opacity: 0.4, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 500, damping: 35 }}
              className="font-mono text-[13px] leading-7"
            >
              <div style={{ color: "oklch(0.55 0.06 260)" }}>&#123;</div>
              <JsonToken label="heart_rate" value={String(reading.heartRate)} />
              <JsonToken
                label="respiration"
                value={String(reading.respiration)}
              />
              <JsonToken
                label="movement_index"
                value={String(reading.movementIndex)}
              />
              <div style={{ color: "oklch(0.55 0.06 260)" }}>
                <span style={{ color: CYAN }}> &quot;timestamp&quot;</span>
                <span style={{ color: "oklch(0.55 0.06 260)" }}>: </span>
                <span style={{ color: ORANGE }}>{reading.timestamp}</span>
              </div>
              <div style={{ color: "oklch(0.55 0.06 260)" }}>&#125;</div>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="font-mono text-sm"
              style={{ color: "oklch(0.35 0.04 260)" }}
            >
              {/* — awaiting telemetry stream — */}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Footer note */}
      <div
        className="px-5 py-3"
        style={{
          borderTop: "1px solid oklch(0.18 0.05 260 / 0.3)",
          background: "oklch(0.09 0.05 260 / 0.3)",
        }}
      >
        <p
          className="font-mono text-[10px]"
          style={{ color: "oklch(0.38 0.06 260)" }}
        >
          {/* Replace sensorService.generateMockReading() with{" "} */}
          <span style={{ color: CYAN_DIM }}>connectRealHardware(endpoint)</span>{" "}
          to go live
        </p>
      </div>
    </motion.div>
  );
}

// ─── Connection Status Banner ─────────────────────────────────────────────────
function ConnectionBanner({
  isPolling,
  lastUpdated,
  onStart,
  onStop,
}: {
  isPolling: boolean;
  lastUpdated: number | null;
  onStart: () => void;
  onStop: () => void;
}) {
  const timeSince = lastUpdated
    ? `${((Date.now() - lastUpdated) / 1000).toFixed(1)}s ago`
    : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 320, damping: 28 }}
      data-ocid="sensor.connection-banner"
      className="rounded-2xl px-5 py-4"
      style={{
        background: isPolling
          ? "oklch(0.10 0.08 200 / 0.45)"
          : "oklch(0.10 0.04 260 / 0.55)",
        border: isPolling
          ? "1px solid oklch(0.75 0.22 200 / 0.25)"
          : "1px solid oklch(0.22 0.06 260 / 0.35)",
        backdropFilter: "blur(16px)",
        boxShadow: isPolling
          ? "0 0 40px oklch(0.75 0.22 200 / 0.08)"
          : undefined,
        transition:
          "background 0.5s ease, border 0.5s ease, box-shadow 0.5s ease",
      }}
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        {/* Status text */}
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            {isPolling ? (
              <>
                <ActiveDot />
                <span
                  className="font-mono text-xs uppercase tracking-[0.18em] font-semibold"
                  style={{ color: CYAN }}
                >
                  ● Mock Sensors Active
                </span>
              </>
            ) : (
              <span
                className="font-mono text-xs uppercase tracking-[0.18em]"
                style={{ color: "oklch(0.42 0.06 260)" }}
              >
                ○ Sensor Idle
              </span>
            )}
          </div>
          <div className="flex flex-wrap gap-x-3 gap-y-0.5">
            <span
              className="font-mono text-[10px]"
              style={{ color: "oklch(0.40 0.06 260)" }}
            >
              Polling interval: <span style={{ color: CYAN_DIM }}>2000ms</span>
            </span>
            {timeSince && (
              <span
                className="font-mono text-[10px]"
                style={{ color: "oklch(0.38 0.05 260)" }}
              >
                Last update:{" "}
                <span style={{ color: CYAN_DIM }}>{timeSince}</span>
              </span>
            )}
          </div>
          <p
            className="font-mono text-[10px]"
            style={{ color: "oklch(0.32 0.06 260)" }}
          >
            Hardware endpoint:{" "}
            <span style={{ color: "oklch(0.50 0.08 260)" }}>PENDING</span>
            {" — "}
            <span style={{ color: "oklch(0.45 0.07 260)" }}>
              connectRealHardware()
            </span>
            {" ready for mmWave integration"}
          </p>
        </div>

        {/* Toggle button */}
        <Button
          type="button"
          data-ocid="sensor.toggle_button"
          onClick={isPolling ? onStop : onStart}
          className="font-mono text-sm px-5 py-2 rounded-xl tracking-wider"
          style={{
            background: isPolling
              ? "oklch(0.35 0.05 260 / 0.35)"
              : "oklch(0.55 0.15 50 / 0.85)",
            border: isPolling
              ? "1px solid oklch(0.40 0.07 260 / 0.5)"
              : "1px solid oklch(0.65 0.18 50 / 0.6)",
            color: isPolling ? "oklch(0.55 0.08 260)" : "oklch(0.10 0.03 260)",
            boxShadow: isPolling
              ? undefined
              : "0 0 20px oklch(0.65 0.18 50 / 0.25)",
          }}
          variant="outline"
        >
          {isPolling ? "STOP TELEMETRY" : "START TELEMETRY"}
        </Button>
      </div>
    </motion.div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function SensorPage() {
  const {
    currentReading,
    readingHistory,
    isPolling,
    lastUpdated,
    startPolling,
    stopPolling,
  } = useSensorStore();

  useEffect(() => {
    startPolling();
    return () => stopPolling();
  }, [startPolling, stopPolling]);

  return (
    <Layout stage="awake">
      <div className="px-4 pt-7 pb-10 max-w-2xl mx-auto space-y-5">
        {/* ── Page Header ─────────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: -18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 340, damping: 30 }}
          data-ocid="sensor.header"
          className="text-center space-y-1 pb-1"
        >
          <h1
            className="font-mono text-2xl font-bold uppercase tracking-[0.18em]"
            style={{ color: "oklch(0.90 0.04 260)" }}
          >
            Hardware Telemetry
          </h1>
          <p
            className="font-mono text-[10px] uppercase tracking-[0.28em]"
            style={{ color: CYAN, fontVariant: "small-caps" }}
          >
            Mock Sensors Active — mmWave Radar Ready
          </p>
        </motion.div>

        {/* ── Connection Banner ────────────────────────────────────────── */}
        <ConnectionBanner
          isPolling={isPolling}
          lastUpdated={lastUpdated}
          onStart={startPolling}
          onStop={stopPolling}
        />

        {/* ── Biometric Cards Grid ─────────────────────────────────────── */}
        <div
          className="grid grid-cols-1 gap-4"
          data-ocid="sensor.readings-grid"
        >
          <HeartRateCard reading={currentReading} history={readingHistory} />
          <RespirationCard reading={currentReading} history={readingHistory} />
          <MovementCard reading={currentReading} history={readingHistory} />
        </div>

        {/* ── Live JSON Payload ────────────────────────────────────────── */}
        <LiveJsonPanel reading={currentReading} />

        <div className="h-4" />
      </div>
    </Layout>
  );
}
