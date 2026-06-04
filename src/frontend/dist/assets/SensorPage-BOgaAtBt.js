var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
import { r as reactExports, j as jsxRuntimeExports, S as Skeleton } from "./index-Der4EY3x.js";
import { e as create, L as Layout, m as motion, A as AnimatePresence } from "./Layout-DXzySzPE.js";
import { B as Button } from "./button-CrZGuOTK.js";
import "./index-DJEqjuX9.js";
function parseSensorPayload(payload) {
  return {
    heartRate: payload.heart_rate,
    respiration: payload.respiration,
    movementIndex: payload.movement_index,
    timestamp: Date.now()
  };
}
class SensorService {
  constructor() {
    __publicField(this, "pollingInterval", 2e3);
    __publicField(this, "intervalId", null);
    __publicField(this, "subscribers", /* @__PURE__ */ new Set());
    __publicField(this, "_isConnected", false);
    __publicField(this, "_connectionMode", "mock");
    // Stateful drift variables for realistic physiological simulation
    __publicField(this, "_hr", 65);
    __publicField(this, "_resp", 15);
    __publicField(this, "_mov", 0.05);
  }
  get isConnected() {
    return this._isConnected;
  }
  get connectionMode() {
    return this._connectionMode;
  }
  generateMockReading() {
    this._hr = Math.min(85, Math.max(55, this._hr + (Math.random() - 0.5) * 2));
    this._resp = Math.min(
      20,
      Math.max(12, this._resp + (Math.random() - 0.5) * 0.5)
    );
    const spike = Math.random() < 0.05 ? Math.random() * 0.6 : 0;
    this._mov = Math.min(
      1,
      Math.max(0, this._mov + (Math.random() - 0.52) * 0.04 + spike)
    );
    return {
      heartRate: Math.round(this._hr),
      respiration: Math.round(this._resp * 10) / 10,
      movementIndex: Math.round(this._mov * 1e3) / 1e3,
      timestamp: Date.now()
    };
  }
  startPolling(onReading) {
    if (onReading) this.subscribers.add(onReading);
    if (this._isConnected) return;
    this._isConnected = true;
    this._connectionMode = "mock";
    this.intervalId = setInterval(() => {
      const reading = this.generateMockReading();
      for (const sub of this.subscribers) sub(reading);
    }, this.pollingInterval);
  }
  stopPolling() {
    if (this.intervalId !== null) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
    this._isConnected = false;
    this.subscribers.clear();
  }
  /** STUB: Replace with real fetch/WebSocket for mmWave radar endpoint.
   *  Expects endpoint to return JSON matching SensorPayload schema. */
  async connectRealHardware(endpoint) {
    this.stopPolling();
    this._connectionMode = "hardware";
    this._isConnected = true;
    this.intervalId = setInterval(async () => {
      try {
        const res = await fetch(endpoint);
        const payload = await res.json();
        const reading = parseSensorPayload(payload);
        for (const sub of this.subscribers) sub(reading);
      } catch {
      }
    }, this.pollingInterval);
  }
}
const sensorService = new SensorService();
const useSensorStore = create((set) => ({
  currentReading: null,
  readingHistory: [],
  isPolling: false,
  connectionMode: "mock",
  lastUpdated: null,
  setReading: (r) => set((state) => ({
    currentReading: r,
    lastUpdated: r.timestamp,
    readingHistory: [...state.readingHistory.slice(-29), r]
  })),
  startPolling: () => {
    set({ isPolling: true, connectionMode: "mock" });
    sensorService.startPolling((r) => {
      useSensorStore.getState().setReading(r);
    });
  },
  stopPolling: () => {
    sensorService.stopPolling();
    set({ isPolling: false });
  },
  setConnectionMode: (mode) => set({ connectionMode: mode })
}));
const CYAN = "oklch(0.75 0.22 200)";
const CYAN_DIM = "oklch(0.55 0.18 200)";
const ORANGE = "oklch(0.72 0.18 50)";
const GREEN = "oklch(0.70 0.18 150)";
function Sparkline({
  values,
  color,
  min,
  max,
  width = 280,
  height = 52
}) {
  if (values.length < 2) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "w-full rounded",
        style: { height, background: "oklch(0.12 0.04 260 / 0.4)" }
      }
    );
  }
  const range = max - min || 1;
  const PAD = 3;
  const pts = values.map((v, i) => ({
    x: PAD + i / (values.length - 1) * (width - PAD * 2),
    y: PAD + (1 - (v - min) / range) * (height - PAD * 2)
  }));
  const polyline = pts.map((p) => `${p.x},${p.y}`).join(" ");
  const areaPath = `M ${pts[0].x},${height} ${pts.map((p) => `L ${p.x},${p.y}`).join(" ")} L ${pts[pts.length - 1].x},${height} Z`;
  const gradId = `sg-${color.replace(/[^a-z0-9]/gi, "").slice(0, 8)}`;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "svg",
    {
      viewBox: `0 0 ${width} ${height}`,
      className: "w-full",
      style: { height },
      "aria-hidden": "true",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("defs", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("linearGradient", { id: gradId, x1: "0", y1: "0", x2: "0", y2: "1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "0%", stopColor: color, stopOpacity: 0.35 }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "100%", stopColor: color, stopOpacity: 0 })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: areaPath, fill: `url(#${gradId})` }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "polyline",
          {
            points: polyline,
            fill: "none",
            stroke: color,
            strokeWidth: 2,
            strokeLinejoin: "round",
            strokeLinecap: "round"
          }
        ),
        pts.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "circle",
          {
            cx: pts[pts.length - 1].x,
            cy: pts[pts.length - 1].y,
            r: 3.5,
            fill: color,
            opacity: 0.9
          }
        )
      ]
    }
  );
}
function MovementHistogram({
  values,
  height = 52
}) {
  const MAX_BARS = 30;
  const bars = values.slice(-MAX_BARS);
  const THRESHOLD = 0.5;
  if (bars.length === 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "w-full rounded",
        style: { height, background: "oklch(0.12 0.04 260 / 0.4)" }
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "w-full flex items-end gap-px",
      style: { height },
      "aria-hidden": true,
      children: Array.from({ length: MAX_BARS }, (_, i) => {
        const val = bars[i] ?? 0;
        const pct = Math.max(4, val * 100);
        const isHigh = val > THRESHOLD;
        return /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "flex-1 rounded-t-sm",
            style: {
              height: `${pct}%`,
              background: isHigh ? `oklch(0.72 0.18 50 / ${0.6 + val * 0.4})` : `oklch(0.75 0.22 200 / ${0.25 + val * 0.55})`,
              transition: "height 0.15s ease-out"
            }
          },
          `bar-pos-${MAX_BARS - i}`
        );
      })
    }
  );
}
function ActiveDot() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "relative flex h-2 w-2", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.span,
      {
        animate: { scale: [1, 2.2, 1], opacity: [0.7, 0, 0.7] },
        transition: {
          duration: 1.6,
          repeat: Number.POSITIVE_INFINITY,
          type: "tween",
          ease: "easeOut"
        },
        className: "absolute inline-flex h-full w-full rounded-full",
        style: { background: CYAN }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "span",
      {
        className: "relative inline-flex rounded-full h-2 w-2",
        style: { background: CYAN }
      }
    )
  ] });
}
function HeartbeatValue({
  value,
  unit,
  color
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "wait", children: value !== null ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0.5, scale: 0.97, y: 3 },
      animate: { opacity: 1, scale: 1, y: 0 },
      transition: { type: "spring", stiffness: 450, damping: 28 },
      className: "flex items-baseline gap-1.5",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: "font-mono text-4xl font-bold leading-none",
            style: { color },
            children: typeof value === "number" ? value % 1 !== 0 ? value.toFixed(2) : String(value) : "—"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-mono", style: { color: `${color}99` }, children: unit })
      ]
    },
    value
  ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
    Skeleton,
    {
      className: "h-10 w-28 rounded-lg",
      style: { background: "oklch(0.14 0.04 260 / 0.5)" }
    }
  ) });
}
function useDataFlash(value) {
  const [flash, setFlash] = reactExports.useState(false);
  const prev = reactExports.useRef(null);
  reactExports.useEffect(() => {
    if (value !== null && value !== prev.current) {
      prev.current = value;
      setFlash(true);
      const t = setTimeout(() => setFlash(false), 600);
      return () => clearTimeout(t);
    }
  }, [value]);
  return flash;
}
function HeartRateCard({
  reading,
  history
}) {
  const flash = useDataFlash((reading == null ? void 0 : reading.heartRate) ?? null);
  const hrValues = history.map((r) => r.heartRate);
  const visibleMin = hrValues.length ? Math.min(...hrValues) : 55;
  const visibleMax = hrValues.length ? Math.max(...hrValues) : 85;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 20 },
      animate: { opacity: 1, y: 0 },
      transition: { type: "spring", stiffness: 300, damping: 26, delay: 0.1 },
      "data-ocid": "sensor.heart_rate.card",
      className: "rounded-2xl p-5 flex flex-col gap-4 relative overflow-hidden",
      style: {
        background: "oklch(0.10 0.06 260 / 0.60)",
        border: flash ? "1px solid oklch(0.75 0.22 200 / 0.55)" : "1px solid oklch(0.25 0.08 260 / 0.35)",
        backdropFilter: "blur(16px)",
        boxShadow: flash ? "0 0 28px oklch(0.75 0.22 200 / 0.20), inset 0 0 20px oklch(0.75 0.22 200 / 0.04)" : void 0
      },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            reading && /* @__PURE__ */ jsxRuntimeExports.jsx(ActiveDot, {}),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: "font-mono text-[10px] uppercase tracking-[0.22em]",
                style: { color: CYAN_DIM },
                children: "Cardiac Rhythm"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: "font-mono text-[9px] px-2 py-0.5 rounded-full",
              style: {
                background: "oklch(0.75 0.22 200 / 0.10)",
                color: CYAN_DIM,
                border: "1px solid oklch(0.75 0.22 200 / 0.25)"
              },
              children: "55–85 BPM"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          HeartbeatValue,
          {
            value: (reading == null ? void 0 : reading.heartRate) ?? null,
            unit: "BPM",
            color: CYAN
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Sparkline,
          {
            values: hrValues,
            color: "oklch(0.75 0.22 200)",
            min: 50,
            max: 90
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "span",
            {
              className: "font-mono text-[9px]",
              style: { color: "oklch(0.45 0.06 260)" },
              children: [
                "MIN: ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: CYAN_DIM }, children: visibleMin })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "span",
            {
              className: "font-mono text-[9px]",
              style: { color: "oklch(0.45 0.06 260)" },
              children: [
                "MAX: ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: CYAN_DIM }, children: visibleMax })
              ]
            }
          )
        ] })
      ]
    }
  );
}
function RespirationCard({
  reading,
  history
}) {
  const flash = useDataFlash(reading ? Math.round(reading.respiration) : null);
  const respValues = history.map((r) => r.respiration);
  const inNormal = reading !== null ? reading.respiration >= 12 && reading.respiration <= 20 : true;
  const statusColor = inNormal ? GREEN : ORANGE;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 20 },
      animate: { opacity: 1, y: 0 },
      transition: { type: "spring", stiffness: 300, damping: 26, delay: 0.18 },
      "data-ocid": "sensor.respiration.card",
      className: "rounded-2xl p-5 flex flex-col gap-4 relative overflow-hidden",
      style: {
        background: "oklch(0.10 0.06 260 / 0.60)",
        border: flash ? "1px solid oklch(0.75 0.22 200 / 0.55)" : "1px solid oklch(0.25 0.08 260 / 0.35)",
        backdropFilter: "blur(16px)",
        boxShadow: flash ? "0 0 28px oklch(0.75 0.22 200 / 0.18), inset 0 0 18px oklch(0.75 0.22 200 / 0.03)" : void 0
      },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            reading && /* @__PURE__ */ jsxRuntimeExports.jsx(ActiveDot, {}),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: "font-mono text-[10px] uppercase tracking-[0.22em]",
                style: { color: CYAN_DIM },
                children: "Respiratory Rate"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.span,
            {
              animate: {
                color: statusColor,
                borderColor: `${statusColor}40`,
                backgroundColor: `${statusColor}12`
              },
              transition: { duration: 0.4 },
              className: "font-mono text-[9px] px-2 py-0.5 rounded-full border",
              style: { color: statusColor, border: `1px solid ${statusColor}40` },
              children: inNormal ? "NORMAL" : "⚠ OUTSIDE RANGE"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          HeartbeatValue,
          {
            value: reading ? reading.respiration : null,
            unit: "/min",
            color: CYAN
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Sparkline,
          {
            values: respValues,
            color: "oklch(0.75 0.22 200)",
            min: 10,
            max: 22
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "span",
          {
            className: "font-mono text-[9px]",
            style: { color: "oklch(0.45 0.06 260)" },
            children: [
              "NORMAL: ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: statusColor }, children: "12–20 /min" })
            ]
          }
        ) })
      ]
    }
  );
}
function MovementCard({
  reading,
  history
}) {
  const flash = useDataFlash(
    reading ? Math.round(reading.movementIndex * 1e3) : null
  );
  const movValues = history.map((r) => r.movementIndex);
  const isHigh = reading !== null && reading.movementIndex > 0.5;
  const valueColor = isHigh ? ORANGE : CYAN;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 20 },
      animate: { opacity: 1, y: 0 },
      transition: { type: "spring", stiffness: 300, damping: 26, delay: 0.26 },
      "data-ocid": "sensor.movement.card",
      className: "rounded-2xl p-5 flex flex-col gap-4 relative overflow-hidden",
      style: {
        background: "oklch(0.10 0.06 260 / 0.60)",
        border: flash ? `1px solid ${isHigh ? "oklch(0.72 0.18 50 / 0.55)" : "oklch(0.75 0.22 200 / 0.55)"}` : "1px solid oklch(0.25 0.08 260 / 0.35)",
        backdropFilter: "blur(16px)",
        boxShadow: isHigh && flash ? "0 0 28px oklch(0.72 0.18 50 / 0.22), inset 0 0 18px oklch(0.72 0.18 50 / 0.04)" : flash ? "0 0 28px oklch(0.75 0.22 200 / 0.18)" : void 0
      },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            reading && /* @__PURE__ */ jsxRuntimeExports.jsx(ActiveDot, {}),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: "font-mono text-[10px] uppercase tracking-[0.22em]",
                style: { color: CYAN_DIM },
                children: "Somatic Activity"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.span,
            {
              animate: { color: isHigh ? ORANGE : CYAN_DIM },
              transition: { duration: 0.3 },
              className: "font-mono text-[9px] px-2 py-0.5 rounded-full",
              style: {
                background: isHigh ? "oklch(0.72 0.18 50 / 0.12)" : "oklch(0.75 0.22 200 / 0.10)",
                border: isHigh ? "1px solid oklch(0.72 0.18 50 / 0.30)" : "1px solid oklch(0.75 0.22 200 / 0.25)"
              },
              children: isHigh ? "⚡ HIGH ACTIVITY" : "THRESHOLD 0.50"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          HeartbeatValue,
          {
            value: reading ? reading.movementIndex : null,
            unit: "idx",
            color: valueColor
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(MovementHistogram, { values: movValues }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute w-full",
              style: {
                bottom: "50%",
                height: "1px",
                background: `${ORANGE}55`,
                borderTop: `1px dashed ${ORANGE}55`,
                pointerEvents: "none"
              }
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "span",
          {
            className: "font-mono text-[9px]",
            style: { color: "oklch(0.45 0.06 260)" },
            children: [
              "THRESHOLD: ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: ORANGE }, children: "0.50" })
            ]
          }
        ) })
      ]
    }
  );
}
function JsonToken({ label, value }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-1", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { color: CYAN }, children: [
      ' "',
      label,
      '"'
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "oklch(0.55 0.06 260)" }, children: ":" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: ORANGE }, children: value }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "oklch(0.35 0.04 260)" }, children: "," })
  ] });
}
function LiveJsonPanel({ reading }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 22 },
      animate: { opacity: 1, y: 0 },
      transition: { type: "spring", stiffness: 260, damping: 26, delay: 0.32 },
      "data-ocid": "sensor.json-panel",
      className: "rounded-2xl overflow-hidden",
      style: {
        background: "oklch(0.08 0.05 260 / 0.75)",
        border: "1px solid oklch(0.22 0.06 260 / 0.4)",
        backdropFilter: "blur(16px)"
      },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex items-center justify-between px-5 py-3",
            style: {
              borderBottom: "1px solid oklch(0.20 0.06 260 / 0.4)",
              background: "oklch(0.11 0.07 260 / 0.5)"
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "w-2.5 h-2.5 rounded-full",
                      style: { background: "oklch(0.60 0.18 22 / 0.7)" }
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "w-2.5 h-2.5 rounded-full",
                      style: { background: "oklch(0.65 0.18 70 / 0.7)" }
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "w-2.5 h-2.5 rounded-full",
                      style: { background: "oklch(0.60 0.18 150 / 0.7)" }
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: "font-mono text-[10px] uppercase tracking-[0.22em] ml-2",
                    style: { color: CYAN_DIM },
                    children: "Live Payload — mmWave Schema"
                  }
                )
              ] }),
              reading && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "span",
                {
                  className: "font-mono text-[9px]",
                  style: { color: "oklch(0.40 0.06 260)" },
                  children: [
                    "ts:",
                    reading.timestamp
                  ]
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-5 py-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "wait", children: reading ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0.4, y: 4 },
            animate: { opacity: 1, y: 0 },
            transition: { type: "spring", stiffness: 500, damping: 35 },
            className: "font-mono text-[13px] leading-7",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { color: "oklch(0.55 0.06 260)" }, children: "{" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(JsonToken, { label: "heart_rate", value: String(reading.heartRate) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                JsonToken,
                {
                  label: "respiration",
                  value: String(reading.respiration)
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                JsonToken,
                {
                  label: "movement_index",
                  value: String(reading.movementIndex)
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { color: "oklch(0.55 0.06 260)" }, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: CYAN }, children: ' "timestamp"' }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "oklch(0.55 0.06 260)" }, children: ": " }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: ORANGE }, children: reading.timestamp })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { color: "oklch(0.55 0.06 260)" }, children: "}" })
            ]
          },
          reading.timestamp
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            className: "font-mono text-sm",
            style: { color: "oklch(0.35 0.04 260)" }
          }
        ) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "px-5 py-3",
            style: {
              borderTop: "1px solid oklch(0.18 0.05 260 / 0.3)",
              background: "oklch(0.09 0.05 260 / 0.3)"
            },
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "p",
              {
                className: "font-mono text-[10px]",
                style: { color: "oklch(0.38 0.06 260)" },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: CYAN_DIM }, children: "connectRealHardware(endpoint)" }),
                  " ",
                  "to go live"
                ]
              }
            )
          }
        )
      ]
    }
  );
}
function ConnectionBanner({
  isPolling,
  lastUpdated,
  onStart,
  onStop
}) {
  const timeSince = lastUpdated ? `${((Date.now() - lastUpdated) / 1e3).toFixed(1)}s ago` : null;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      initial: { opacity: 0, y: -16 },
      animate: { opacity: 1, y: 0 },
      transition: { type: "spring", stiffness: 320, damping: 28 },
      "data-ocid": "sensor.connection-banner",
      className: "rounded-2xl px-5 py-4",
      style: {
        background: isPolling ? "oklch(0.10 0.08 200 / 0.45)" : "oklch(0.10 0.04 260 / 0.55)",
        border: isPolling ? "1px solid oklch(0.75 0.22 200 / 0.25)" : "1px solid oklch(0.22 0.06 260 / 0.35)",
        backdropFilter: "blur(16px)",
        boxShadow: isPolling ? "0 0 40px oklch(0.75 0.22 200 / 0.08)" : void 0,
        transition: "background 0.5s ease, border 0.5s ease, box-shadow 0.5s ease"
      },
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-2", children: isPolling ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ActiveDot, {}),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: "font-mono text-xs uppercase tracking-[0.18em] font-semibold",
                style: { color: CYAN },
                children: "● Mock Sensors Active"
              }
            )
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: "font-mono text-xs uppercase tracking-[0.18em]",
              style: { color: "oklch(0.42 0.06 260)" },
              children: "○ Sensor Idle"
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-x-3 gap-y-0.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "span",
              {
                className: "font-mono text-[10px]",
                style: { color: "oklch(0.40 0.06 260)" },
                children: [
                  "Polling interval: ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: CYAN_DIM }, children: "2000ms" })
                ]
              }
            ),
            timeSince && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "span",
              {
                className: "font-mono text-[10px]",
                style: { color: "oklch(0.38 0.05 260)" },
                children: [
                  "Last update:",
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: CYAN_DIM }, children: timeSince })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "p",
            {
              className: "font-mono text-[10px]",
              style: { color: "oklch(0.32 0.06 260)" },
              children: [
                "Hardware endpoint:",
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "oklch(0.50 0.08 260)" }, children: "PENDING" }),
                " — ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "oklch(0.45 0.07 260)" }, children: "connectRealHardware()" }),
                " ready for mmWave integration"
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "button",
            "data-ocid": "sensor.toggle_button",
            onClick: isPolling ? onStop : onStart,
            className: "font-mono text-sm px-5 py-2 rounded-xl tracking-wider",
            style: {
              background: isPolling ? "oklch(0.35 0.05 260 / 0.35)" : "oklch(0.55 0.15 50 / 0.85)",
              border: isPolling ? "1px solid oklch(0.40 0.07 260 / 0.5)" : "1px solid oklch(0.65 0.18 50 / 0.6)",
              color: isPolling ? "oklch(0.55 0.08 260)" : "oklch(0.10 0.03 260)",
              boxShadow: isPolling ? void 0 : "0 0 20px oklch(0.65 0.18 50 / 0.25)"
            },
            variant: "outline",
            children: isPolling ? "STOP TELEMETRY" : "START TELEMETRY"
          }
        )
      ] })
    }
  );
}
function SensorPage() {
  const {
    currentReading,
    readingHistory,
    isPolling,
    lastUpdated,
    startPolling,
    stopPolling
  } = useSensorStore();
  reactExports.useEffect(() => {
    startPolling();
    return () => stopPolling();
  }, [startPolling, stopPolling]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { stage: "awake", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 pt-7 pb-10 max-w-2xl mx-auto space-y-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: -18 },
        animate: { opacity: 1, y: 0 },
        transition: { type: "spring", stiffness: 340, damping: 30 },
        "data-ocid": "sensor.header",
        className: "text-center space-y-1 pb-1",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "h1",
            {
              className: "font-mono text-2xl font-bold uppercase tracking-[0.18em]",
              style: { color: "oklch(0.90 0.04 260)" },
              children: "Hardware Telemetry"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "font-mono text-[10px] uppercase tracking-[0.28em]",
              style: { color: CYAN, fontVariant: "small-caps" },
              children: "Mock Sensors Active — mmWave Radar Ready"
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      ConnectionBanner,
      {
        isPolling,
        lastUpdated,
        onStart: startPolling,
        onStop: stopPolling
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "grid grid-cols-1 gap-4",
        "data-ocid": "sensor.readings-grid",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(HeartRateCard, { reading: currentReading, history: readingHistory }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(RespirationCard, { reading: currentReading, history: readingHistory }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(MovementCard, { reading: currentReading, history: readingHistory })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(LiveJsonPanel, { reading: currentReading }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-4" })
  ] }) });
}
export {
  SensorPage as default
};
