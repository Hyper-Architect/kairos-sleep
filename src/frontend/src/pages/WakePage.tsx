import { Layout } from "@/components/Layout";
import { NotesCaptureModal } from "@/components/NotesCaptureModal";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useRecordWakeTrigger, useSetWakeConfig } from "@/hooks/useBackend";
import { useWakeSequence } from "@/hooks/useWakeSequence";
import { useNotesStore } from "@/stores/notesStore";
import { useSleepStore } from "@/stores/sleepStore";
import { useWakeStore } from "@/stores/wakeStore";
import type { WakeConfig } from "@/types/sleep";
import {
  Bell,
  BookOpen,
  Clock,
  RefreshCw,
  Shield,
  Sunrise,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

// ——— Sub-components ———

function WakeConfigForm({
  config,
  onSave,
}: {
  config: WakeConfig;
  onSave: (c: WakeConfig) => void;
}) {
  const [hour, setHour] = useState(String(config.alarmHour).padStart(2, "0"));
  const [minute, setMinute] = useState(
    String(config.alarmMinute).padStart(2, "0"),
  );
  const [windowMin, setWindowMin] = useState(config.wakeWindowMinutes);
  const { mutate, isPending } = useSetWakeConfig();
  const wakeStore = useWakeStore();

  const handleSave = () => {
    const h = Number.parseInt(hour, 10);
    const m = Number.parseInt(minute, 10);
    if (Number.isNaN(h) || Number.isNaN(m)) return;
    const next: WakeConfig = {
      alarmHour: h,
      alarmMinute: m,
      wakeWindowMinutes: windowMin,
    };
    mutate({
      alarmHour: BigInt(h),
      alarmMinute: BigInt(m),
      wakeWindowMinutes: BigInt(windowMin),
    });
    wakeStore.setWakeConfig({
      alarmHour: h,
      alarmMinute: m,
      wakeWindowMinutes: windowMin,
    });
    onSave(next);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 180, damping: 22 }}
      className="glass-card p-6 space-y-5"
      data-ocid="wake.config_card"
    >
      <div className="flex items-center gap-2 mb-1">
        <Clock size={16} className="text-accent" />
        <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
          Target Wake Time
        </span>
      </div>

      {/* Time inputs */}
      <div className="flex items-center gap-3">
        <input
          type="number"
          min={0}
          max={23}
          value={hour}
          onChange={(e) => setHour(e.target.value.padStart(2, "0"))}
          data-ocid="wake.hour_input"
          className="w-20 text-center bg-transparent border border-border rounded-lg px-3 py-2 font-display text-3xl text-foreground focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-smooth"
        />
        <span className="font-display text-3xl text-foreground/60">:</span>
        <input
          type="number"
          min={0}
          max={59}
          value={minute}
          onChange={(e) => setMinute(e.target.value.padStart(2, "0"))}
          data-ocid="wake.minute_input"
          className="w-20 text-center bg-transparent border border-border rounded-lg px-3 py-2 font-display text-3xl text-foreground focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-smooth"
        />
      </div>

      {/* Wake window selector */}
      <div className="space-y-2">
        <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
          Wake Window
        </span>
        <div className="flex gap-2" data-ocid="wake.window_selector">
          {[15, 30, 45].map((w) => (
            <button
              key={w}
              type="button"
              onClick={() => setWindowMin(w)}
              data-ocid={`wake.window_option.${w}`}
              className={`flex-1 py-2 rounded-lg font-mono text-sm transition-smooth border ${
                windowMin === w
                  ? "border-accent bg-accent/10 text-accent glow-amber"
                  : "border-border text-muted-foreground hover:border-foreground/30 hover:text-foreground"
              }`}
            >
              {w}m
            </button>
          ))}
        </div>
      </div>

      <Button
        onClick={handleSave}
        disabled={isPending}
        data-ocid="wake.save_button"
        className="w-full bg-accent text-accent-foreground hover:bg-accent/90 font-body font-semibold tracking-wide transition-smooth"
      >
        {isPending ? "Saving…" : "Arm Wake Monitor"}
      </Button>
    </motion.div>
  );
}

function CountdownDisplay({
  alarmHour,
  alarmMinute,
}: { alarmHour: number; alarmMinute: number }) {
  const [timeLeft, setTimeLeft] = useState("");

  useEffect(() => {
    const calc = () => {
      const now = new Date();
      const target = new Date();
      target.setHours(alarmHour, alarmMinute, 0, 0);
      if (target <= now) target.setDate(target.getDate() + 1);
      const diff = target.getTime() - now.getTime();
      const h = Math.floor(diff / 3_600_000);
      const m = Math.floor((diff % 3_600_000) / 60_000);
      const s = Math.floor((diff % 60_000) / 1_000);
      setTimeLeft(
        `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`,
      );
    };
    calc();
    const id = setInterval(calc, 1000);
    return () => clearInterval(id);
  }, [alarmHour, alarmMinute]);

  return (
    <span
      className="font-display text-4xl tracking-widest text-accent"
      data-ocid="wake.countdown"
    >
      {timeLeft}
    </span>
  );
}

function WakeArmedCard({
  alarmHour,
  alarmMinute,
  wakeWindowMinutes,
  wakeTriggeredAt,
}: {
  alarmHour: number;
  alarmMinute: number;
  wakeWindowMinutes: number;
  wakeTriggeredAt: number | null;
}) {
  const alarmStr = `${String(alarmHour).padStart(2, "0")}:${String(alarmMinute).padStart(2, "0")}`;
  const lastStr = wakeTriggeredAt
    ? new Date(wakeTriggeredAt).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      })
    : null;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: "spring", stiffness: 160, damping: 20 }}
      className="glass-card p-6 text-center space-y-4 glow-amber"
      data-ocid="wake.armed_card"
    >
      <div className="flex justify-center">
        <div className="w-16 h-16 rounded-full bg-accent/10 border border-accent/30 flex items-center justify-center glow-amber">
          <Sunrise size={28} className="text-accent" />
        </div>
      </div>
      <div>
        <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-1">
          Wake Armed · {alarmStr} ±{wakeWindowMinutes}m
        </p>
        <h2 className="font-display text-xl text-foreground font-semibold">
          Wake Armed
        </h2>
      </div>
      <CountdownDisplay alarmHour={alarmHour} alarmMinute={alarmMinute} />
      {lastStr && (
        <p
          className="font-mono text-xs text-muted-foreground"
          data-ocid="wake.last_triggered"
        >
          Last wake triggered at {lastStr}
        </p>
      )}
    </motion.div>
  );
}

function WakeOverlay({
  progress,
  onConfirm,
}: {
  progress: number;
  onConfirm: () => void;
}) {
  const radius = 72;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference * (1 - progress);

  return (
    <motion.div
      key="wake-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 2, ease: "easeInOut" }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center"
      style={{
        background:
          "radial-gradient(ellipse 100% 100% at 50% 50%, oklch(0.65 0.18 70 / 0.6) 0%, oklch(0.45 0.15 55 / 0.5) 40%, oklch(0.12 0.04 45 / 0.9) 100%)",
        backdropFilter: "blur(24px)",
      }}
      data-ocid="wake.overlay"
    >
      {/* Breathing circle */}
      <div className="relative flex items-center justify-center mb-8">
        {/* SVG progress arc */}
        <svg
          width={200}
          height={200}
          className="absolute"
          style={{ transform: "rotate(-90deg)" }}
          aria-hidden="true"
        >
          <circle
            cx={100}
            cy={100}
            r={radius}
            fill="none"
            stroke="oklch(0.72 0.18 70 / 0.2)"
            strokeWidth={4}
          />
          <motion.circle
            cx={100}
            cy={100}
            r={radius}
            fill="none"
            stroke="oklch(0.85 0.18 70)"
            strokeWidth={4}
            strokeLinecap="round"
            strokeDasharray={circumference}
            animate={{ strokeDashoffset }}
            transition={{ type: "spring", stiffness: 40, damping: 15 }}
          />
        </svg>
        {/* Breathing circle core */}
        <motion.div
          animate={{ scale: [0.8, 1.2, 0.8] }}
          transition={{
            duration: 4,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
          className="w-36 h-36 rounded-full flex items-center justify-center"
          style={{
            background:
              "radial-gradient(circle, oklch(0.75 0.18 70 / 0.4) 0%, oklch(0.55 0.15 55 / 0.2) 100%)",
            boxShadow:
              "0 0 48px oklch(0.72 0.18 70 / 0.5), 0 0 96px oklch(0.65 0.15 65 / 0.2)",
          }}
        >
          <span className="font-display text-base text-foreground/90 text-center leading-snug px-2">
            Waking
            <br />
            Gently…
          </span>
        </motion.div>
      </div>

      <motion.p
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="font-mono text-xs uppercase tracking-widest text-foreground/60 mb-2"
      >
        {Math.round(progress * 100)}% complete
      </motion.p>

      {/* Tap to confirm early */}
      {progress > 0.1 && (
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          type="button"
          onClick={onConfirm}
          data-ocid="wake.confirm_early_button"
          className="mt-6 px-6 py-3 glass-card text-foreground/80 font-body text-sm transition-smooth hover:text-foreground"
        >
          I'm Awake
        </motion.button>
      )}
    </motion.div>
  );
}

function GoodMorningModal({
  open,
  elapsedSeconds,
  stageCount,
  onEnd,
  onSnooze,
}: {
  open: boolean;
  elapsedSeconds: number;
  stageCount: number;
  onEnd: () => void;
  onSnooze: () => void;
}) {
  const hours = Math.floor(elapsedSeconds / 3600);
  const minutes = Math.floor((elapsedSeconds % 3600) / 60);
  const durationStr = hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m`;

  return (
    <Dialog open={open}>
      <DialogContent
        className="glass-panel border-accent/20 max-w-sm"
        data-ocid="wake.dialog"
        onInteractOutside={(e) => e.preventDefault()}
      >
        <DialogHeader>
          <DialogTitle
            className="font-display text-2xl text-center"
            style={{ textShadow: "0 0 24px oklch(0.72 0.18 70 / 0.6)" }}
          >
            Good Morning ☀️
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4 py-2">
          {/* Session stats */}
          <div className="grid grid-cols-2 gap-3">
            <div className="glass-surface p-3 text-center rounded-xl">
              <p className="font-mono text-xs text-muted-foreground uppercase tracking-widest mb-1">
                Duration
              </p>
              <p className="font-display text-xl text-foreground">
                {durationStr}
              </p>
            </div>
            <div className="glass-surface p-3 text-center rounded-xl">
              <p className="font-mono text-xs text-muted-foreground uppercase tracking-widest mb-1">
                Stage Changes
              </p>
              <p className="font-display text-xl text-foreground">
                {stageCount}
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-2 pt-1">
            <Button
              onClick={onEnd}
              data-ocid="wake.end_session_button"
              className="w-full bg-accent text-accent-foreground hover:bg-accent/90 font-body font-semibold"
            >
              End Session
            </Button>
            <Button
              onClick={onSnooze}
              variant="outline"
              data-ocid="wake.snooze_button"
              className="w-full border-border text-foreground hover:bg-muted font-body"
            >
              <RefreshCw size={14} className="mr-2" />
              Snooze 10 min
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

// ——— Main Page ———

export default function WakePage() {
  const {
    alarmHour,
    alarmMinute,
    wakeWindowMinutes,
    wakeActive,
    wakeProgress,
    wakeTriggeredAt,
    setWakeConfig,
    completeWake,
  } = useWakeStore();

  const {
    sessionActive,
    sessionId,
    stage,
    stageHistory,
    elapsedSeconds,
    setStage,
    endSession,
  } = useSleepStore();
  const { openCaptureModal, isCapturing } = useNotesStore();
  const recordWakeTrigger = useRecordWakeTrigger();

  const [configSaved, setConfigSaved] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const gainNodeRef = useRef<GainNode | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);

  // Wake sequence hook
  useWakeSequence({
    onWakeTriggered: () => {
      recordWakeTrigger.mutate();
    },
    gainNodeRef,
    audioContextRef,
  });

  // Show Good Morning modal exactly once when the wake sequence completes.
  // We track the previous wakeActive value to detect the falling edge (true→false).
  // sessionActive must still be true at that moment; we do NOT also check wakeProgress
  // to avoid a second trigger from the same render cycle.
  const [showLogButton, setShowLogButton] = useState(false);

  const prevWakeActiveRef = useRef(wakeActive);
  useEffect(() => {
    const justCompleted = prevWakeActiveRef.current && !wakeActive;
    prevWakeActiveRef.current = wakeActive;
    if (justCompleted && configSaved && sessionActive) {
      setShowModal(true);
      setShowLogButton(true);
    }
  }, [wakeActive, configSaved, sessionActive]);

  const handleConfigSave = (c: WakeConfig) => {
    setWakeConfig({
      alarmHour: c.alarmHour,
      alarmMinute: c.alarmMinute,
      wakeWindowMinutes: c.wakeWindowMinutes,
    });
    setConfigSaved(true);
  };

  const handleEndSession = () => {
    setShowModal(false);
    endSession();
    setStage("awake");
    setConfigSaved(false);
    completeWake();
    setShowLogButton(true);
  };

  const handleSnooze = () => {
    setShowModal(false);
    // Extend alarm by 10 min
    const totalMin = alarmHour * 60 + alarmMinute + 10;
    const newHour = Math.floor(totalMin / 60) % 24;
    const newMin = totalMin % 60;
    setWakeConfig({
      alarmHour: newHour,
      alarmMinute: newMin,
      wakeWindowMinutes: wakeWindowMinutes,
    });
    completeWake();
  };

  const armed = configSaved && sessionActive;
  const lastTriggeredStr = wakeTriggeredAt
    ? new Date(wakeTriggeredAt).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      })
    : null;

  return (
    <Layout stage={wakeActive ? "waking" : stage}>
      <div className="flex flex-col gap-6 px-4 pt-6 pb-4 max-w-md mx-auto">
        {/* Page header */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 200, damping: 25 }}
          data-ocid="wake.page"
        >
          <h1 className="font-display text-2xl font-bold text-foreground mb-1">
            Smart Wake
          </h1>
          <p className="font-body text-sm text-muted-foreground">
            Awakens you at your lightest moment.
          </p>
        </motion.div>

        {/* Armed status or configure prompt */}
        <AnimatePresence mode="wait">
          {armed ? (
            <WakeArmedCard
              key="armed"
              alarmHour={alarmHour}
              alarmMinute={alarmMinute}
              wakeWindowMinutes={wakeWindowMinutes}
              wakeTriggeredAt={wakeTriggeredAt}
            />
          ) : (
            <motion.div
              key="idle"
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ type: "spring", stiffness: 180, damping: 22 }}
              className="glass-card p-6 text-center space-y-3"
              data-ocid="wake.configure_prompt"
            >
              <div className="flex justify-center">
                <div className="w-14 h-14 rounded-full bg-muted/30 border border-border flex items-center justify-center">
                  <Bell size={24} className="text-muted-foreground" />
                </div>
              </div>
              <h2 className="font-display text-lg text-foreground">
                Configure Your Wake Window
              </h2>
              <p className="font-body text-sm text-muted-foreground">
                {!sessionActive
                  ? "Start a sleep session first, then arm your wake monitor."
                  : "Set your target wake time below to arm the smart wake system."}
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Config form */}
        <WakeConfigForm
          config={{ alarmHour, alarmMinute, wakeWindowMinutes }}
          onSave={handleConfigSave}
        />

        {/* Last triggered */}
        {lastTriggeredStr && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center font-mono text-xs text-muted-foreground"
            data-ocid="wake.last_triggered_footer"
          >
            Last wake triggered at {lastTriggeredStr}
          </motion.p>
        )}

        {/* Log Your Rest button */}
        <AnimatePresence>
          {showLogButton && !isCapturing && (
            <motion.div
              key="log-rest-btn"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ type: "spring", stiffness: 320, damping: 28 }}
            >
              <button
                type="button"
                onClick={() =>
                  openCaptureModal(sessionId != null ? BigInt(sessionId) : 0n)
                }
                data-ocid="wake.log_rest_button"
                className="w-full flex items-center justify-center gap-2.5 py-3.5 rounded-2xl font-mono text-sm font-semibold uppercase tracking-[0.14em] transition-smooth focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                style={{
                  background: "oklch(0.72 0.19 195 / 0.1)",
                  border: "1.5px solid oklch(0.72 0.19 195 / 0.55)",
                  color: "oklch(0.72 0.19 195)",
                  boxShadow: "0 0 18px oklch(0.72 0.19 195 / 0.12)",
                }}
              >
                <BookOpen size={15} />
                LOG YOUR REST
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Manual log button (always available) */}
        {!showLogButton && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <button
              type="button"
              onClick={() => openCaptureModal(0n)}
              data-ocid="wake.manual_log_button"
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl font-mono text-xs uppercase tracking-wider focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 transition-smooth"
              style={{
                background: "oklch(0.12 0 0 / 0.5)",
                border: "1px solid oklch(0.22 0.02 260 / 0.4)",
                color: "oklch(0.45 0 0)",
              }}
            >
              <BookOpen size={12} />
              Log Your Rest
            </button>
          </motion.div>
        )}

        {/* Privacy note */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="flex items-start gap-3 glass-surface px-4 py-3 rounded-xl"
          data-ocid="wake.privacy_note"
        >
          <Shield size={14} className="text-muted-foreground mt-0.5 shrink-0" />
          <p className="font-body text-xs text-muted-foreground leading-relaxed">
            All detection happens on your device. No audio leaves your phone.
          </p>
        </motion.div>
      </div>

      {/* Wake overlay (Framer Motion AnimatePresence) */}
      <AnimatePresence>
        {wakeActive && (
          <WakeOverlay
            progress={wakeProgress}
            onConfirm={() => {
              completeWake();
              setShowModal(true);
            }}
          />
        )}
      </AnimatePresence>

      {/* Good Morning modal */}
      <GoodMorningModal
        open={showModal}
        elapsedSeconds={elapsedSeconds}
        stageCount={stageHistory.length}
        onEnd={handleEndSession}
        onSnooze={handleSnooze}
      />

      {/* Post-wake notes capture */}
      <NotesCaptureModal />
    </Layout>
  );
}
