import type { SleepStage } from "@/types/sleep";
import { useEffect, useRef } from "react";

interface WaveVisualizerProps {
  stage: SleepStage;
  isActive: boolean;
  binauralFreq: number;
  className?: string;
}

interface WaveLayer {
  amplitude: number;
  frequency: number;
  phase: number;
  speed: number;
  color: string;
  alpha: number;
}

const STAGE_CONFIGS: Record<
  SleepStage,
  { layers: WaveLayer[]; pulseHz: number }
> = {
  awake: {
    pulseHz: 0, // no binaural
    layers: [
      {
        amplitude: 0.25,
        frequency: 2.2,
        phase: 0,
        speed: 0.032,
        color: "oklch(0.55 0.18 260)",
        alpha: 0.9,
      },
      {
        amplitude: 0.18,
        frequency: 3.1,
        phase: 1.2,
        speed: 0.045,
        color: "oklch(0.48 0.14 265)",
        alpha: 0.6,
      },
      {
        amplitude: 0.12,
        frequency: 4.5,
        phase: 2.4,
        speed: 0.06,
        color: "oklch(0.65 0.1 250)",
        alpha: 0.35,
      },
    ],
  },
  light: {
    pulseHz: 6,
    layers: [
      {
        amplitude: 0.3,
        frequency: 1.6,
        phase: 0,
        speed: 0.022,
        color: "oklch(0.55 0.22 285)",
        alpha: 0.85,
      },
      {
        amplitude: 0.22,
        frequency: 2.4,
        phase: 0.8,
        speed: 0.03,
        color: "oklch(0.45 0.18 275)",
        alpha: 0.6,
      },
      {
        amplitude: 0.15,
        frequency: 3.2,
        phase: 1.6,
        speed: 0.04,
        color: "oklch(0.7 0.12 280)",
        alpha: 0.3,
      },
    ],
  },
  deep: {
    pulseHz: 1.5,
    layers: [
      {
        amplitude: 0.42,
        frequency: 0.9,
        phase: 0,
        speed: 0.008,
        color: "oklch(0.28 0.14 245)",
        alpha: 0.95,
      },
      {
        amplitude: 0.32,
        frequency: 1.4,
        phase: 1.0,
        speed: 0.012,
        color: "oklch(0.22 0.1 250)",
        alpha: 0.7,
      },
      {
        amplitude: 0.2,
        frequency: 2.0,
        phase: 2.0,
        speed: 0.016,
        color: "oklch(0.38 0.08 255)",
        alpha: 0.4,
      },
    ],
  },
  rem: {
    pulseHz: 6,
    layers: [
      {
        amplitude: 0.35,
        frequency: 1.8,
        phase: 0,
        speed: 0.018,
        color: "oklch(0.48 0.24 295)",
        alpha: 0.9,
      },
      {
        amplitude: 0.28,
        frequency: 2.6,
        phase: 0.9,
        speed: 0.025,
        color: "oklch(0.38 0.2 285)",
        alpha: 0.65,
      },
      {
        amplitude: 0.2,
        frequency: 3.8,
        phase: 1.8,
        speed: 0.034,
        color: "oklch(0.62 0.18 300)",
        alpha: 0.38,
      },
    ],
  },
  waking: {
    pulseHz: 0,
    layers: [
      {
        amplitude: 0.28,
        frequency: 2.0,
        phase: 0,
        speed: 0.028,
        color: "oklch(0.72 0.18 70)",
        alpha: 0.85,
      },
      {
        amplitude: 0.2,
        frequency: 2.8,
        phase: 1.1,
        speed: 0.038,
        color: "oklch(0.65 0.15 55)",
        alpha: 0.55,
      },
      {
        amplitude: 0.14,
        frequency: 3.6,
        phase: 2.2,
        speed: 0.05,
        color: "oklch(0.8 0.1 65)",
        alpha: 0.3,
      },
    ],
  },
};

export function WaveVisualizer({
  stage,
  isActive,
  binauralFreq,
  className = "",
}: WaveVisualizerProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animFrameRef = useRef<number>(0);
  const timeRef = useRef(0);
  const stageRef = useRef(stage);
  const activeRef = useRef(isActive);
  const freqRef = useRef(binauralFreq);

  // Keep refs in sync with props without restarting animation
  useEffect(() => {
    stageRef.current = stage;
  }, [stage]);
  useEffect(() => {
    activeRef.current = isActive;
  }, [isActive]);
  useEffect(() => {
    freqRef.current = binauralFreq;
  }, [binauralFreq]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let lastTs = 0;

    function resize() {
      if (!canvas) return;
      canvas.width = canvas.offsetWidth * window.devicePixelRatio;
      canvas.height = canvas.offsetHeight * window.devicePixelRatio;
      ctx?.scale(window.devicePixelRatio, window.devicePixelRatio);
    }
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    function drawWave(
      layer: WaveLayer,
      t: number,
      w: number,
      h: number,
      pulseMod: number,
    ) {
      if (!ctx) return;
      const midY = h * 0.5;
      const ampPx = (layer.amplitude + pulseMod * 0.08) * h * 0.38;
      const grad = ctx.createLinearGradient(0, midY - ampPx, 0, midY + ampPx);
      grad.addColorStop(0, `${layer.color} / 0`);
      grad.addColorStop(0.4, layer.color);
      grad.addColorStop(1, `${layer.color} / 0`);

      ctx.beginPath();
      ctx.moveTo(0, midY);
      const steps = Math.ceil(w / 2);
      for (let i = 0; i <= steps; i++) {
        const x = (i / steps) * w;
        const nx = x / w;
        const y =
          midY +
          Math.sin(
            nx * Math.PI * 2 * layer.frequency +
              layer.phase +
              t * layer.speed * 60,
          ) *
            ampPx *
            Math.sin(nx * Math.PI);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      // Close path for filled area
      ctx.lineTo(w, midY);
      ctx.closePath();

      const fillGrad = ctx.createLinearGradient(0, 0, 0, h);
      fillGrad.addColorStop(
        0,
        layer.color.replace(")", ` / ${layer.alpha * 0.4})`),
      );
      fillGrad.addColorStop(
        0.5,
        layer.color.replace(")", ` / ${layer.alpha * 0.15})`),
      );
      fillGrad.addColorStop(1, layer.color.replace(")", " / 0)"));
      ctx.fillStyle = fillGrad;
      ctx.fill();

      // Draw stroke
      ctx.beginPath();
      for (let i = 0; i <= steps; i++) {
        const x = (i / steps) * w;
        const nx = x / w;
        const y =
          midY +
          Math.sin(
            nx * Math.PI * 2 * layer.frequency +
              layer.phase +
              t * layer.speed * 60,
          ) *
            ampPx *
            Math.sin(nx * Math.PI);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = layer.color.replace(")", ` / ${layer.alpha})`);
      ctx.lineWidth = 2;
      ctx.shadowColor = layer.color;
      ctx.shadowBlur = 12;
      ctx.stroke();
      ctx.shadowBlur = 0;
    }

    function render(ts: number) {
      animFrameRef.current = requestAnimationFrame(render);
      const dt = (ts - lastTs) / 1000;
      lastTs = ts;
      if (!ctx || !canvas) return;

      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;
      ctx.clearRect(0, 0, w, h);

      const config = STAGE_CONFIGS[stageRef.current];
      const speed = activeRef.current ? 1 : 0.15;
      timeRef.current += dt * speed;

      // Pulse modulation driven by binaural freq (visual beat)
      const freq = freqRef.current;
      const pulseMod =
        freq > 0
          ? Math.sin(timeRef.current * Math.PI * 2 * freq) * 0.5 + 0.5
          : 0;

      for (const layer of config.layers) {
        drawWave(layer, timeRef.current, w, h, pulseMod);
      }

      // Center state label overlay
      if (!activeRef.current) {
        ctx.globalAlpha = 0.35;
        ctx.fillStyle = "oklch(0.75 0.05 260)";
        ctx.font = `500 12px "DM Sans", sans-serif`;
        ctx.textAlign = "center";
        ctx.letterSpacing = "0.15em";
        ctx.fillText("START SESSION TO VISUALIZE", w / 2, h * 0.88);
        ctx.globalAlpha = 1;
      }
    }

    animFrameRef.current = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(animFrameRef.current);
      ro.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={`w-full h-full ${className}`}
      aria-label={`Wave visualizer — current stage: ${stage}`}
      role="img"
    />
  );
}
