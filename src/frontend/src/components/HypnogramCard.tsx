import { cn } from "@/lib/utils";
import type { SleepStage } from "@/types/sleep";
import { useMemo } from "react";

// ── Stage Y-positions (% of SVG height) ──────────────────────────────────────
const STAGE_Y_PCT: Record<SleepStage, number> = {
  awake: 20,
  waking: 20,
  light: 45,
  rem: 60,
  deep: 75,
};

// ── Stage colors (OKLCH) ──────────────────────────────────────────────────────
const STAGE_COLOR: Record<SleepStage, string> = {
  awake: "oklch(0.72 0.18 70)",
  waking: "oklch(0.72 0.18 70)",
  light: "oklch(0.55 0.2 280)",
  rem: "oklch(0.62 0.22 295)",
  deep: "oklch(0.42 0.16 248)",
};

const SVG_W = 480;
const SVG_H = 120;

// ── Props ─────────────────────────────────────────────────────────────────────
interface HypnogramCardProps {
  stageHistory: Array<{ stage: SleepStage; timestamp: bigint }>;
  sessionStart: bigint;
  sessionEnd: bigint;
  ghostBreath: boolean;
}

// ── Helpers ───────────────────────────────────────────────────────────────────

interface Point {
  x: number;
  y: number;
  stage: SleepStage;
}

function buildPoints(
  history: Array<{ stage: SleepStage; timestamp: bigint }>,
  sessionStart: bigint,
  sessionEnd: bigint,
): Point[] {
  if (history.length === 0) return [];
  const duration = Number(sessionEnd - sessionStart) || 1;
  return history.map((h) => ({
    x: Math.min(1, Math.max(0, Number(h.timestamp - sessionStart) / duration)),
    y: STAGE_Y_PCT[h.stage] / 100,
    stage: h.stage,
  }));
}

function buildSplinePath(pts: Point[]): string {
  if (pts.length < 2) return "";
  const toSvg = (p: Point) => ({
    sx: p.x * SVG_W,
    sy: p.y * SVG_H,
  });
  let d = "";
  for (let i = 0; i < pts.length; i++) {
    const { sx, sy } = toSvg(pts[i]);
    if (i === 0) {
      d = `M ${sx.toFixed(2)} ${sy.toFixed(2)}`;
    } else {
      const prev = toSvg(pts[i - 1]);
      const cpx = (prev.sx + sx) / 2;
      d += ` C ${cpx.toFixed(2)} ${prev.sy.toFixed(2)}, ${cpx.toFixed(2)} ${sy.toFixed(2)}, ${sx.toFixed(2)} ${sy.toFixed(2)}`;
    }
  }
  return d;
}

function buildAreaPath(pts: Point[]): string {
  if (pts.length < 2) return "";
  const spline = buildSplinePath(pts);
  const lastX = (pts[pts.length - 1].x * SVG_W).toFixed(2);
  const firstX = (pts[0].x * SVG_W).toFixed(2);
  return `${spline} L ${lastX} ${SVG_H} L ${firstX} ${SVG_H} Z`;
}

// ── Segment: contiguous run of the same stage ────────────────────────────────
interface Segment {
  stage: SleepStage;
  pts: Point[];
}

function buildSegments(pts: Point[]): Segment[] {
  if (pts.length === 0) return [];
  const segments: Segment[] = [];
  let current: Segment = { stage: pts[0].stage, pts: [pts[0]] };
  for (let i = 1; i < pts.length; i++) {
    if (pts[i].stage === current.stage) {
      current.pts.push(pts[i]);
    } else {
      // Overlap the last point of the previous segment with the first of next
      // so areas connect seamlessly
      current.pts.push(pts[i]);
      segments.push(current);
      current = { stage: pts[i].stage, pts: [pts[i - 1], pts[i]] };
    }
  }
  segments.push(current);
  return segments;
}

// ── Legend ────────────────────────────────────────────────────────────────────
const LEGEND_STAGES = ["awake", "light", "deep", "rem"] as SleepStage[];
const LEGEND_LABELS: Record<string, string> = {
  awake: "Awake",
  light: "Light Sleep",
  deep: "Deep Sleep",
  rem: "REM",
};

// ── Component ─────────────────────────────────────────────────────────────────
export function HypnogramCard({
  stageHistory,
  sessionStart,
  sessionEnd,
  ghostBreath,
}: HypnogramCardProps) {
  const hasData = stageHistory.length >= 2;

  const points = useMemo(
    () => buildPoints(stageHistory, sessionStart, sessionEnd),
    [stageHistory, sessionStart, sessionEnd],
  );

  const segments = useMemo(() => buildSegments(points), [points]);

  const splinePath = useMemo(() => buildSplinePath(points), [points]);

  // ── Empty state ─────────────────────────────────────────────────────────────
  if (!hasData) {
    return (
      <div
        className={cn(
          "glass-card p-5 hypnogram-card col-span-full",
          ghostBreath && "ghost-breath",
        )}
        data-ocid="hypnogram.card"
      >
        <Header />
        <div
          className="flex flex-col items-center justify-center py-10 gap-2"
          data-ocid="hypnogram.empty_state"
        >
          <div className="w-10 h-10 rounded-full glass-surface flex items-center justify-center opacity-40">
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              role="img"
              aria-label="Sleep wave icon"
            >
              <path
                d="M2 10 Q5 4 8 10 Q11 16 14 10 Q17 4 20 10"
                stroke="oklch(0.55 0.15 260)"
                strokeWidth="1.5"
                fill="none"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <p className="text-xs font-body text-muted-foreground text-center leading-relaxed max-w-xs">
            Complete a sleep session to see your Hypnogram
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "glass-card p-5 hypnogram-card col-span-full",
        ghostBreath && "ghost-breath",
      )}
      data-ocid="hypnogram.card"
    >
      <Header />

      {/* SVG Hypnogram */}
      <svg
        viewBox={`0 0 ${SVG_W} ${SVG_H}`}
        className="w-full"
        style={{ height: "clamp(80px, 15vw, 140px)" }}
        role="img"
        aria-label="Animated sleep hypnogram showing stage transitions"
        preserveAspectRatio="none"
      >
        <defs>
          {/* Glow filter for the spline curve */}
          <filter id="hyp-glow" x="-10%" y="-40%" width="120%" height="180%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>

          {/* Per-stage gradient fills */}
          {LEGEND_STAGES.map((s) => (
            <linearGradient
              key={`grad-${s}`}
              id={`fill-grad-${s}`}
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >
              <stop
                offset="0%"
                stopColor={STAGE_COLOR[s]}
                stopOpacity={s === "deep" ? 0.35 : 0.22}
              />
              <stop offset="100%" stopColor={STAGE_COLOR[s]} stopOpacity={0} />
            </linearGradient>
          ))}
        </defs>

        {/* Horizontal stage-band guides */}
        <rect
          x="0"
          y="0"
          width={SVG_W}
          height={SVG_H * 0.32}
          fill="oklch(0.72 0.18 70 / 0.04)"
        />
        <rect
          x="0"
          y={SVG_H * 0.32}
          width={SVG_W}
          height={SVG_H * 0.22}
          fill="oklch(0.55 0.2 280 / 0.04)"
        />
        <rect
          x="0"
          y={SVG_H * 0.54}
          width={SVG_W}
          height={SVG_H * 0.22}
          fill="oklch(0.62 0.22 295 / 0.04)"
        />
        <rect
          x="0"
          y={SVG_H * 0.62}
          width={SVG_W}
          height={SVG_H * 0.38}
          fill="oklch(0.42 0.16 248 / 0.06)"
        />

        {/* Y-axis stage labels */}
        {(["awake", "light", "rem", "deep"] as SleepStage[]).map((s) => (
          <text
            key={`label-${s}`}
            x="4"
            y={(STAGE_Y_PCT[s] / 100) * SVG_H + 3}
            fontSize="7"
            fill={STAGE_COLOR[s]}
            opacity="0.5"
            fontFamily="monospace"
          >
            {s.slice(0, 3).toUpperCase()}
          </text>
        ))}

        {/* Stage area fills per segment */}
        {segments.map((seg, i) => {
          const areaD = buildAreaPath(seg.pts);
          const isDeep = seg.stage === "deep";
          const segKey = `area-${seg.stage}-${i}-${seg.pts[0]?.x.toFixed(3)}`;
          return (
            <path
              key={segKey}
              d={areaD}
              fill={`url(#fill-grad-${seg.stage})`}
              className={cn(
                isDeep && !ghostBreath && "animate-hypnogram-throb",
              )}
              style={
                ghostBreath
                  ? { opacity: 0.3 }
                  : isDeep
                    ? { filter: `drop-shadow(0 0 8px ${STAGE_COLOR.deep})` }
                    : undefined
              }
            />
          );
        })}

        {/* Glow layer under spline */}
        {splinePath && (
          <path
            d={splinePath}
            stroke="oklch(0.55 0.15 260 / 0.25)"
            strokeWidth="6"
            fill="none"
            filter="url(#hyp-glow)"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}

        {/* Main spline — gradient stroke via segments */}
        {segments.map((seg, i) => {
          const segPath = buildSplinePath(seg.pts);
          if (!segPath) return null;
          const segKey = `spline-${seg.stage}-${i}-${seg.pts[0]?.x.toFixed(3)}`;
          return (
            <path
              key={segKey}
              d={segPath}
              stroke={STAGE_COLOR[seg.stage]}
              strokeWidth="2.5"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{
                filter: `drop-shadow(0 0 5px ${STAGE_COLOR[seg.stage]})`,
                transition: "stroke 1s ease-in-out",
                opacity: ghostBreath ? 0.5 : 1,
              }}
            />
          );
        })}

        {/* End-point dot */}
        {points.length > 0 &&
          (() => {
            const last = points[points.length - 1];
            return (
              <circle
                cx={(last.x * SVG_W).toFixed(2)}
                cy={(last.y * SVG_H).toFixed(2)}
                r="4"
                fill={STAGE_COLOR[last.stage]}
                style={{
                  filter: `drop-shadow(0 0 6px ${STAGE_COLOR[last.stage]})`,
                  opacity: ghostBreath ? 0.4 : 1,
                }}
              />
            );
          })()}
      </svg>

      {/* Legend */}
      <div className="flex items-center gap-4 mt-3 flex-wrap">
        {LEGEND_STAGES.map((s) => (
          <span key={`leg-${s}`} className="flex items-center gap-1.5">
            <span
              className="inline-block w-2 h-2 rounded-full shrink-0"
              style={{
                background: STAGE_COLOR[s],
                boxShadow: `0 0 4px ${STAGE_COLOR[s]}`,
              }}
            />
            <span className="text-[9px] font-mono text-muted-foreground">
              {LEGEND_LABELS[s]}
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}

function Header() {
  return (
    <div className="mb-3">
      <p className="text-xs font-display font-semibold text-foreground/80 tracking-wide">
        Animated Hypnogram
      </p>
      <p className="text-[9px] font-mono text-muted-foreground tracking-widest uppercase mt-0.5">
        Glowing SVG spline curve
      </p>
    </div>
  );
}
