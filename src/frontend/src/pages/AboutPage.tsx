import { Layout } from "@/components/Layout";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import {
  Activity,
  Brain,
  Database,
  Moon,
  Shield,
  Sunrise,
  Waves,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";

// ─── Fade-in section wrapper ──────────────────────────────────────────────────
function Section({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay }}
      className={className}
    >
      {children}
    </motion.section>
  );
}

// ─── Glassmorphic card ────────────────────────────────────────────────────────
function GlassCard({
  children,
  className = "",
  amber = false,
}: {
  children: React.ReactNode;
  className?: string;
  amber?: boolean;
}) {
  return (
    <div
      className={`glass-card shadow-glass-md p-6 ${amber ? "glow-amber" : "glow-indigo"} ${className}`}
      style={
        amber
          ? {
              background: "oklch(0.14 0.04 60 / 0.55)",
              borderColor: "oklch(0.72 0.18 70 / 0.25)",
            }
          : undefined
      }
    >
      {children}
    </div>
  );
}

// ─── Section heading ──────────────────────────────────────────────────────────
function SectionHeading({
  icon: Icon,
  label,
  sub,
  amber = false,
}: {
  icon: React.ElementType;
  label: string;
  sub?: string;
  amber?: boolean;
}) {
  return (
    <div className="flex items-start gap-3 mb-5">
      <div
        className={`p-2 rounded-xl ${amber ? "bg-accent/10 text-accent" : "bg-primary/10 text-primary"}`}
      >
        <Icon size={20} strokeWidth={1.8} />
      </div>
      <div>
        <h2 className="font-display font-semibold text-lg text-foreground leading-tight">
          {label}
        </h2>
        {sub && (
          <p className="text-muted-foreground text-sm mt-0.5 leading-snug">
            {sub}
          </p>
        )}
      </div>
    </div>
  );
}

// ─── Syntax token helpers ─────────────────────────────────────────────────────
const K = ({ children }: { children: React.ReactNode }) => (
  <span style={{ color: "oklch(0.72 0.18 280)" }}>{children}</span>
);
const T = ({ children }: { children: React.ReactNode }) => (
  <span style={{ color: "oklch(0.65 0.18 170)" }}>{children}</span>
);
const S = ({ children }: { children: React.ReactNode }) => (
  <span style={{ color: "oklch(0.72 0.18 70)" }}>{children}</span>
);
const C = ({ children }: { children: React.ReactNode }) => (
  <span style={{ color: "oklch(0.50 0.04 260)" }}>{children}</span>
);
const N = ({ children }: { children: React.ReactNode }) => (
  <span style={{ color: "oklch(0.70 0.12 200)" }}>{children}</span>
);
const P = ({ children }: { children: React.ReactNode }) => (
  <span style={{ color: "oklch(0.78 0.12 260)" }}>{children}</span>
);

// ─── Code block wrapper ───────────────────────────────────────────────────────
function CodeBlock({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="rounded-xl overflow-x-auto"
      style={{
        background: "oklch(0.10 0.06 260 / 0.7)",
        border: "1px solid oklch(0.30 0.10 260 / 0.3)",
        backdropFilter: "blur(12px)",
      }}
    >
      <pre className="font-mono text-xs leading-relaxed p-5 text-foreground/80 whitespace-pre">
        {children}
      </pre>
    </div>
  );
}

// ─── Pipeline step pill ───────────────────────────────────────────────────────
function PipelineStep({
  num,
  title,
  detail,
  last = false,
}: {
  num: number;
  title: string;
  detail: string;
  last?: boolean;
}) {
  return (
    <div className="flex items-start gap-3 relative">
      {!last && (
        <div
          className="absolute left-[18px] top-9 w-px"
          style={{
            height: "calc(100% - 4px)",
            background: "oklch(0.45 0.12 260 / 0.3)",
          }}
        />
      )}
      <div
        className="flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center text-sm font-mono font-semibold text-foreground z-10"
        style={{
          background: "oklch(0.25 0.12 260 / 0.7)",
          border: "1px solid oklch(0.45 0.14 260 / 0.5)",
          boxShadow: "0 0 12px oklch(0.45 0.12 260 / 0.3)",
        }}
      >
        {num}
      </div>
      <div className="pb-5">
        <p className="font-display font-semibold text-foreground text-sm leading-tight">
          {title}
        </p>
        <p className="text-muted-foreground text-xs mt-0.5 leading-relaxed">
          {detail}
        </p>
      </div>
    </div>
  );
}

// ─── PRD feature row ──────────────────────────────────────────────────────────
const PRD_FEATURES = [
  {
    name: "Core Audio Engine",
    status: "Live",
    desc: "Real-time binaural beat generation: Delta 1.5 Hz, Theta 6 Hz over 110 Hz carrier.",
  },
  {
    name: "Sleep Stage Detection",
    status: "Live",
    desc: "Heuristic classifier using RMS amplitude, ZCR, and dominant frequency band.",
  },
  {
    name: "Smart Wake Sequence",
    status: "Live",
    desc: "Automatic wake trigger when light-sleep stage detected within target window.",
  },
  {
    name: "Soundscape Library",
    status: "Live",
    desc: "3–5 pre-seeded demo soundscapes (Deep Space, Rain, Lo-Fi) ship on launch.",
  },
  {
    name: "Session Persistence",
    status: "Live",
    desc: "Sleep sessions stored on-chain via Internet Computer / Motoko backend.",
  },
  {
    name: "Admin Panel",
    status: "Deferred",
    desc: "Firebase upload workflow for curated soundscapes. Planned for v1.1.",
  },
];

// ─── Tech stack items ─────────────────────────────────────────────────────────
const TECH_STACK = [
  {
    name: "Web Audio API",
    badge: "indigo",
    note: "Binaural beat synthesis via OscillatorNode",
  },
  {
    name: "getUserMedia",
    badge: "indigo",
    note: "On-device mic capture — no server transmission",
  },
  {
    name: "React + TypeScript",
    badge: "violet",
    note: "Component UI with full type safety",
  },
  {
    name: "Framer Motion",
    badge: "violet",
    note: "Cinematic entrance animations and transitions",
  },
  {
    name: "Zustand",
    badge: "violet",
    note: "Lightweight in-app state management",
  },
  {
    name: "Internet Computer",
    badge: "amber",
    note: "Motoko canister for session persistence",
  },
  {
    name: "Internet Identity",
    badge: "amber",
    note: "Privacy-preserving authentication",
  },
];

const BADGE_COLORS: Record<string, React.CSSProperties> = {
  indigo: {
    background: "oklch(0.45 0.12 260 / 0.2)",
    color: "oklch(0.75 0.12 260)",
    border: "1px solid oklch(0.45 0.12 260 / 0.3)",
  },
  violet: {
    background: "oklch(0.38 0.18 280 / 0.2)",
    color: "oklch(0.80 0.15 280)",
    border: "1px solid oklch(0.38 0.18 280 / 0.3)",
  },
  amber: {
    background: "oklch(0.72 0.18 70 / 0.15)",
    color: "oklch(0.85 0.14 70)",
    border: "1px solid oklch(0.72 0.18 70 / 0.3)",
  },
};

// ─── WaveCanvas background ────────────────────────────────────────────────────
function WaveCanvas() {
  const canvasRef = React.useRef<HTMLCanvasElement>(null);
  const rafRef = React.useRef<number>(0);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let t = 0;
    function resize() {
      if (!canvas) return;
      canvas.width = canvas.offsetWidth * window.devicePixelRatio;
      canvas.height = canvas.offsetHeight * window.devicePixelRatio;
    }
    resize();
    window.addEventListener("resize", resize);

    function draw() {
      if (!canvas || !ctx) return;
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      const waves = [
        {
          amp: h * 0.08,
          freq: 0.012,
          speed: 0.018,
          y: h * 0.5,
          alpha: 0.18,
          hue: 260,
        },
        {
          amp: h * 0.05,
          freq: 0.018,
          speed: 0.024,
          y: h * 0.6,
          alpha: 0.12,
          hue: 280,
        },
        {
          amp: h * 0.06,
          freq: 0.009,
          speed: 0.012,
          y: h * 0.4,
          alpha: 0.1,
          hue: 250,
        },
      ];

      for (const wave of waves) {
        ctx.beginPath();
        for (let x = 0; x <= w; x += 2) {
          const y =
            wave.y +
            Math.sin(x * wave.freq + t * wave.speed) * wave.amp +
            Math.sin(x * wave.freq * 0.5 + t * wave.speed * 0.7) *
              wave.amp *
              0.4;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = `oklch(0.55 0.15 ${wave.hue} / ${wave.alpha})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }

      t++;
      rafRef.current = requestAnimationFrame(draw);
    }

    draw();
    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      tabIndex={-1}
      className="absolute inset-0 w-full h-full pointer-events-none focus:outline-none"
      style={{ outline: "none" }}
    />
  );
}

// ─── Main component ───────────────────────────────────────────────────────────
import React from "react";

export default function AboutPage() {
  return (
    <Layout stage="awake">
      <div className="px-4 py-6 max-w-2xl mx-auto space-y-6">
        {/* ── HERO ─────────────────────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative rounded-2xl overflow-hidden text-center py-10 px-6"
          style={{
            background: "oklch(0.14 0.08 265 / 0.55)",
            border: "1px solid oklch(0.35 0.12 265 / 0.25)",
            backdropFilter: "blur(20px)",
          }}
          data-ocid="about.hero"
        >
          <WaveCanvas />
          <div className="relative z-10">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary/70 mb-3">
              neuro-acoustic platform
            </p>
            <h1 className="font-display text-4xl font-bold gradient-text leading-tight mb-3">
              About KAIROS
            </h1>
            <p className="text-muted-foreground text-base leading-relaxed max-w-sm mx-auto">
              A neuro-acoustic sleep sanctuary powered by edge AI.
            </p>
          </div>
        </motion.div>

        {/* ── SECTION 1 — Product Overview ─────────────────────────────────── */}
        <Section delay={0.05} data-ocid="about.overview-section">
          <GlassCard>
            <SectionHeading
              icon={Zap}
              label="Core Pillars"
              sub="Three interlocking systems that make KAIROS unique"
            />
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                {
                  icon: Waves,
                  title: "Frequency Engine",
                  desc: "Delta (1.5 Hz) & Theta (6 Hz) binaural beats over a 110 Hz carrier wave.",
                  color: "oklch(0.45 0.12 260)",
                },
                {
                  icon: Brain,
                  title: "Sleep Inference",
                  desc: "Real-time mic analysis using FFT & heuristic classifiers to detect sleep stages.",
                  color: "oklch(0.45 0.18 280)",
                },
                {
                  icon: Sunrise,
                  title: "Smart Wake",
                  desc: "Automatic wake trigger fires when light-sleep is detected in your target window.",
                  color: "oklch(0.72 0.18 70)",
                },
              ].map(({ icon: Icon, title, desc, color }, i) => (
                <motion.div
                  key={title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 + 0.1, duration: 0.5 }}
                  data-ocid={`about.pillar.item.${i + 1}`}
                  className="rounded-xl p-4 flex flex-col gap-2"
                  style={{
                    background: "oklch(0.12 0.04 260 / 0.5)",
                    border: `1px solid ${color}30`,
                  }}
                >
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center"
                    style={{ background: `${color}20` }}
                  >
                    <Icon size={17} style={{ color }} strokeWidth={1.8} />
                  </div>
                  <p className="font-display font-semibold text-foreground text-sm">
                    {title}
                  </p>
                  <p className="text-muted-foreground text-xs leading-relaxed">
                    {desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </GlassCard>
        </Section>

        {/* ── SECTION 2 — PRD Summary ───────────────────────────────────────── */}
        <Section delay={0.08} data-ocid="about.prd-section">
          <GlassCard>
            <SectionHeading
              icon={Activity}
              label="Product Roadmap"
              sub="Feature hierarchy and release status"
            />
            <Accordion type="multiple" defaultValue={["prd"]}>
              <AccordionItem value="prd" className="border-border/30">
                <AccordionTrigger
                  data-ocid="about.prd.accordion-trigger"
                  className="text-sm font-display font-medium text-foreground/80 hover:text-foreground hover:no-underline py-3"
                >
                  View Feature Hierarchy Table
                </AccordionTrigger>
                <AccordionContent>
                  <div className="overflow-x-auto mt-1">
                    <table className="w-full text-xs">
                      <thead>
                        <tr
                          className="border-b"
                          style={{ borderColor: "oklch(0.30 0.06 260 / 0.3)" }}
                        >
                          <th className="text-left pb-2 pr-4 text-muted-foreground font-mono font-medium uppercase tracking-wider">
                            Feature
                          </th>
                          <th className="text-left pb-2 pr-4 text-muted-foreground font-mono font-medium uppercase tracking-wider">
                            Status
                          </th>
                          <th className="text-left pb-2 text-muted-foreground font-mono font-medium uppercase tracking-wider">
                            Description
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {PRD_FEATURES.map(({ name, status, desc }, i) => (
                          <tr
                            key={name}
                            data-ocid={`about.prd.item.${i + 1}`}
                            className="border-b last:border-0"
                            style={{
                              borderColor: "oklch(0.20 0.04 260 / 0.2)",
                            }}
                          >
                            <td className="py-2.5 pr-4 font-display font-medium text-foreground/90 whitespace-nowrap">
                              {name}
                            </td>
                            <td className="py-2.5 pr-4">
                              <span
                                className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold uppercase tracking-wider"
                                style={
                                  status === "Live"
                                    ? {
                                        background:
                                          "oklch(0.50 0.15 170 / 0.2)",
                                        color: "oklch(0.75 0.15 170)",
                                        border:
                                          "1px solid oklch(0.50 0.15 170 / 0.3)",
                                      }
                                    : {
                                        background:
                                          "oklch(0.50 0.10 70 / 0.15)",
                                        color: "oklch(0.72 0.18 70)",
                                        border:
                                          "1px solid oklch(0.72 0.18 70 / 0.25)",
                                      }
                                }
                              >
                                {status}
                              </span>
                            </td>
                            <td className="py-2.5 text-muted-foreground leading-relaxed">
                              {desc}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </GlassCard>
        </Section>

        {/* ── SECTION 3 — Data Architecture ────────────────────────────────── */}
        <Section delay={0.1} data-ocid="about.schema-section">
          <GlassCard>
            <SectionHeading
              icon={Database}
              label="Data Architecture"
              sub="Key data types powering the KAIROS backend"
            />
            <CodeBlock>
              <K>type</K> <T>SleepSession</T> = {"{"}
              {"\n"}
              {"  "}
              <P>id</P>: <T>string</T>;{"\n"}
              {"  "}
              <P>userId</P>: <T>string</T>;{"\n"}
              {"  "}
              <P>startedAt</P>: <T>bigint</T>;{" "}
              <C>{"// nanoseconds (ICP time)"}</C>
              {"\n"}
              {"  "}
              <P>endedAt</P>: <T>bigint</T> | <K>null</K>;{"\n"}
              {"  "}
              <P>stages</P>: <T>StageEvent</T>[];{"\n"}
              {"  "}
              <P>soundscapeId</P>: <T>string</T>;{"\n"}
              {"  "}
              <P>wakeConfig</P>: <T>WakeConfig</T>;{"\n"}
              {"};"}
              {"\n\n"}
              <K>type</K> <T>Soundscape</T> = {"{"}
              {"\n"}
              {"  "}
              <P>id</P>: <T>string</T>;{"\n"}
              {"  "}
              <P>name</P>: <T>string</T>;{"\n"}
              {"  "}
              <P>tag</P>: <S>"Healing"</S> | <S>"Focus"</S> | <S>"Deep"</S>
              {";\n"}
              {"  "}
              <P>binauralTarget</P>: <S>"delta"</S> | <S>"theta"</S>;{"\n"}
              {"  "}
              <P>audioUrl</P>: <T>string</T>;{"\n"}
              {"  "}
              <P>durationMs</P>: <T>number</T>;{"\n"}
              {"};"}
              {"\n\n"}
              <K>type</K> <T>WakeConfig</T> = {"{"}
              {"\n"}
              {"  "}
              <P>targetWakeAt</P>: <T>bigint</T>; <C>{"// epoch ns"}</C>
              {"\n"}
              {"  "}
              <P>windowMinutes</P>: <T>number</T>; <C>{"// e.g. 30"}</C>
              {"\n"}
              {"  "}
              <P>autoTrigger</P>: <T>boolean</T>;{" "}
              <C>{"// always true in v1"}</C>
              {"\n"}
              {"};"}
              {"\n\n"}
              <K>type</K> <T>UserPreferences</T> = {"{"}
              {"\n"}
              {"  "}
              <P>defaultSoundscapeId</P>: <T>string</T>;{"\n"}
              {"  "}
              <P>binauralVolume</P>: <T>number</T>; <C>{"// 0–1"}</C>
              {"\n"}
              {"  "}
              <P>soundscapeVolume</P>: <T>number</T>; <C>{"// 0–1"}</C>
              {"\n"}
              {"  "}
              <P>reducedMotion</P>: <T>boolean</T>;{"\n"}
              {"};"}
              {"\n\n"}
              <K>type</K> <T>StageEvent</T> = {"{"}
              {"\n"}
              {"  "}
              <P>stage</P>: <S>"light"</S> | <S>"deep"</S> | <S>"rem"</S> |{" "}
              <S>"awake"</S>;{"\n"}
              {"  "}
              <P>detectedAt</P>: <T>bigint</T>;{"\n"}
              {"  "}
              <P>confidence</P>: <T>number</T>; <C>{"// 0–1"}</C>
              {"\n"}
              {"};"}
              {"\n"}
            </CodeBlock>
          </GlassCard>
        </Section>

        {/* ── SECTION 4 — Signal Processing ────────────────────────────────── */}
        <Section delay={0.12} data-ocid="about.signal-section">
          <GlassCard>
            <SectionHeading
              icon={Brain}
              label="The Robotic Ear"
              sub="How sleep stages are detected from acoustic signals"
            />

            {/* Pipeline steps */}
            <div className="mb-6">
              <PipelineStep
                num={1}
                title="Mic Capture — getUserMedia"
                detail="Browser requests microphone access. Audio stream piped into AudioContext with zero cloud transmission."
              />
              <PipelineStep
                num={2}
                title="FFT Analysis — AnalyserNode (2048 bins)"
                detail="getByteFrequencyData() called every 200 ms. 2048-point FFT resolves sub-Hz resolution at 44.1 kHz sample rate."
              />
              <PipelineStep
                num={3}
                title="Feature Extraction — RMS · ZCR · Dominant Band"
                detail="Three scalar features per frame: Root Mean Square amplitude, Zero-Crossing Rate, and the dominant frequency bin index."
              />
              <PipelineStep
                num={4}
                title="Heuristic Classifier"
                detail="Threshold logic maps (rms, zcr, dominantBin) triplet to Light / Deep / REM with configurable hysteresis."
              />
              <PipelineStep
                num={5}
                title="Stage Output → UI + Audio Engine"
                detail="Classified stage propagates to Zustand store, triggering binaural frequency swap and circadian UI shift."
                last
              />
            </div>

            {/* Code snippet */}
            <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-3">
              useSleepInference.ts — heuristic classifier
            </p>
            <CodeBlock>
              <K>function</K> <P>classifyStage</P>(<N>rms</N>: <T>number</T>,{" "}
              <N>zcr</N>: <T>number</T>, <N>dominantBin</N>: <T>number</T>):{" "}
              <T>SleepStage</T> {"{"}
              {"\n"}
              {"  "}
              <C>{"// Low amplitude + low ZCR → deep, slow oscillations"}</C>
              {"\n"}
              {"  "}
              <K>if</K> (<N>rms</N> {"<"} <S>0.015</S> && <N>zcr</N> {"<"}{" "}
              <S>0.08</S>) {"{"}
              {"\n"}
              {"    "}
              <K>return</K> <S>"deep"</S>;{"\n"}
              {"  "}
              {"}"}
              {"\n\n"}
              {"  "}
              <C>{"// High ZCR + mid frequency → REM eye-movement noise"}</C>
              {"\n"}
              {"  "}
              <K>if</K> (<N>zcr</N> {">"} <S>0.25</S> && <N>dominantBin</N>{" "}
              {">"} <S>30</S> && <N>dominantBin</N> {"<"} <S>80</S>) {"{"}
              {"\n"}
              {"    "}
              <K>return</K> <S>"rem"</S>;{"\n"}
              {"  "}
              {"}"}
              {"\n\n"}
              {"  "}
              <C>{"// Moderate amplitude, low ZCR → light sleep"}</C>
              {"\n"}
              {"  "}
              <K>if</K> (<N>rms</N> {"<"} <S>0.035</S> && <N>zcr</N> {"<"}{" "}
              <S>0.18</S>) {"{"}
              {"\n"}
              {"    "}
              <K>return</K> <S>"light"</S>;{"\n"}
              {"  "}
              {"}"}
              {"\n\n"}
              {"  "}
              <C>{"// Fallback: ambient noise or movement → awake"}</C>
              {"\n"}
              {"  "}
              <K>return</K> <S>"awake"</S>;{"\n"}
              {"}"}
            </CodeBlock>
          </GlassCard>
        </Section>

        {/* ── SECTION 5 — Tech Stack ────────────────────────────────────────── */}
        <Section delay={0.14} data-ocid="about.stack-section">
          <GlassCard>
            <SectionHeading
              icon={Zap}
              label="Technology Stack"
              sub="Every layer powering the KAIROS platform"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {TECH_STACK.map(({ name, badge, note }, i) => (
                <motion.div
                  key={name}
                  initial={{ opacity: 0, x: -8 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06, duration: 0.4 }}
                  data-ocid={`about.stack.item.${i + 1}`}
                  className="flex items-start gap-3 rounded-xl p-3"
                  style={{
                    background: "oklch(0.12 0.04 260 / 0.4)",
                    border: "1px solid oklch(0.25 0.06 260 / 0.2)",
                  }}
                >
                  <span
                    className="inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-mono font-semibold whitespace-nowrap mt-0.5"
                    style={BADGE_COLORS[badge]}
                  >
                    {name}
                  </span>
                  <p className="text-muted-foreground text-xs leading-relaxed">
                    {note}
                  </p>
                </motion.div>
              ))}
            </div>
          </GlassCard>
        </Section>

        {/* ── SECTION 6 — Privacy Commitment ───────────────────────────────── */}
        <Section delay={0.16} data-ocid="about.privacy-section">
          <GlassCard amber>
            <div className="flex items-start gap-4">
              <motion.div
                animate={{ scale: [1, 1.05, 1] }}
                transition={{
                  duration: 3,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                }}
                className="flex-shrink-0 w-12 h-12 rounded-2xl flex items-center justify-center"
                style={{
                  background: "oklch(0.72 0.18 70 / 0.15)",
                  border: "1px solid oklch(0.72 0.18 70 / 0.35)",
                  boxShadow: "0 0 24px oklch(0.72 0.18 70 / 0.25)",
                }}
              >
                <Shield
                  size={22}
                  style={{ color: "oklch(0.85 0.14 70)" }}
                  strokeWidth={1.8}
                />
              </motion.div>
              <div>
                <h2
                  className="font-display font-semibold text-lg mb-2"
                  style={{ color: "oklch(0.90 0.12 70)" }}
                >
                  Privacy Commitment
                </h2>
                <p
                  className="text-base leading-relaxed"
                  style={{ color: "oklch(0.80 0.08 70)" }}
                >
                  Zero audio leaves your device.{" "}
                  <span
                    className="font-medium"
                    style={{ color: "oklch(0.88 0.14 70)" }}
                  >
                    All analysis runs in-memory in your browser.
                  </span>{" "}
                  No recordings, no cloud transmission, no profiling — ever.
                </p>
                <div className="flex flex-wrap gap-2 mt-4">
                  {[
                    "On-device FFT",
                    "No server upload",
                    "In-memory only",
                    "GDPR compliant",
                  ].map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider"
                      style={{
                        background: "oklch(0.72 0.18 70 / 0.12)",
                        color: "oklch(0.82 0.14 70)",
                        border: "1px solid oklch(0.72 0.18 70 / 0.25)",
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </GlassCard>
        </Section>

        {/* bottom spacer for nav */}
        <div className="h-4" />
      </div>
    </Layout>
  );
}
