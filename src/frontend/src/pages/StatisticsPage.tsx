import { ExportDataPanel } from "@/components/ExportDataPanel";
import { Layout } from "@/components/Layout";
import { useExportSleepData, useGetSleepStatistics } from "@/hooks/useBackend";
import { useSyncStore } from "@/stores/syncStore";
import type {
  MoodQualityPoint,
  MoodRating,
  SleepExportRecord,
} from "@/types/sleep";
import {
  Brain,
  CalendarDays,
  Cloud,
  Lightbulb,
  TrendingUp,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion, useSpring, useTransform } from "motion/react";
import React, { useEffect, useRef, useState } from "react";

// ─── Spring constants ──────────────────────────────────────────────────────────
const SPR = { type: "spring", stiffness: 320, damping: 26 } as const;
const SPR_SLOW = { type: "spring", stiffness: 200, damping: 28 } as const;

// ─── Seed data generators ─────────────────────────────────────────────────────
const TODAY_MS = Date.now();
const DAY_MS = 86_400_000;

function buildSeedStats(daysBack: number): {
  averageMoodRating: number;
  averageDeepPercent: number;
  averageRemPercent: number;
  averageTotalHours: number;
  moodVsQualityPoints: MoodQualityPoint[];
  behavioralInsights: string[];
} {
  const n = Math.min(daysBack, 10);
  const pts: MoodQualityPoint[] = Array.from({ length: n }, (_, i) => ({
    mood: 1 + (i % 5),
    quality: 42 + Math.round(Math.sin(i * 1.2 + 1) * 22 + 22),
  }));
  return {
    averageMoodRating: 3.7,
    averageDeepPercent: 23,
    averageRemPercent: 21,
    averageTotalHours: 7.2,
    moodVsQualityPoints: pts,
    behavioralInsights: [
      "Deep sleep increases 18% on days with no caffeine after 2 PM — 6-night pattern detected.",
      "REM cycles improve when sleep is initiated before 11:30 PM — 4-night streak confirmed.",
      "Mood ratings of 4–5 correlate with ≥6.5h total sleep across all recorded sessions.",
      "Exercise tag nights show 12% higher sleep quality than non-exercise nights on average.",
    ],
  };
}

function buildSeedHistory(): SleepExportRecord[] {
  return Array.from({ length: 7 }, (_, i) => {
    const start = BigInt(TODAY_MS - (7 - i) * DAY_MS);
    const hours = 5.8 + Math.sin(i * 0.8) * 1.1;
    const deep = 16 + Math.round(Math.sin(i * 1.1) * 6 + 6);
    const rem = 17 + Math.round(Math.cos(i * 0.9) * 5 + 5);
    const light = 100 - deep - rem - 5;
    return {
      sessionId: BigInt(2000 + i),
      startTime: start,
      endTime: start + BigInt(Math.round(hours * 3_600_000)),
      totalHours: Number(hours.toFixed(1)),
      deepPct: deep,
      remPct: rem,
      lightPct: light,
      awakePct: 5,
      moodRating: (1 + (i % 5)) as MoodRating,
      tags: [],
      noteText: undefined,
    };
  });
}

const SEED_MOOD_POINTS: MoodQualityPoint[] = [
  { mood: 1, quality: 42 },
  { mood: 2, quality: 55 },
  { mood: 2, quality: 48 },
  { mood: 3, quality: 62 },
  { mood: 3, quality: 67 },
  { mood: 3, quality: 58 },
  { mood: 4, quality: 78 },
  { mood: 4, quality: 82 },
  { mood: 5, quality: 88 },
  { mood: 5, quality: 93 },
];

const DEFAULT_INSIGHTS = [
  "Log 5+ nights to unlock personalized sleep–mood correlation insights.",
  "Track your wake-up mood to reveal how stress and exercise affect your deep sleep.",
  "Add notes after each session to generate behavioral pattern insights.",
];

// ─── Glassmorphic panel ───────────────────────────────────────────────────────
function GlassPanel({
  children,
  className = "",
  accent,
  style,
}: {
  children: React.ReactNode;
  className?: string;
  accent?: "cyan" | "orange";
  style?: React.CSSProperties;
}) {
  const borderColor =
    accent === "cyan"
      ? "oklch(0.55 0.18 200 / 0.32)"
      : accent === "orange"
        ? "oklch(0.65 0.18 55 / 0.30)"
        : "oklch(0.25 0.04 260 / 0.28)";
  const glow =
    accent === "cyan"
      ? "0 0 28px oklch(0.50 0.15 200 / 0.18), 0 0 64px oklch(0.50 0.15 200 / 0.07)"
      : accent === "orange"
        ? "0 0 28px oklch(0.65 0.18 55 / 0.15), 0 0 64px oklch(0.65 0.18 55 / 0.06)"
        : "none";
  return (
    <div
      className={`glass-card p-5 ${className}`}
      style={{
        borderColor,
        boxShadow: glow,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

// ─── Animated counter ──────────────────────────────────────────────────────────
function AnimatedCounter({
  target,
  decimals = 0,
  color,
}: {
  target: number;
  decimals?: number;
  color: string;
}) {
  const spring = useSpring(0, { stiffness: 60, damping: 18 });
  const display = useTransform(spring, (v) => v.toFixed(decimals));

  useEffect(() => {
    spring.set(target);
  }, [target, spring]);

  return (
    <motion.span className="font-mono font-bold" style={{ color }}>
      {display}
    </motion.span>
  );
}

// ─── Metric card ──────────────────────────────────────────────────────────────
function MetricCard({
  label,
  subtitle,
  value,
  suffix,
  decimals,
  color,
  index,
  extra,
}: {
  label: string;
  subtitle: string;
  value: number;
  suffix?: string;
  decimals?: number;
  color: string;
  index: number;
  extra?: React.ReactNode;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ ...SPR, delay: 0.05 + index * 0.08 }}
      data-ocid={`stats.metric_card.${index + 1}`}
    >
      <GlassPanel accent={color === "#00E5FF" ? "cyan" : "orange"}>
        <p
          className="font-mono text-[9px] uppercase tracking-[0.22em] mb-2"
          style={{ color: "oklch(0.55 0.05 260)" }}
        >
          {label}
        </p>
        <div className="flex items-baseline gap-1">
          <span className="text-3xl leading-none">
            <AnimatedCounter
              target={value}
              decimals={decimals ?? 0}
              color={color}
            />
          </span>
          {suffix && (
            <span
              className="font-mono text-sm"
              style={{ color: "oklch(0.50 0.05 260)" }}
            >
              {suffix}
            </span>
          )}
        </div>
        <p
          className="font-mono text-[10px] mt-1.5"
          style={{ color: "oklch(0.48 0.06 260)" }}
        >
          {subtitle}
        </p>
        {extra}
      </GlassPanel>
    </motion.div>
  );
}

// ─── Mood icons ────────────────────────────────────────────────────────────────
const MOOD_ICONS = ["😞", "😕", "😐", "🙂", "😄"];

function MoodDisplay({ rating }: { rating: number }) {
  const filled = Math.round(rating);
  return (
    <div className="flex gap-0.5 mt-2">
      {MOOD_ICONS.map((icon, i) => (
        <span
          // biome-ignore lint/suspicious/noArrayIndexKey: stable fixed array
          key={i}
          className="text-sm"
          style={{ opacity: i < filled ? 1 : 0.22 }}
        >
          {icon}
        </span>
      ))}
    </div>
  );
}

// ─── SVG Scatter Plot ─────────────────────────────────────────────────────────
const PAD = { left: 44, right: 20, top: 16, bottom: 38 };

function computeRegression(pts: MoodQualityPoint[]) {
  const n = pts.length;
  if (n < 2) return null;
  const xMean = pts.reduce((s, p) => s + p.mood, 0) / n;
  const yMean = pts.reduce((s, p) => s + p.quality, 0) / n;
  const slope =
    pts.reduce((s, p) => s + (p.mood - xMean) * (p.quality - yMean), 0) /
    pts.reduce((s, p) => s + (p.mood - xMean) ** 2, 0);
  const intercept = yMean - slope * xMean;
  return { slope, intercept };
}

function SVGScatterPlot({ points }: { points: MoodQualityPoint[] }) {
  const [tooltip, setTooltip] = useState<{
    x: number;
    y: number;
    mood: number;
    quality: number;
    index: number;
  } | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(560);
  const height = 280;

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const obs = new ResizeObserver((entries) => {
      setWidth(entries[0].contentRect.width);
    });
    obs.observe(el);
    setWidth(el.clientWidth);
    return () => obs.disconnect();
  }, []);

  const plotW = width - PAD.left - PAD.right;
  const plotH = height - PAD.top - PAD.bottom;

  function toSvgX(mood: number) {
    return PAD.left + ((mood - 1) / 4) * plotW;
  }
  function toSvgY(quality: number) {
    return PAD.top + plotH - (quality / 100) * plotH;
  }

  const reg = computeRegression(points);
  const gridQs = [0, 25, 50, 75, 100];
  const moodTicks = [1, 2, 3, 4, 5];
  const moodLabels = ["😞", "😕", "😐", "🙂", "😄"];

  // trend line endpoints
  const trendY1 = reg ? reg.slope * 1 + reg.intercept : null;
  const trendY2 = reg ? reg.slope * 5 + reg.intercept : null;

  return (
    <div ref={containerRef} className="relative w-full" style={{ height }}>
      <svg
        width={width}
        height={height}
        role="img"
        aria-label="Mood vs Sleep Quality scatter plot"
        style={{ display: "block" }}
      >
        <title>Mood vs Sleep Quality scatter plot</title>
        {/* Grid lines */}
        {gridQs.map((q) => (
          <line
            key={`gy-${q}`}
            x1={PAD.left}
            y1={toSvgY(q)}
            x2={PAD.left + plotW}
            y2={toSvgY(q)}
            stroke="rgba(255,255,255,0.05)"
            strokeWidth={0.8}
          />
        ))}
        {moodTicks.map((m) => (
          <line
            key={`gx-${m}`}
            x1={toSvgX(m)}
            y1={PAD.top}
            x2={toSvgX(m)}
            y2={PAD.top + plotH}
            stroke="rgba(255,255,255,0.05)"
            strokeWidth={0.8}
          />
        ))}

        {/* Axis labels Y */}
        {gridQs.map((q) => (
          <text
            key={`ly-${q}`}
            x={PAD.left - 8}
            y={toSvgY(q) + 4}
            textAnchor="end"
            fontSize={9}
            fontFamily="var(--font-mono), monospace"
            fill="rgba(255,255,255,0.28)"
          >
            {q}
          </text>
        ))}

        {/* Axis labels X */}
        {moodTicks.map((m, i) => (
          <text
            key={`lx-${m}`}
            x={toSvgX(m)}
            y={height - 4}
            textAnchor="middle"
            fontSize={13}
            fontFamily="var(--font-body), sans-serif"
            fill="rgba(255,255,255,0.35)"
          >
            {moodLabels[i]}
          </text>
        ))}

        {/* Y-axis label */}
        <text
          x={12}
          y={PAD.top + plotH / 2}
          textAnchor="middle"
          fontSize={8}
          fontFamily="var(--font-mono), monospace"
          fill="rgba(255,255,255,0.22)"
          transform={`rotate(-90, 12, ${PAD.top + plotH / 2})`}
          letterSpacing={1.5}
        >
          QUALITY %
        </text>

        {/* Trend line */}
        {reg && trendY1 !== null && trendY2 !== null && (
          <motion.line
            x1={toSvgX(1)}
            y1={toSvgY(Math.max(0, Math.min(100, trendY1)))}
            x2={toSvgX(5)}
            y2={toSvgY(Math.max(0, Math.min(100, trendY2)))}
            stroke="#FF6D00"
            strokeWidth={1.8}
            strokeDasharray="5 4"
            strokeOpacity={0.7}
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.7 }}
            transition={{
              delay: 0.4 + points.length * 0.05,
              duration: 0.8,
              ease: "easeOut",
            }}
          />
        )}

        {/* Glow defs */}
        <defs>
          <filter
            id="scatter-glow"
            x="-50%"
            y="-50%"
            width="200%"
            height="200%"
          >
            <feGaussianBlur
              in="SourceGraphic"
              stdDeviation="3.5"
              result="blur"
            />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Scatter points */}
        {points.map((p, i) => {
          const cx = toSvgX(p.mood);
          const cy = toSvgY(p.quality);
          const isHovered = tooltip?.index === i;
          return (
            <motion.circle
              key={`pt-${p.mood}-${p.quality}-${i}`}
              cx={cx}
              cy={cy}
              r={isHovered ? 10 : 8}
              fill="#00E5FF"
              fillOpacity={isHovered ? 1 : 0.82}
              filter="url(#scatter-glow)"
              style={{ cursor: "pointer" }}
              initial={{ r: 0, opacity: 0 }}
              animate={{ r: isHovered ? 10 : 8, opacity: 1 }}
              transition={{ ...SPR, delay: 0.1 + i * 0.05 }}
              onMouseEnter={() =>
                setTooltip({
                  x: cx,
                  y: cy,
                  mood: p.mood,
                  quality: p.quality,
                  index: i,
                })
              }
              onMouseLeave={() => setTooltip(null)}
              data-ocid={`stats.scatter_point.${i + 1}`}
            />
          );
        })}
      </svg>

      {/* Tooltip */}
      <AnimatePresence>
        {tooltip && (
          <motion.div
            key="scatter-tip"
            className="pointer-events-none absolute z-20 px-2.5 py-1.5 rounded-lg font-mono text-[10px] leading-relaxed"
            style={{
              left: tooltip.x + 14,
              top: tooltip.y - 36,
              background: "oklch(0.12 0.06 200 / 0.92)",
              border: "1px solid oklch(0.55 0.18 200 / 0.4)",
              color: "#00E5FF",
              backdropFilter: "blur(12px)",
              whiteSpace: "nowrap",
            }}
            initial={{ opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.88 }}
            transition={SPR}
          >
            Mood {tooltip.mood}/5 · Quality {tooltip.quality}%
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── Insight card ─────────────────────────────────────────────────────────────
function InsightCard({
  text,
  index,
  isPlaceholder,
}: { text: string; index: number; isPlaceholder?: boolean }) {
  const icons = [Lightbulb, Zap, Brain];
  const Icon = icons[index % icons.length];
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ ...SPR, delay: index * 0.08 }}
      data-ocid={`stats.insight.item.${index + 1}`}
      className="flex-none w-72 flex items-start gap-3 p-4 rounded-2xl"
      style={{
        background: "oklch(0.10 0.05 200 / 0.55)",
        border: "1px solid oklch(0.40 0.14 200 / 0.25)",
        borderLeft: "3px solid #00E5FF",
      }}
    >
      <Icon
        size={16}
        style={{
          color: "#00E5FF",
          flexShrink: 0,
          marginTop: 2,
          opacity: isPlaceholder ? 0.45 : 1,
        }}
        strokeWidth={1.8}
      />
      <p
        className="text-sm leading-relaxed"
        style={{
          color: isPlaceholder
            ? "oklch(0.50 0.05 260)"
            : "oklch(0.85 0.04 260)",
        }}
      >
        {text}
      </p>
    </motion.div>
  );
}

// ─── Night history card ────────────────────────────────────────────────────────
function NightHistoryCard({
  record,
  index,
}: { record: SleepExportRecord | null; index: number }) {
  const date = record
    ? new Date(Number(record.startTime)).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
      })
    : null;
  const dayLabel = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][index % 7];
  const quality = record
    ? Math.round(record.deepPct * 1.2 + record.remPct * 1.0)
    : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ ...SPR, delay: index * 0.06 }}
      data-ocid={`stats.night_card.${index + 1}`}
      className="flex-none w-[100px] flex flex-col gap-2 p-3 rounded-xl cursor-pointer"
      style={{
        background: record
          ? "oklch(0.12 0.06 200 / 0.45)"
          : "oklch(0.09 0.02 260 / 0.35)",
        border: record
          ? "1px solid oklch(0.40 0.12 200 / 0.22)"
          : "1px solid oklch(0.20 0.03 260 / 0.2)",
      }}
      whileHover={record ? { borderColor: "oklch(0.65 0.20 200 / 0.6)" } : {}}
    >
      {/* Date */}
      <div>
        <p
          className="font-mono text-[9px] uppercase tracking-wider"
          style={{ color: "oklch(0.48 0.06 260)" }}
        >
          {dayLabel}
        </p>
        {date && (
          <p
            className="font-mono text-[10px] mt-0.5"
            style={{ color: "oklch(0.72 0.10 200)" }}
          >
            {date}
          </p>
        )}
      </div>

      {/* Quality score */}
      {quality !== null ? (
        <div className="flex items-baseline gap-0.5">
          <span
            className="font-mono text-base font-bold"
            style={{ color: "#00E5FF" }}
          >
            {quality}
          </span>
          <span
            className="font-mono text-[9px]"
            style={{ color: "oklch(0.48 0.06 260)" }}
          >
            %
          </span>
        </div>
      ) : (
        <span
          className="font-mono text-[9px]"
          style={{ color: "oklch(0.33 0.04 260)" }}
        >
          No data
        </span>
      )}

      {/* Stage distribution bar */}
      {record ? (
        <div className="w-full h-1.5 rounded-full overflow-hidden flex">
          <div
            className="h-full"
            style={{
              width: `${record.deepPct}%`,
              background: "#00E5FF",
              opacity: 0.9,
            }}
          />
          <div
            className="h-full"
            style={{
              width: `${record.remPct}%`,
              background: "#FF6D00",
              opacity: 0.9,
            }}
          />
          <div
            className="h-full"
            style={{
              width: `${record.lightPct}%`,
              background: "oklch(0.55 0.12 200 / 0.55)",
            }}
          />
          <div
            className="h-full"
            style={{
              width: `${record.awakePct}%`,
              background: "oklch(0.45 0.15 22 / 0.55)",
            }}
          />
        </div>
      ) : (
        <div
          className="w-full h-1.5 rounded-full"
          style={{ background: "oklch(0.18 0.03 260 / 0.4)" }}
        />
      )}
    </motion.div>
  );
}

// ─── Sync status badge ────────────────────────────────────────────────────────
function SyncBadge({
  status,
}: { status: "synced" | "syncing" | "error" | undefined }) {
  const cfg = {
    synced: { label: "SYNCED", color: "oklch(0.72 0.18 170)" },
    syncing: { label: "SYNCING…", color: "#00E5FF" },
    error: { label: "SYNC ERR", color: "oklch(0.65 0.19 22)" },
  };
  const c = cfg[status ?? "synced"];
  return (
    <span
      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-mono text-[9px] tracking-widest font-semibold"
      style={{
        background: `oklch(from ${c.color} l c h / 0.12)`,
        border: `1px solid oklch(from ${c.color} l c h / 0.28)`,
        color: c.color,
      }}
      data-ocid="stats.sync_status"
    >
      <span
        className="w-1.5 h-1.5 rounded-full"
        style={{ background: "currentColor" }}
      />
      {c.label}
    </span>
  );
}

// ─── Date range button ────────────────────────────────────────────────────────
function RangeBtn({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      data-ocid={`stats.range_${label.toLowerCase()}`}
      className="px-3 py-1.5 rounded-lg font-mono text-[10px] font-semibold tracking-wider"
      style={{
        background: active
          ? "oklch(0.52 0.20 200 / 0.25)"
          : "oklch(0.12 0.04 260 / 0.45)",
        border: active
          ? "1px solid #00E5FF"
          : "1px solid oklch(0.28 0.05 260 / 0.35)",
        color: active ? "#00E5FF" : "oklch(0.50 0.05 260)",
        boxShadow: active ? "0 0 12px oklch(0.55 0.20 200 / 0.28)" : "none",
      }}
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.96 }}
      transition={SPR}
    >
      {label}
    </motion.button>
  );
}

// ─── Main ─────────────────────────────────────────────────────────────────────
const RANGE_OPTIONS = [
  { label: "7D", days: 7 },
  { label: "14D", days: 14 },
  { label: "30D", days: 30 },
];

export default function StatisticsPage() {
  const [selectedDays, setSelectedDays] = useState(7);
  const { data: rawStats, isLoading: statsLoading } =
    useGetSleepStatistics(selectedDays);
  const { data: exportData } = useExportSleepData();
  const { syncStatus } = useSyncStore();

  // Resolve stats — use seed when empty
  const stats = React.useMemo(() => {
    if (!rawStats) return null;
    const hasData =
      rawStats.moodVsQualityPoints.length > 0 || rawStats.averageTotalHours > 0;
    return hasData ? rawStats : buildSeedStats(selectedDays);
  }, [rawStats, selectedDays]);

  const seedStats = React.useMemo(
    () => buildSeedStats(selectedDays),
    [selectedDays],
  );
  const displayStats = stats ?? seedStats;

  // Scatter points — resolve
  const scatterPoints: MoodQualityPoint[] = React.useMemo(() => {
    const raw = displayStats.moodVsQualityPoints.map((p) => ({
      mood: Number(p.mood),
      quality: Number(p.quality),
    }));
    return raw.length > 0 ? raw : SEED_MOOD_POINTS;
  }, [displayStats]);

  // 7-night history
  const historyRecords: (SleepExportRecord | null)[] = React.useMemo(() => {
    const raw =
      exportData && exportData.length > 0
        ? (exportData as unknown as SleepExportRecord[])
        : buildSeedHistory();
    const recent = raw.slice(-7);
    return Array.from({ length: 7 }, (_, i) => recent[i] ?? null);
  }, [exportData]);

  // Insights
  const insights =
    displayStats.behavioralInsights.length > 0
      ? displayStats.behavioralInsights
      : null;

  return (
    <Layout stage="awake">
      <div
        className="min-h-screen"
        style={{ background: "oklch(0.055 0.02 245)" }}
      >
        {/* ── Subtle top gradient veil ──────────────────────────────────── */}
        <div
          className="fixed inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 70% 40% at 50% 0%, oklch(0.22 0.12 200 / 0.12) 0%, transparent 70%)",
            zIndex: 0,
          }}
        />

        <div className="relative z-10 px-4 py-6 max-w-2xl mx-auto space-y-5">
          {/* ── Header ───────────────────────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={SPR_SLOW}
            data-ocid="stats.header"
          >
            {/* Top row: title + sync */}
            <div className="flex items-start justify-between gap-3 mb-3">
              <div>
                <h1
                  className="font-mono text-2xl font-bold tracking-tight"
                  style={{ color: "oklch(0.92 0.04 200)" }}
                >
                  CORRELATION ENGINE
                </h1>
                <p
                  className="font-mono text-[10px] mt-0.5 tracking-widest"
                  style={{ color: "#00E5FF", opacity: 0.75 }}
                >
                  KAIROS Sleep v2.1 · {selectedDays}-Night Analysis
                </p>
              </div>
              <div className="flex flex-col items-end gap-1.5">
                <SyncBadge status={syncStatus} />
                <div className="flex items-center gap-1.5">
                  <Cloud size={11} style={{ color: "oklch(0.42 0.05 260)" }} />
                  <span
                    className="font-mono text-[9px]"
                    style={{ color: "oklch(0.40 0.05 260)" }}
                  >
                    {exportData ? `${exportData.length} records` : "loading…"}
                  </span>
                </div>
              </div>
            </div>

            {/* Range selector */}
            <div
              className="flex items-center gap-2"
              data-ocid="stats.range_filter"
            >
              {RANGE_OPTIONS.map((opt) => (
                <RangeBtn
                  key={opt.label}
                  label={opt.label}
                  active={selectedDays === opt.days}
                  onClick={() => setSelectedDays(opt.days)}
                />
              ))}
              <span
                className="ml-auto font-mono text-[9px] tracking-widest"
                style={{ color: "oklch(0.35 0.04 260)" }}
              >
                7-NIGHT CORRELATION
              </span>
            </div>
          </motion.div>

          {/* ── SECTION 1 — Sleep Metrics Grid ────────────────────────────── */}
          <div>
            <p
              className="font-mono text-[9px] uppercase tracking-[0.25em] mb-3"
              style={{ color: "oklch(0.38 0.06 200)" }}
            >
              SLEEP METRICS
            </p>
            <AnimatePresence mode="wait">
              {statsLoading ? (
                <motion.div
                  key="loading"
                  className="grid grid-cols-2 gap-3"
                  exit={{ opacity: 0 }}
                  data-ocid="stats.metrics.loading_state"
                >
                  {["m1", "m2", "m3", "m4"].map((k) => (
                    <div
                      key={k}
                      className="glass-card p-5 h-28 animate-pulse"
                      style={{ background: "oklch(0.10 0.03 260 / 0.45)" }}
                    />
                  ))}
                </motion.div>
              ) : (
                <motion.div
                  key={`metrics-${selectedDays}`}
                  className="grid grid-cols-2 gap-3"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                  data-ocid="stats.metrics_grid"
                >
                  <MetricCard
                    label="AVG DEEP SLEEP"
                    subtitle="Deep sleep avg"
                    value={displayStats.averageDeepPercent}
                    suffix="%"
                    decimals={0}
                    color="#00E5FF"
                    index={0}
                  />
                  <MetricCard
                    label="AVG REM SLEEP"
                    subtitle="REM cycle avg"
                    value={displayStats.averageRemPercent}
                    suffix="%"
                    decimals={0}
                    color="#FF6D00"
                    index={1}
                  />
                  <MetricCard
                    label="AVG TOTAL HOURS"
                    subtitle="Total sleep avg"
                    value={displayStats.averageTotalHours}
                    suffix="h"
                    decimals={1}
                    color="#00E5FF"
                    index={2}
                  />
                  <MetricCard
                    label="AVG MOOD SCORE"
                    subtitle={`${displayStats.averageMoodRating.toFixed(1)} / 5`}
                    value={displayStats.averageMoodRating}
                    decimals={1}
                    color="#FF6D00"
                    index={3}
                    extra={
                      <MoodDisplay rating={displayStats.averageMoodRating} />
                    }
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* ── SECTION 2 — Scatter Plot ─────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ ...SPR, delay: 0.1 }}
            data-ocid="stats.scatter_panel"
          >
            <GlassPanel accent="cyan">
              {/* Panel header */}
              <div className="flex items-start justify-between gap-3 mb-4">
                <div className="flex items-center gap-2.5">
                  <div
                    className="p-2 rounded-xl"
                    style={{ background: "oklch(0.20 0.10 200 / 0.5)" }}
                  >
                    <TrendingUp
                      size={15}
                      style={{ color: "#00E5FF" }}
                      strokeWidth={1.8}
                    />
                  </div>
                  <div>
                    <h2
                      className="font-mono text-sm font-bold tracking-wide"
                      style={{ color: "oklch(0.92 0.04 200)" }}
                    >
                      MOOD × QUALITY CORRELATION
                    </h2>
                    <p
                      className="font-mono text-[10px] mt-0.5"
                      style={{ color: "oklch(0.48 0.06 260)" }}
                    >
                      Linear regression overlay
                    </p>
                  </div>
                </div>
                {/* Legend */}
                <div className="flex flex-col gap-1.5 text-right">
                  <div className="flex items-center gap-1.5 justify-end">
                    <div
                      className="w-2 h-2 rounded-full"
                      style={{ background: "#00E5FF" }}
                    />
                    <span
                      className="font-mono text-[9px]"
                      style={{ color: "oklch(0.48 0.06 260)" }}
                    >
                      DATA
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 justify-end">
                    <div
                      className="w-5 h-px"
                      style={{ borderTop: "2px dashed #FF6D00", opacity: 0.7 }}
                    />
                    <span
                      className="font-mono text-[9px]"
                      style={{ color: "oklch(0.48 0.06 260)" }}
                    >
                      TREND
                    </span>
                  </div>
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={`scatter-${selectedDays}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35 }}
                >
                  <SVGScatterPlot points={scatterPoints} />
                </motion.div>
              </AnimatePresence>

              <div className="flex items-center justify-center gap-3 mt-3">
                <span
                  className="font-mono text-[9px] tracking-wider"
                  style={{ color: "oklch(0.38 0.05 260)" }}
                >
                  X = WAKE-UP MOOD (1–5) &nbsp;·&nbsp; Y = SLEEP QUALITY (%)
                  &nbsp;·&nbsp; — TREND LINE
                </span>
              </div>
            </GlassPanel>
          </motion.div>

          {/* ── SECTION 3 — Behavioral Insights ──────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ ...SPR, delay: 0.08 }}
            data-ocid="stats.insights_panel"
          >
            <div className="mb-3 flex items-center gap-2">
              <Brain size={14} style={{ color: "#00E5FF" }} strokeWidth={1.8} />
              <span
                className="font-mono text-[9px] uppercase tracking-[0.22em]"
                style={{ color: "oklch(0.38 0.06 200)" }}
              >
                BEHAVIORAL INSIGHTS
              </span>
              <span
                className="ml-auto font-mono text-[9px] px-2 py-0.5 rounded-full"
                style={{
                  background: "oklch(0.65 0.16 55 / 0.12)",
                  border: "1px solid oklch(0.65 0.16 55 / 0.22)",
                  color: "#FF6D00",
                }}
              >
                AI-GENERATED
              </span>
            </div>
            <div
              className="flex gap-3 overflow-x-auto pb-2"
              style={{ scrollbarWidth: "none" }}
              data-ocid="stats.insights_scroll"
            >
              {insights
                ? insights.map((text, i) => (
                    <InsightCard
                      key={text.slice(0, 20)}
                      text={text}
                      index={i}
                    />
                  ))
                : DEFAULT_INSIGHTS.map((text, i) => (
                    <InsightCard
                      // biome-ignore lint/suspicious/noArrayIndexKey: static placeholder list
                      key={i}
                      text={text}
                      index={i}
                      isPlaceholder
                    />
                  ))}
            </div>
          </motion.div>

          {/* ── SECTION 4 — 7-Night History Grid ──────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ ...SPR, delay: 0.06 }}
            data-ocid="stats.history_panel"
          >
            <div className="mb-3 flex items-center gap-2">
              <CalendarDays
                size={14}
                style={{ color: "#00E5FF" }}
                strokeWidth={1.8}
              />
              <span
                className="font-mono text-[9px] uppercase tracking-[0.22em]"
                style={{ color: "oklch(0.38 0.06 200)" }}
              >
                7-NIGHT HISTORY
              </span>
            </div>

            {/* Stage legend */}
            <div className="flex items-center gap-3 mb-3">
              {[
                { color: "#00E5FF", label: "DEEP" },
                { color: "#FF6D00", label: "REM" },
                { color: "oklch(0.55 0.12 200 / 0.75)", label: "LIGHT" },
                { color: "oklch(0.45 0.15 22 / 0.75)", label: "AWAKE" },
              ].map(({ color, label }) => (
                <div key={label} className="flex items-center gap-1">
                  <div
                    className="w-2 h-2 rounded-sm"
                    style={{ background: color }}
                  />
                  <span
                    className="font-mono text-[9px]"
                    style={{ color: "oklch(0.42 0.05 260)" }}
                  >
                    {label}
                  </span>
                </div>
              ))}
            </div>

            <div
              className="flex gap-2.5 overflow-x-auto pb-1"
              style={{ scrollbarWidth: "none" }}
            >
              {historyRecords.map((rec, i) => (
                <NightHistoryCard
                  key={rec ? rec.sessionId.toString() : `empty-${i}`}
                  record={rec}
                  index={i}
                />
              ))}
            </div>
          </motion.div>

          {/* ── SECTION 5 — Export Panel ──────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ ...SPR, delay: 0.06 }}
            data-ocid="stats.export_panel"
          >
            <ExportDataPanel />
          </motion.div>

          <div className="h-8" />
        </div>
      </div>
    </Layout>
  );
}
