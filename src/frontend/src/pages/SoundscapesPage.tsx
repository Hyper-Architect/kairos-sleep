import {
  type Soundscape as BackendSoundscape,
  FrequencyTag,
  IntentLabel,
} from "@/backend";
import { Layout } from "@/components/Layout";
import { SoundscapeCard } from "@/components/SoundscapeCard";
import { Skeleton } from "@/components/ui/skeleton";
import { Slider } from "@/components/ui/slider";
import { useListSoundscapes } from "@/hooks/useBackend";
import { cn } from "@/lib/utils";
import { useAudioStore } from "@/stores/audioStore";
import type { FrequencyMode } from "@/types/sleep";
import type { DisplaySoundscape } from "@/types/soundscapeDisplay";
import { Info, Pause, Play, Volume2, Waves } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

// Fallback seed data for MVP
const SEED_SOUNDSCAPES: DisplaySoundscape[] = [
  {
    id: 1,
    name: "Deep Space",
    frequencyTag: "Delta",
    description:
      "Vast interstellar drones layered with sub-harmonic pulses. Guides the mind into profound restorative delta states for cellular repair.",
    intent: "Healing",
  },
  {
    id: 2,
    name: "Rain",
    frequencyTag: "Theta",
    description:
      "Gentle rainfall textures woven with theta-band binaural beats. Dissolves tension and eases the nervous system into twilight awareness.",
    intent: "Calm",
  },
  {
    id: 3,
    name: "Lo-Fi",
    frequencyTag: "Theta",
    description:
      "Warm vinyl crackle and mellow chord progressions entrained to 6 Hz. Sustains focused light sleep and vivid REM dreaming.",
    intent: "Focus",
  },
];

function toDisplaySoundscape(s: BackendSoundscape): DisplaySoundscape {
  return {
    id: Number(s.id),
    name: s.name,
    description: s.description,
    frequencyTag: s.frequencyTag === FrequencyTag.delta ? "Delta" : "Theta",
    intent:
      s.intent === IntentLabel.healing
        ? "Healing"
        : s.intent === IntentLabel.calm
          ? "Calm"
          : "Focus",
  };
}

const FREQ_INFO = [
  {
    intent: "Healing",
    freq: "Delta 1.5 Hz",
    note: "Deep restoration · cellular repair · growth hormone release",
    color: "oklch(0.45 0.18 280 / 0.3)",
  },
  {
    intent: "Calm",
    freq: "Theta 6 Hz",
    note: "Twilight state · emotional integration · memory consolidation",
    color: "oklch(0.45 0.12 260 / 0.3)",
  },
  {
    intent: "Focus",
    freq: "Theta 6 Hz",
    note: "Light REM · creative flow · hypnagogic imagery",
    color: "oklch(0.72 0.18 70 / 0.2)",
  },
];

function FreqInfoRow({
  intent,
  freq,
  note,
  color,
}: {
  intent: string;
  freq: string;
  note: string;
  color: string;
}) {
  return (
    <div className="flex items-start gap-3 py-2">
      <span
        className="shrink-0 mt-0.5 w-2 h-2 rounded-full"
        style={{ background: color.replace("/ 0.", "/ 0.9") }}
        aria-hidden="true"
      />
      <div className="min-w-0">
        <span className="text-xs font-mono font-medium text-foreground/90">
          {intent}
        </span>
        <span className="text-xs text-muted-foreground mx-1.5">→</span>
        <span className="text-xs font-mono text-accent">{freq}</span>
        <p className="text-[10px] text-muted-foreground/70 mt-0.5 leading-relaxed">
          {note}
        </p>
      </div>
    </div>
  );
}

function CardSkeleton({ index }: { index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="glass-card p-5 flex flex-col gap-3"
    >
      <div className="flex justify-between items-start">
        <div className="flex flex-col gap-2 flex-1">
          <Skeleton className="h-5 w-3/4 bg-primary/10 rounded" />
          <div className="flex gap-2">
            <Skeleton className="h-4 w-16 bg-primary/8 rounded-full" />
            <Skeleton className="h-4 w-14 bg-primary/8 rounded-full" />
          </div>
        </div>
      </div>
      <Skeleton className="h-8 w-full bg-primary/5 rounded" />
      <Skeleton className="h-10 w-full bg-primary/5 rounded" />
      <Skeleton className="h-8 w-full bg-primary/5 rounded" />
    </motion.div>
  );
}

function PlaybackBar({
  soundscapeName,
  frequencyTag,
  isPlaying,
  volume,
  binauralIntensity,
  onToggle,
  onVolumeChange,
  onIntensityChange,
}: {
  soundscapeName: string;
  frequencyTag: string;
  isPlaying: boolean;
  volume: number;
  binauralIntensity: number;
  onToggle: () => void;
  onVolumeChange: (v: number) => void;
  onIntensityChange: (v: number) => void;
}) {
  const freqLabel = frequencyTag === "Delta" ? "Delta 1.5 Hz" : "Theta 6 Hz";

  return (
    <motion.div
      key="playback-bar"
      data-ocid="soundscapes.playback_bar"
      initial={{ opacity: 0, y: 48 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 48 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="fixed bottom-24 inset-x-4 z-30 glass-panel px-5 py-4 glow-indigo"
    >
      {/* Title row */}
      <div className="flex items-center justify-between gap-3 mb-4">
        <div className="flex flex-col min-w-0">
          <span className="font-display text-sm font-semibold text-foreground truncate">
            {soundscapeName}
          </span>
          <span className="text-[10px] font-mono text-accent uppercase tracking-widest">
            {freqLabel} · Binaural Active
          </span>
        </div>

        <button
          data-ocid={`soundscapes.playback_bar.${isPlaying ? "pause_button" : "primary_button"}`}
          type="button"
          onClick={onToggle}
          className={cn(
            "shrink-0 w-10 h-10 rounded-full flex items-center justify-center transition-smooth",
            isPlaying
              ? "bg-accent/20 border border-accent/50 text-accent hover:bg-accent/30"
              : "bg-primary/20 border border-primary/40 text-foreground hover:bg-primary/30",
          )}
          aria-label={isPlaying ? "Pause" : "Play"}
        >
          {isPlaying ? (
            <Pause size={16} className="fill-current" />
          ) : (
            <Play size={16} className="fill-current" />
          )}
        </button>
      </div>

      {/* Sliders */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <Volume2 size={12} className="text-muted-foreground" />
              <span className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest">
                Volume
              </span>
            </div>
            <span className="text-[10px] font-mono text-accent">{volume}%</span>
          </div>
          <Slider
            data-ocid="soundscapes.playback_bar.volume_input"
            min={0}
            max={100}
            step={1}
            value={[volume]}
            onValueChange={([v]) => onVolumeChange(v)}
            className="[&_[role=slider]]:bg-accent [&_[role=slider]]:border-accent [&_.bg-primary]:bg-accent"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <Waves size={12} className="text-muted-foreground" />
              <span className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest">
                Binaural
              </span>
            </div>
            <span className="text-[10px] font-mono text-accent">
              {binauralIntensity}%
            </span>
          </div>
          <Slider
            data-ocid="soundscapes.playback_bar.binaural_input"
            min={0}
            max={100}
            step={1}
            value={[binauralIntensity]}
            onValueChange={([v]) => onIntensityChange(v)}
            className="[&_[role=slider]]:bg-accent [&_[role=slider]]:border-accent [&_.bg-primary]:bg-accent"
          />
        </div>
      </div>
    </motion.div>
  );
}

export default function SoundscapesPage() {
  const { data: backendSoundscapes, isLoading } = useListSoundscapes();
  const {
    activeSoundscapeId,
    isPlaying,
    volume,
    binauralIntensity,
    setSoundscape,
    setPlaying,
    setVolume,
    setBinauralIntensity,
    setFrequency,
  } = useAudioStore();

  const soundscapes: DisplaySoundscape[] =
    backendSoundscapes && backendSoundscapes.length > 0
      ? backendSoundscapes.map(toDisplaySoundscape)
      : SEED_SOUNDSCAPES;

  const activeSoundscape = soundscapes.find((s) => s.id === activeSoundscapeId);

  function handlePlay(id: number, frequencyTag: string) {
    setSoundscape(id);
    setPlaying(true);
    const mode: FrequencyMode = frequencyTag === "Delta" ? "delta" : "theta";
    setFrequency(mode);
  }

  function handlePause() {
    setPlaying(false);
  }

  function handleToggle() {
    setPlaying(!isPlaying);
  }

  return (
    <Layout stage="light">
      <div className="px-4 pb-8 pt-6 max-w-3xl mx-auto">
        {/* Page heading */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8 text-center"
          data-ocid="soundscapes.page"
        >
          <h1
            className="font-display text-3xl font-bold gradient-text mb-2"
            style={{ textShadow: "0 0 40px oklch(0.5 0.15 260 / 0.3)" }}
          >
            Soundscape Library
          </h1>
          <p className="text-muted-foreground text-sm font-body leading-relaxed">
            Curated neuro-acoustic environments for sleep entrainment.
          </p>
        </motion.div>

        {/* Soundscape grid */}
        <section
          data-ocid="soundscapes.list"
          className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8"
          aria-label="Soundscape library"
        >
          {isLoading
            ? [0, 1, 2].map((i) => <CardSkeleton key={i} index={i} />)
            : soundscapes.map((s, i) => (
                <SoundscapeCard
                  key={s.id}
                  soundscape={s}
                  index={i}
                  isActive={activeSoundscapeId === s.id}
                  isPlaying={isPlaying && activeSoundscapeId === s.id}
                  onPlay={handlePlay}
                  onPause={handlePause}
                />
              ))}
        </section>

        {/* Frequency mapping info */}
        <motion.section
          data-ocid="soundscapes.freq_info.section"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="glass-surface px-5 py-4"
        >
          <div className="flex items-center gap-2 mb-3">
            <Info size={13} className="text-muted-foreground shrink-0" />
            <span className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">
              Intent → Frequency Mapping
            </span>
          </div>
          <div className="divide-y divide-border/20">
            {FREQ_INFO.map((f) => (
              <FreqInfoRow key={f.intent} {...f} />
            ))}
          </div>
        </motion.section>
      </div>

      {/* Floating playback bar */}
      <AnimatePresence>
        {activeSoundscapeId !== null && activeSoundscape && (
          <PlaybackBar
            soundscapeName={activeSoundscape.name}
            frequencyTag={activeSoundscape.frequencyTag}
            isPlaying={isPlaying}
            volume={volume}
            binauralIntensity={binauralIntensity}
            onToggle={handleToggle}
            onVolumeChange={setVolume}
            onIntensityChange={setBinauralIntensity}
          />
        )}
      </AnimatePresence>
    </Layout>
  );
}
