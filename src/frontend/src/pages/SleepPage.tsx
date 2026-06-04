import { SleepStage as BackendSleepStage } from "@/backend";
import { CognitiveReadinessCard } from "@/components/CognitiveReadinessCard";
import { HypnogramCard } from "@/components/HypnogramCard";
import { Layout } from "@/components/Layout";
import { WaveVisualizer } from "@/components/WaveVisualizer";
import {
  useEndSleepSession,
  useListMySessions,
  useStartSleepSession,
} from "@/hooks/useBackend";
import { useBinauralAudio } from "@/hooks/useBinauralAudio";
import { useGhostBreath } from "@/hooks/useGhostBreath";
import { useSleepInference } from "@/hooks/useSleepInference";
import { cn } from "@/lib/utils";
import { useSleepStore } from "@/stores/sleepStore";
import type { SleepStage } from "@/types/sleep";
import {
  AlertCircle,
  ChevronDown,
  ChevronUp,
  Mic,
  MicOff,
  Radio,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

// ── Constants ────────────────────────────────────────────────────────────────

const STAGE_LABELS: Record<SleepStage, string> = {
  awake: "AWAKE",
  light: "LIGHT SLEEP",
  deep: "DEEP SLEEP",
  rem: "REM",
  waking: "WAKING",
};

const STAGE_GLOW: Record<SleepStage, string> = {
  awake: "oklch(0.55 0.15 260)",
  light: "oklch(0.55 0.2 280)",
  deep: "oklch(0.3 0.14 248)",
  rem: "oklch(0.48 0.22 295)",
  waking: "oklch(0.72 0.18 70)",
};

const STAGE_BADGE_BG: Record<SleepStage, string> = {
  awake: "bg-primary/20 border-primary/40 text-primary",
  light: "bg-violet-light/20 border-violet-light/40 text-foreground",
  deep: "bg-midnight-deep/30 border-midnight-deep/50 text-foreground/80",
  rem: "bg-purple-rem/20 border-purple-rem/40 text-foreground",
  waking: "bg-accent/20 border-accent/40 text-accent",
};

const FREQ_LABELS: Record<string, string> = {
  delta: "Delta 1.5 Hz",
  theta: "Theta 6 Hz",
  idle: "Idle",
};

// ── Helpers ──────────────────────────────────────────────────────────────────

function formatTime(secs: number): string {
  const m = Math.floor(secs / 60)
    .toString()
    .padStart(2, "0");
  const s = (secs % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}

function toBackendStage(stage: SleepStage): BackendSleepStage {
  switch (stage) {
    case "deep":
      return BackendSleepStage.deep;
    case "light":
      return BackendSleepStage.light;
    case "rem":
      return BackendSleepStage.rem;
    default:
      return BackendSleepStage.awake;
  }
}

function computeFinalDistribution(
  stageHistory: { stage: SleepStage; timestamp: number }[],
) {
  if (stageHistory.length === 0)
    return { lightPct: 0n, deepPct: 0n, remPct: 0n, awakePct: 100n };
  const counts: Record<string, number> = {
    light: 0,
    deep: 0,
    rem: 0,
    awake: 0,
  };
  for (const h of stageHistory) {
    const key = h.stage === "waking" ? "awake" : h.stage;
    counts[key] = (counts[key] ?? 0) + 1;
  }
  const total = stageHistory.length;
  return {
    lightPct: BigInt(Math.round(((counts.light ?? 0) / total) * 100)),
    deepPct: BigInt(Math.round(((counts.deep ?? 0) / total) * 100)),
    remPct: BigInt(Math.round(((counts.rem ?? 0) / total) * 100)),
    awakePct: BigInt(Math.round(((counts.awake ?? 0) / total) * 100)),
  };
}

// ── Orb ───────────────────────────────────────────────────────────────────────

interface OrbProps {
  stage: SleepStage;
  sessionActive: boolean;
  rmsScale: number;
  ghostBreath: boolean;
  onClick: () => void;
}

function SanctuaryOrb({
  stage,
  sessionActive,
  rmsScale,
  ghostBreath,
  onClick,
}: OrbProps) {
  const orbGlow = STAGE_GLOW[stage];
  return (
    <motion.button
      type="button"
      aria-label={sessionActive ? "Stop sleep session" : "Initiate rest"}
      data-ocid={sessionActive ? "sleep.stop.button" : "sleep.start.button"}
      onClick={onClick}
      whileTap={{ scale: 0.9 }}
      className={cn(
        "fluid-orb relative flex items-center justify-center cursor-pointer select-none",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        ghostBreath ? "ghost-breath" : "animate-orb-fluid",
      )}
      style={{
        transform: `scale(${rmsScale})`,
        boxShadow: sessionActive
          ? `0 0 48px ${orbGlow}66, 0 0 100px ${orbGlow}22, inset 0 0 40px ${orbGlow}1A`
          : "0 0 32px oklch(0.45 0.12 260 / 0.4), inset 0 0 24px oklch(0.45 0.12 260 / 0.15)",
        transition: "transform 0.12s ease-out, box-shadow 2s ease-in-out",
        borderColor: sessionActive ? `${orbGlow}60` : undefined,
      }}
    >
      <div
        className="absolute inset-0 rounded-full"
        style={{
          background:
            "radial-gradient(ellipse 60% 45% at 35% 30%, oklch(0.95 0 0 / 0.12) 0%, transparent 70%)",
        }}
      />
      <div className="relative z-10">
        {sessionActive ? (
          <span
            className="block w-5 h-5 rounded-sm"
            style={{ background: "oklch(0.9 0 0 / 0.7)" }}
          />
        ) : (
          <Mic
            size={30}
            style={{ color: "oklch(0.85 0 0 / 0.7)" }}
            strokeWidth={1.5}
          />
        )}
      </div>
      {sessionActive && (
        <motion.div
          className="absolute rounded-full pointer-events-none"
          style={{ inset: -16, border: `1px solid ${orbGlow}` }}
          animate={{ scale: [1, 1.4], opacity: [0.5, 0] }}
          transition={{
            repeat: Number.POSITIVE_INFINITY,
            duration: 2,
            ease: "easeOut",
          }}
        />
      )}
    </motion.button>
  );
}

// ── Soundscape Selector ───────────────────────────────────────────────────────

const SOUNDSCAPE_OPTIONS = [
  { id: "ambient", label: "Ambient", sub: "Deep space tones" },
  { id: "modded-head", label: "Modded Head", sub: "Binaural 110 Hz" },
  { id: "branking", label: "Branking", sub: "Rain + brown noise" },
  { id: "mornings", label: "Mornings", sub: "Soft dawn textures" },
  { id: "other", label: "Other", sub: "Custom source" },
];

function SoundscapeSelector({ ghostBreath }: { ghostBreath: boolean }) {
  const [selected, setSelected] = useState("ambient");
  return (
    <div
      className={cn(
        "glass-card p-5 flex flex-col gap-3",
        ghostBreath && "ghost-breath",
      )}
      data-ocid="soundscape.card"
    >
      <div>
        <p className="text-xs font-display font-semibold text-foreground/80 tracking-wide">
          Soundscape
        </p>
        <p className="text-[9px] font-mono text-muted-foreground tracking-widest uppercase mt-0.5">
          Ambient audio selection
        </p>
      </div>
      <div className="flex flex-col gap-1.5">
        {SOUNDSCAPE_OPTIONS.map((opt) => (
          <button
            key={opt.id}
            type="button"
            data-ocid={`soundscape.option.${opt.id}`}
            onClick={() => setSelected(opt.id)}
            className={cn(
              "flex items-center gap-3 px-3 py-2 rounded-lg text-left transition-smooth",
              selected === opt.id
                ? "glass-surface border border-primary/30"
                : "hover:bg-card/40",
            )}
          >
            <span
              className={cn(
                "w-2.5 h-2.5 rounded-full shrink-0 border transition-colors duration-300",
                selected === opt.id
                  ? "border-accent bg-accent/80"
                  : "border-muted-foreground/40 bg-transparent",
              )}
              style={
                selected === opt.id
                  ? { boxShadow: "0 0 8px oklch(0.72 0.18 70 / 0.6)" }
                  : undefined
              }
            />
            <div className="min-w-0">
              <p
                className={cn(
                  "text-xs font-display font-medium truncate",
                  selected === opt.id
                    ? "text-foreground/90"
                    : "text-muted-foreground",
                )}
              >
                {opt.label}
              </p>
              <p className="text-[9px] font-mono text-muted-foreground/60 truncate">
                {opt.sub}
              </p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

// ── Stage Stats ───────────────────────────────────────────────────────────────

interface StageStatsProps {
  stage: SleepStage;
  stageHistory: { stage: SleepStage; timestamp: number }[];
  elapsedSeconds: number;
  activeFrequency: string;
  micPermission: string;
  sessionActive: boolean;
  binauralHz: number;
  ghostBreath: boolean;
}

function StageStatsCard({
  stage,
  stageHistory,
  elapsedSeconds,
  activeFrequency,
  micPermission,
  sessionActive,
  binauralHz,
  ghostBreath,
}: StageStatsProps) {
  return (
    <div
      className={cn(
        "glass-card p-4 flex flex-col gap-3 col-span-full",
        ghostBreath && "ghost-breath",
      )}
      data-ocid="sleep.stats.card"
    >
      <div className="grid grid-cols-3 gap-2">
        <div className="glass-surface flex flex-col items-center py-2.5 px-2 gap-1">
          <span className="text-[8px] font-mono text-muted-foreground tracking-widest uppercase">
            Duration
          </span>
          <span
            className="font-mono text-sm font-semibold text-foreground/90 tabular-nums"
            data-ocid="sleep.timer.display"
          >
            {formatTime(elapsedSeconds)}
          </span>
        </div>
        <div className="glass-surface flex flex-col items-center py-2.5 px-2 gap-1">
          <span className="text-[8px] font-mono text-muted-foreground tracking-widest uppercase">
            Hz
          </span>
          <div className="flex items-center gap-1">
            <Radio
              size={10}
              className={
                activeFrequency !== "idle"
                  ? "text-accent"
                  : "text-muted-foreground"
              }
            />
            <span
              className="font-mono text-xs font-semibold text-foreground/80"
              data-ocid="sleep.frequency.badge"
            >
              {binauralHz > 0 ? `${binauralHz}` : "--"}
            </span>
          </div>
        </div>
        <div className="glass-surface flex flex-col items-center py-2.5 px-2 gap-1">
          <span className="text-[8px] font-mono text-muted-foreground tracking-widest uppercase">
            Mic
          </span>
          <div className="flex items-center gap-1" data-ocid="sleep.mic_status">
            <span
              className="w-1.5 h-1.5 rounded-full"
              style={{
                background:
                  micPermission === "granted" && sessionActive
                    ? "oklch(0.72 0.18 142)"
                    : "oklch(0.4 0 0)",
                boxShadow:
                  micPermission === "granted" && sessionActive
                    ? "0 0 8px oklch(0.72 0.18 142 / 0.7)"
                    : "none",
              }}
            />
            <span className="font-mono text-[10px] text-foreground/60">
              {micPermission === "granted" && sessionActive ? "Live" : "Off"}
            </span>
          </div>
        </div>
      </div>

      {/* Current stage indicator */}
      <div className="flex items-center gap-2">
        <span
          className="w-2 h-2 rounded-full shrink-0"
          style={{
            background: STAGE_GLOW[stage],
            boxShadow: `0 0 8px ${STAGE_GLOW[stage]}`,
          }}
        />
        <span className="text-[10px] font-mono text-foreground/60 tracking-wider uppercase">
          {STAGE_LABELS[stage]}
        </span>
        <span className="text-foreground/20 mx-1">·</span>
        <span className="text-[10px] font-mono text-primary">
          {FREQ_LABELS[activeFrequency] ?? "Idle"}
        </span>
        <span className="text-[9px] font-mono text-muted-foreground ml-auto">
          110 Hz carrier
        </span>
      </div>

      {/* Stage history mini-timeline */}
      {stageHistory.length > 0 && (
        <div
          className="flex gap-1 overflow-x-auto pb-1"
          data-ocid="sleep.stage_history.list"
        >
          {stageHistory.slice(-8).map((h, i) => (
            <div
              key={`${h.timestamp}-${h.stage}`}
              data-ocid={`sleep.stage_history.item.${i + 1}`}
              className="glass-surface shrink-0 px-2 py-1 flex flex-col items-center gap-0.5"
              style={{ borderColor: `${STAGE_GLOW[h.stage]}60` }}
            >
              <span
                className="text-[8px] font-mono font-semibold tracking-wide uppercase"
                style={{ color: STAGE_GLOW[h.stage] }}
              >
                {h.stage.slice(0, 3).toUpperCase()}
              </span>
              <span className="text-[7px] font-mono text-muted-foreground">
                {new Date(h.timestamp).toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ── Terminal Bento ────────────────────────────────────────────────────────────

interface TerminalProps {
  stage: SleepStage;
  stageHistory: { stage: SleepStage; timestamp: number }[];
  elapsedSeconds: number;
  activeFrequency: string;
  micPermission: string;
  sessionActive: boolean;
  binauralHz: number;
  ghostBreath: boolean;
  sessionId: number | null;
  onSwipeDown: () => void;
}

function TerminalDashboard({
  stage,
  stageHistory,
  elapsedSeconds,
  activeFrequency,
  micPermission,
  sessionActive,
  binauralHz,
  ghostBreath,
  sessionId,
  onSwipeDown,
}: TerminalProps) {
  // Convert local stageHistory to bigint timestamps for HypnogramCard
  const { data: sessions } = useListMySessions();

  // Use the most recent completed session for Hypnogram + Readiness
  const lastSession = useMemo(() => {
    if (!sessions || sessions.length === 0) return null;
    return sessions[sessions.length - 1];
  }, [sessions]);

  // Map backend SleepStage enum → local SleepStage type (both use identical string values)
  const hypnogramHistory = useMemo(() => {
    if (lastSession?.stageChanges && lastSession.stageChanges.length > 0) {
      return lastSession.stageChanges.map((sc) => ({
        stage: String(sc.stage) as SleepStage,
        timestamp: sc.timestamp,
      }));
    }
    // Fallback: use current session local history
    return stageHistory.map((h) => ({
      stage: h.stage,
      timestamp: BigInt(h.timestamp),
    }));
  }, [lastSession, stageHistory]);

  const sessionStart =
    lastSession?.startTime ?? BigInt(Date.now() - 1000 * 60 * 30);
  const sessionEnd = lastSession?.endTime ?? BigInt(Date.now());

  // Derive bigint sessionId for CognitiveReadinessCard
  const latestSessionId: bigint | null =
    lastSession?.id ?? (sessionId !== null ? BigInt(sessionId) : null);

  return (
    <motion.div
      className="absolute inset-x-0 bottom-0 z-30"
      style={{ height: "100svh" }}
      initial={{ y: "100%" }}
      animate={{ y: 0 }}
      exit={{ y: "100%" }}
      transition={{ type: "spring", stiffness: 260, damping: 32 }}
      data-ocid="sleep.terminal.panel"
    >
      {/* Frosted backdrop */}
      <div className="absolute inset-0 bg-background/80 backdrop-blur-2xl" />

      {/* Drag handle */}
      <div className="relative z-10 flex flex-col items-center pt-3 pb-1">
        <button
          type="button"
          aria-label="Collapse dashboard"
          data-ocid="sleep.terminal.close_button"
          onClick={onSwipeDown}
          className="flex flex-col items-center gap-1 px-8 py-2 text-muted-foreground hover:text-foreground transition-colors duration-200"
        >
          <div className="w-10 h-1 rounded-full bg-foreground/20" />
          <ChevronDown size={14} className="mt-0.5 opacity-50" />
        </button>
        <span className="text-[9px] font-mono tracking-[0.3em] text-muted-foreground uppercase -mt-1">
          Terminal
        </span>
      </div>

      {/* Bento grid */}
      <div className="relative z-10 overflow-y-auto h-[calc(100svh-4.5rem)] px-4 pb-10">
        <div className="terminal-grid">
          {/* Row 1: Hypnogram — full width */}
          <HypnogramCard
            stageHistory={hypnogramHistory}
            sessionStart={sessionStart}
            sessionEnd={sessionEnd}
            ghostBreath={ghostBreath}
          />

          {/* Row 2: Readiness (left) + Soundscape (right) */}
          <CognitiveReadinessCard
            sessionId={latestSessionId}
            ghostBreath={ghostBreath}
          />
          <SoundscapeSelector ghostBreath={ghostBreath} />

          {/* Row 3: Stage Stats — full width */}
          <StageStatsCard
            stage={stage}
            stageHistory={stageHistory}
            elapsedSeconds={elapsedSeconds}
            activeFrequency={activeFrequency}
            micPermission={micPermission}
            sessionActive={sessionActive}
            binauralHz={binauralHz}
            ghostBreath={ghostBreath}
          />
        </div>
      </div>
    </motion.div>
  );
}

// ── Main SleepPage ─────────────────────────────────────────────────────────────

export default function SleepPage() {
  const {
    stage,
    sessionActive,
    sessionId,
    stageHistory,
    elapsedSeconds,
    activeFrequency,
    micPermission,
    setStage,
    startSession,
    endSession,
    addStageChange,
    setMicPermission,
    tickElapsed,
  } = useSleepStore();

  const inference = useSleepInference();
  const binaural = useBinauralAudio();
  const startMutation = useStartSleepSession();
  const endMutation = useEndSleepSession();
  const { ghostBreath } = useGhostBreath();

  const [terminalOpen, setTerminalOpen] = useState(false);
  const [rmsScale, setRmsScale] = useState(1.0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const rmsRef = useRef(0);

  useEffect(() => {
    if (!inference.isAnalyzing) {
      setRmsScale(1.0);
      return;
    }
    const id = setInterval(() => {
      const scale = 1.0 + Math.min(rmsRef.current, 0.05) * (0.12 / 0.05);
      setRmsScale(scale);
    }, 80);
    return () => clearInterval(id);
  }, [inference.isAnalyzing]);

  const handleStart = useCallback(async () => {
    await inference.startAnalysis();
    binaural.start();
    startMutation.mutate(
      { initialStage: toBackendStage(stage) },
      {
        onSuccess: (id) => {
          startSession(typeof id === "bigint" ? Number(id) : undefined);
        },
      },
    );
    startSession();
    timerRef.current = setInterval(tickElapsed, 1000);
  }, [inference, binaural, startMutation, startSession, tickElapsed, stage]);

  const handleStop = useCallback(() => {
    inference.stopAnalysis();
    binaural.stop();
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (sessionId !== null) {
      const dist = computeFinalDistribution(stageHistory);
      endMutation.mutate({
        sessionId: BigInt(sessionId),
        finalDistribution: dist,
      });
    }
    endSession();
    setTerminalOpen(false);
  }, [inference, binaural, endMutation, endSession, sessionId, stageHistory]);

  useEffect(() => {
    setMicPermission(inference.permissionStatus);
  }, [inference.permissionStatus, setMicPermission]);

  useEffect(() => {
    if (!sessionActive) return;
    if (inference.stage !== stage) {
      setStage(inference.stage);
      addStageChange({ stage: inference.stage, timestamp: Date.now() });
      const freq =
        inference.stage === "deep"
          ? "delta"
          : inference.stage === "light" || inference.stage === "rem"
            ? "theta"
            : "idle";
      binaural.setFrequency(freq);
    }
  }, [
    inference.stage,
    sessionActive,
    stage,
    setStage,
    addStageChange,
    binaural,
  ]);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  // Swipe gesture
  const swipeStartY = useRef<number | null>(null);
  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    swipeStartY.current = e.touches[0].clientY;
  }, []);
  const handleTouchEnd = useCallback((e: React.TouchEvent) => {
    if (swipeStartY.current === null) return;
    const delta = swipeStartY.current - e.changedTouches[0].clientY;
    if (delta > 60) setTerminalOpen(true);
    else if (delta < -60) setTerminalOpen(false);
    swipeStartY.current = null;
  }, []);

  const binauralHz =
    activeFrequency === "delta" ? 1.5 : activeFrequency === "theta" ? 6 : 0;

  return (
    <Layout stage={stage} hideNav={!terminalOpen}>
      {/* Sanctuary full-screen layer */}
      <div
        className="sanctuary-orb-container relative"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        data-ocid="sleep.sanctuary.section"
      >
        {/* KAIROS wordmark */}
        <AnimatePresence>
          {!terminalOpen && (
            <motion.div
              key="wordmark"
              className="absolute top-0 inset-x-0 flex items-center justify-between px-6 pt-safe-top pt-5"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.5 }}
            >
              <span className="font-display text-xl font-semibold tracking-widest text-foreground/80 select-none">
                KAIROS
              </span>
              <div className="glass-card px-3 py-1.5">
                <span className="text-xs font-mono uppercase tracking-widest text-primary animate-glow-pulse">
                  {stage.replace("-", " ")}
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bluetooth disconnect warning */}
        <AnimatePresence>
          {binaural.isDisconnected && (
            <motion.div
              key="bt-warn"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35 }}
              className="absolute top-20 inset-x-4 glass-card px-4 py-3 flex items-center gap-3 border border-destructive/30"
              data-ocid="sleep.bt_disconnect.error_state"
            >
              <AlertCircle size={16} className="text-destructive shrink-0" />
              <p className="text-xs font-body text-muted-foreground leading-relaxed">
                Audio output disconnected. Playback paused to prevent speaker
                bleed.
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mic permission prompts */}
        <AnimatePresence>
          {micPermission === "pending" && !sessionActive && (
            <motion.div
              key="mic-prompt"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4 }}
              className="absolute inset-x-4 top-1/2 -translate-y-1/2 glass-card p-6 flex flex-col items-center gap-4 text-center max-w-sm mx-auto"
              data-ocid="sleep.mic_prompt.card"
            >
              <div
                className="w-14 h-14 rounded-full glass-surface flex items-center justify-center"
                style={{ boxShadow: "0 0 20px oklch(0.55 0.15 260 / 0.4)" }}
              >
                <Mic size={26} className="text-primary" />
              </div>
              <div>
                <p className="font-display text-base font-medium text-foreground/90">
                  Microphone Required
                </p>
                <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed">
                  KAIROS uses your microphone for on-device acoustic analysis
                  only.{" "}
                  <strong className="text-foreground/70">
                    No audio is ever stored or transmitted.
                  </strong>
                </p>
              </div>
              <button
                type="button"
                data-ocid="sleep.mic_enable.button"
                onClick={handleStart}
                className="glass-card px-6 py-2.5 text-sm font-medium text-primary hover:bg-primary/10 transition-smooth border border-primary/30 rounded-full"
              >
                Enable Microphone
              </button>
            </motion.div>
          )}

          {micPermission === "denied" && (
            <motion.div
              key="mic-denied"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="absolute inset-x-4 top-1/2 -translate-y-1/2 glass-card p-4 flex items-center gap-3 max-w-sm mx-auto"
              data-ocid="sleep.mic_denied.error_state"
            >
              <MicOff size={18} className="text-destructive shrink-0" />
              <p className="text-xs text-muted-foreground leading-relaxed">
                Microphone access denied. Allow mic access in your browser
                settings to enable sleep tracking.
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Central orb */}
        <div className="flex flex-col items-center gap-5">
          <AnimatePresence mode="wait">
            {sessionActive && (
              <motion.div
                key={stage}
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ type: "spring", stiffness: 350, damping: 28 }}
                data-ocid="sleep.stage_badge"
                className={cn(
                  "px-5 py-2 rounded-full border text-xs font-mono font-semibold tracking-[0.2em] uppercase",
                  STAGE_BADGE_BG[stage],
                )}
              >
                <span
                  className="inline-block w-2 h-2 rounded-full mr-2 align-middle"
                  style={{
                    background: STAGE_GLOW[stage],
                    boxShadow: `0 0 8px ${STAGE_GLOW[stage]}`,
                  }}
                />
                {STAGE_LABELS[stage]}
              </motion.div>
            )}
          </AnimatePresence>

          {(micPermission === "granted" || micPermission !== "pending") && (
            <SanctuaryOrb
              stage={stage}
              sessionActive={sessionActive}
              rmsScale={rmsScale}
              ghostBreath={ghostBreath}
              onClick={sessionActive ? handleStop : handleStart}
            />
          )}

          <p
            className={cn(
              "text-[10px] font-mono tracking-[0.25em] uppercase transition-colors duration-500",
              ghostBreath
                ? "text-muted-foreground/30"
                : "text-muted-foreground",
            )}
          >
            {sessionActive ? "Tap to stop" : "Tap to begin"}
          </p>

          <AnimatePresence>
            {sessionActive && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                className="glass-surface px-5 py-2 flex items-center gap-3"
              >
                <span
                  className="font-mono text-lg font-semibold text-foreground/90 tabular-nums"
                  data-ocid="sleep.timer.display.stats"
                >
                  {formatTime(elapsedSeconds)}
                </span>
                <span className="text-foreground/20">·</span>
                <div className="flex items-center gap-1.5">
                  <Radio
                    size={12}
                    className={
                      activeFrequency !== "idle"
                        ? "text-accent"
                        : "text-muted-foreground"
                    }
                  />
                  <span
                    className="font-mono text-xs text-foreground/60"
                    data-ocid="sleep.frequency.badge"
                  >
                    {FREQ_LABELS[activeFrequency]}
                  </span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* WaveVisualizer */}
        {sessionActive && (
          <div className="absolute bottom-20 inset-x-0 px-8 pointer-events-none">
            <WaveVisualizer
              stage={stage}
              isActive={sessionActive}
              binauralFreq={binauralHz}
            />
          </div>
        )}

        {/* Swipe-up hint */}
        <AnimatePresence>
          {!terminalOpen && (
            <motion.button
              key="swipe-hint"
              type="button"
              aria-label="Open dashboard"
              data-ocid="sleep.open_terminal.button"
              onClick={() => setTerminalOpen(true)}
              className={cn(
                "absolute bottom-8 inset-x-0 flex flex-col items-center gap-1.5 transition-opacity duration-500",
                ghostBreath ? "opacity-20" : "opacity-60 hover:opacity-90",
              )}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: ghostBreath ? 0.2 : 0.6, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.5 }}
            >
              <ChevronUp
                size={16}
                className="text-foreground/60 animate-bounce"
              />
              <span className="text-[9px] font-mono tracking-[0.3em] text-foreground/50 uppercase">
                Swipe up
              </span>
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {/* Terminal / Bento dashboard */}
      <AnimatePresence>
        {terminalOpen && (
          <TerminalDashboard
            stage={stage}
            stageHistory={stageHistory}
            elapsedSeconds={elapsedSeconds}
            activeFrequency={activeFrequency}
            micPermission={micPermission}
            sessionActive={sessionActive}
            binauralHz={binauralHz}
            ghostBreath={ghostBreath}
            sessionId={sessionId}
            onSwipeDown={() => setTerminalOpen(false)}
          />
        )}
      </AnimatePresence>
    </Layout>
  );
}
