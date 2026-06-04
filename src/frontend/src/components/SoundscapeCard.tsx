import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { DisplaySoundscape } from "@/types/soundscapeDisplay";
import { Pause, Play, Radio } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useRef } from "react";

interface SoundscapeCardProps {
  soundscape: DisplaySoundscape;
  index: number;
  isActive: boolean;
  isPlaying: boolean;
  onPlay: (id: number, frequencyTag: string) => void;
  onPause: () => void;
}

const INTENT_STYLES: Record<
  string,
  { badge: string; glow: string; label: string }
> = {
  Healing: {
    badge: "bg-violet-light/20 text-foreground border-violet-light/40",
    glow: "0 0 30px oklch(0.45 0.18 280 / 0.35), 0 0 80px oklch(0.45 0.18 280 / 0.12)",
    label: "Healing",
  },
  Calm: {
    badge: "bg-primary/20 text-foreground border-primary/40",
    glow: "0 0 30px oklch(0.45 0.12 260 / 0.35), 0 0 80px oklch(0.45 0.12 260 / 0.12)",
    label: "Calm",
  },
  Focus: {
    badge: "bg-accent/20 text-foreground border-accent/40",
    glow: "0 0 30px oklch(0.72 0.18 70 / 0.3), 0 0 80px oklch(0.72 0.18 70 / 0.1)",
    label: "Focus",
  },
};

const FREQ_STYLES: Record<string, { badge: string; label: string }> = {
  Delta: {
    badge: "bg-midnight-deep/30 text-foreground border-midnight-deep/50",
    label: "Delta 1.5 Hz",
  },
  Theta: {
    badge: "bg-purple-rem/20 text-foreground border-purple-rem/40",
    label: "Theta 6 Hz",
  },
};

function MiniWaveCanvas({ isActive }: { isActive: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);
  const phaseRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const W = canvas.width;
    const H = canvas.height;

    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      const amp = isActive ? 10 : 5;
      const speed = isActive ? 0.05 : 0.02;
      phaseRef.current += speed;

      for (let wave = 0; wave < 3; wave++) {
        const alpha = isActive ? 0.5 - wave * 0.12 : 0.2 - wave * 0.05;
        const color = isActive
          ? `oklch(0.6 0.14 ${260 + wave * 20} / ${alpha})`
          : `oklch(0.4 0.08 260 / ${alpha})`;

        ctx.beginPath();
        ctx.strokeStyle = color;
        ctx.lineWidth = 1.5;

        for (let x = 0; x <= W; x += 2) {
          const freq = 1.5 + wave * 0.5;
          const y =
            H / 2 +
            amp *
              Math.sin(
                (x / W) * Math.PI * freq * 2 + phaseRef.current + wave * 0.8,
              );
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      animRef.current = requestAnimationFrame(draw);
    };

    animRef.current = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(animRef.current);
  }, [isActive]);

  return (
    <canvas
      ref={canvasRef}
      width={200}
      height={40}
      className="w-full h-10 opacity-80"
    />
  );
}

export function SoundscapeCard({
  soundscape,
  index,
  isActive,
  isPlaying,
  onPlay,
  onPause,
}: SoundscapeCardProps) {
  const intentStyle = INTENT_STYLES[soundscape.intent] ?? INTENT_STYLES.Calm;
  const freqStyle = FREQ_STYLES[soundscape.frequencyTag] ?? FREQ_STYLES.Theta;
  const activeAndPlaying = isActive && isPlaying;

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.5,
        delay: index * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      data-ocid={`soundscapes.card.${index + 1}`}
      className={cn(
        "glass-card relative flex flex-col gap-3 p-5 transition-smooth cursor-default",
        isActive && "border-primary/50",
      )}
      style={{
        boxShadow: isActive ? intentStyle.glow : undefined,
        background: isActive
          ? "oklch(var(--card) / 0.7)"
          : "oklch(var(--card) / 0.45)",
      }}
    >
      {/* Active playing pulse ring */}
      {activeAndPlaying && (
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-[var(--radius)] pointer-events-none animate-pulse"
          style={{
            boxShadow: intentStyle.glow,
          }}
        />
      )}

      {/* Header row */}
      <div className="flex items-start justify-between gap-2">
        <div className="flex flex-col gap-1.5 min-w-0">
          <h3 className="font-display text-base font-semibold text-foreground leading-tight truncate">
            {soundscape.name}
          </h3>
          <div className="flex flex-wrap gap-1.5">
            <Badge
              variant="outline"
              className={cn(
                "text-[10px] font-mono uppercase tracking-wider px-2 py-0.5",
                intentStyle.badge,
              )}
            >
              {intentStyle.label}
            </Badge>
            <Badge
              variant="outline"
              className={cn(
                "text-[10px] font-mono uppercase tracking-wider px-2 py-0.5",
                freqStyle.badge,
              )}
            >
              {freqStyle.label}
            </Badge>
          </div>
        </div>

        {/* Playing indicator */}
        {activeAndPlaying && (
          <div
            className="flex items-center gap-0.5 shrink-0 pt-0.5"
            aria-label="Now playing"
          >
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className="w-0.5 rounded-full bg-accent animate-bounce"
                style={{
                  height: `${10 + i * 4}px`,
                  animationDelay: `${i * 0.12}s`,
                  animationDuration: "0.8s",
                }}
              />
            ))}
          </div>
        )}
      </div>

      {/* Description */}
      <p className="text-muted-foreground text-xs leading-relaxed line-clamp-2">
        {soundscape.description}
      </p>

      {/* Mini wave visualization */}
      <MiniWaveCanvas isActive={isActive} />

      {/* Play / Pause */}
      <Button
        data-ocid={`soundscapes.card.${index + 1}.${activeAndPlaying ? "pause_button" : "primary_button"}`}
        variant="outline"
        size="sm"
        className={cn(
          "w-full gap-2 transition-smooth font-mono text-xs uppercase tracking-widest",
          activeAndPlaying
            ? "border-accent/50 text-accent bg-accent/10 hover:bg-accent/20"
            : "border-primary/30 text-foreground/80 bg-primary/10 hover:bg-primary/20",
        )}
        onClick={() => {
          if (activeAndPlaying) {
            onPause();
          } else {
            onPlay(soundscape.id, soundscape.frequencyTag);
          }
        }}
      >
        {activeAndPlaying ? (
          <>
            <Pause size={13} className="fill-current" />
            Pause
          </>
        ) : (
          <>
            <Play size={13} className="fill-current" />
            {isActive ? "Resume" : "Play"}
          </>
        )}
      </Button>

      {/* Preview mode badge */}
      <div className="flex items-center gap-1.5 justify-center">
        <Radio size={10} className="text-muted-foreground/60" />
        <span className="text-[9px] font-mono text-muted-foreground/60 uppercase tracking-widest">
          Preview Mode · Binaural Engine
        </span>
      </div>
    </motion.div>
  );
}
