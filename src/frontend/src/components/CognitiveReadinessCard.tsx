import { Skeleton } from "@/components/ui/skeleton";
import { useCognitiveReadiness } from "@/hooks/useBackend";
import { cn } from "@/lib/utils";

// ── Types ─────────────────────────────────────────────────────────────────────

interface CognitiveReadinessCardProps {
  sessionId: bigint | null;
  ghostBreath: boolean;
}

// ── Readiness label ───────────────────────────────────────────────────────────
function readinessLabel(score: number): string {
  if (score >= 85) return "Optimal";
  if (score >= 70) return "High";
  if (score >= 55) return "Moderate";
  return "Low";
}

function readinessLabelColor(score: number): string {
  if (score >= 85) return "oklch(0.72 0.18 142)"; // green
  if (score >= 70) return "oklch(0.72 0.18 70)"; // amber
  if (score >= 55) return "oklch(0.58 0.15 250)"; // indigo
  return "oklch(0.65 0.19 22)"; // red
}

// ── Readiness Arc Ring ────────────────────────────────────────────────────────
function ReadinessRing({
  score,
  ghostBreath,
}: {
  score: number;
  ghostBreath: boolean;
}) {
  const color = readinessLabelColor(score);
  const glowOpacity = ghostBreath ? 0.08 : 0.22;

  return (
    <div
      className="readiness-ring shrink-0"
      style={
        {
          "--score": score,
          background: `conic-gradient(
            ${color} 0deg,
            ${color} calc(${score} * 3.6deg),
            oklch(var(--glass-border) / 0.2) calc(${score} * 3.6deg),
            oklch(var(--glass-border) / 0.2) 360deg
          )`,
          boxShadow: `0 0 28px ${color.replace(")", ` / ${glowOpacity})`).replace("oklch(", "oklch(")}`,
          transition: "box-shadow 1.5s ease-in-out",
        } as React.CSSProperties
      }
      aria-label={`Cognitive readiness: ${score} out of 100`}
      data-ocid="readiness.ring"
    >
      <div className="readiness-ring-inner">
        <span
          className="readiness-score"
          style={{
            fontSize: "2rem",
            color,
            opacity: ghostBreath ? 0.6 : 1,
            transition: "opacity 1s ease-in-out, color 1.5s ease-in-out",
          }}
          data-ocid="readiness.score_display"
        >
          {score}
        </span>
      </div>
    </div>
  );
}

// ── Skeleton Placeholder ──────────────────────────────────────────────────────
function ReadinessSkeleton() {
  return (
    <div
      className="flex items-center gap-4"
      data-ocid="readiness.loading_state"
    >
      <Skeleton className="w-[120px] h-[120px] rounded-full shrink-0" />
      <div className="flex flex-col gap-2 min-w-0 flex-1">
        <Skeleton className="h-4 w-20 rounded" />
        <Skeleton className="h-3 w-32 rounded" />
        <Skeleton className="h-3 w-28 rounded" />
      </div>
    </div>
  );
}

// ── Empty State ───────────────────────────────────────────────────────────────
function ReadinessEmpty() {
  return (
    <div
      className="flex flex-col items-center justify-center py-6 gap-2 text-center"
      data-ocid="readiness.empty_state"
    >
      <div className="w-12 h-12 rounded-full glass-surface flex items-center justify-center opacity-40">
        <svg
          width="22"
          height="22"
          viewBox="0 0 22 22"
          fill="none"
          role="img"
          aria-label="Brain readiness icon"
        >
          <circle
            cx="11"
            cy="11"
            r="8"
            stroke="oklch(0.72 0.18 70)"
            strokeWidth="1.5"
          />
          <path
            d="M8 11h6M11 8v6"
            stroke="oklch(0.72 0.18 70)"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      </div>
      <p className="text-xs font-body text-muted-foreground leading-relaxed max-w-[180px]">
        Complete a sleep session for your Readiness Score
      </p>
    </div>
  );
}

// ── Main Card ─────────────────────────────────────────────────────────────────
export function CognitiveReadinessCard({
  sessionId: _sessionId,
  ghostBreath,
}: CognitiveReadinessCardProps) {
  // useCognitiveReadiness derives from session list — sessionId reserved for V2.1 backend call
  const { readiness, isLoading } = useCognitiveReadiness();

  const hasSession = readiness.score > 0 || readiness.peakFocusStart !== "";
  const label = readinessLabel(readiness.score);
  const labelColor = readinessLabelColor(readiness.score);

  return (
    <div
      className={cn(
        "glass-card p-5 flex flex-col gap-3",
        ghostBreath && "ghost-breath",
      )}
      data-ocid="readiness.card"
    >
      {/* Header */}
      <div>
        <p className="text-xs font-display font-semibold text-foreground/80 tracking-wide">
          Cognitive Readiness Score
        </p>
        <p className="text-[9px] font-mono text-muted-foreground tracking-widest uppercase mt-0.5">
          Executive briefing
        </p>
      </div>

      {/* Body */}
      {isLoading ? (
        <ReadinessSkeleton />
      ) : !hasSession ? (
        <ReadinessEmpty />
      ) : (
        <div className="flex items-center gap-4">
          <ReadinessRing score={readiness.score} ghostBreath={ghostBreath} />

          <div className="flex flex-col gap-1.5 min-w-0">
            {/* Readiness label */}
            <span
              className="text-sm font-display font-semibold tracking-wide"
              style={{
                color: labelColor,
                opacity: ghostBreath ? 0.6 : 1,
                transition: "opacity 1s ease-in-out",
              }}
              data-ocid="readiness.label"
            >
              {label}
            </span>

            {/* Peak Focus window */}
            <p
              className="text-[10px] font-mono tracking-wider"
              style={{
                color: "oklch(0.72 0.18 70)",
                opacity: ghostBreath ? 0.5 : 1,
              }}
              data-ocid="readiness.peak_focus"
            >
              Peak Focus: {readiness.peakFocusStart}–{readiness.peakFocusEnd}
            </p>

            {/* Narrative */}
            <p
              className="readiness-narrative text-[11px] leading-relaxed line-clamp-3"
              style={{ opacity: ghostBreath ? 0.4 : 0.8 }}
            >
              {readiness.narrative}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
