import { j as jsxRuntimeExports, c as cn, S as Skeleton, r as reactExports } from "./index-Der4EY3x.js";
import { u as useCognitiveReadiness, c as createLucideIcon, a as useStartSleepSession, b as useEndSleepSession, L as Layout, A as AnimatePresence, m as motion, S as SleepStage, d as useListMySessions } from "./Layout-DXzySzPE.js";
import { u as useSleepStore } from "./sleepStore-CWhlb8u-.js";
import { R as Radio } from "./radio-CzdwYVdO.js";
import { C as ChevronDown } from "./chevron-down-CISpfct4.js";
function readinessLabel(score) {
  if (score >= 85) return "Optimal";
  if (score >= 70) return "High";
  if (score >= 55) return "Moderate";
  return "Low";
}
function readinessLabelColor(score) {
  if (score >= 85) return "oklch(0.72 0.18 142)";
  if (score >= 70) return "oklch(0.72 0.18 70)";
  if (score >= 55) return "oklch(0.58 0.15 250)";
  return "oklch(0.65 0.19 22)";
}
function ReadinessRing({
  score,
  ghostBreath
}) {
  const color = readinessLabelColor(score);
  const glowOpacity = ghostBreath ? 0.08 : 0.22;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "readiness-ring shrink-0",
      style: {
        "--score": score,
        background: `conic-gradient(
            ${color} 0deg,
            ${color} calc(${score} * 3.6deg),
            oklch(var(--glass-border) / 0.2) calc(${score} * 3.6deg),
            oklch(var(--glass-border) / 0.2) 360deg
          )`,
        boxShadow: `0 0 28px ${color.replace(")", ` / ${glowOpacity})`).replace("oklch(", "oklch(")}`,
        transition: "box-shadow 1.5s ease-in-out"
      },
      "aria-label": `Cognitive readiness: ${score} out of 100`,
      "data-ocid": "readiness.ring",
      children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "readiness-ring-inner", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "span",
        {
          className: "readiness-score",
          style: {
            fontSize: "2rem",
            color,
            opacity: ghostBreath ? 0.6 : 1,
            transition: "opacity 1s ease-in-out, color 1.5s ease-in-out"
          },
          "data-ocid": "readiness.score_display",
          children: score
        }
      ) })
    }
  );
}
function ReadinessSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex items-center gap-4",
      "data-ocid": "readiness.loading_state",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "w-[120px] h-[120px] rounded-full shrink-0" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2 min-w-0 flex-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-20 rounded" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-32 rounded" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-28 rounded" })
        ] })
      ]
    }
  );
}
function ReadinessEmpty() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex flex-col items-center justify-center py-6 gap-2 text-center",
      "data-ocid": "readiness.empty_state",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-full glass-surface flex items-center justify-center opacity-40", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "svg",
          {
            width: "22",
            height: "22",
            viewBox: "0 0 22 22",
            fill: "none",
            role: "img",
            "aria-label": "Brain readiness icon",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "circle",
                {
                  cx: "11",
                  cy: "11",
                  r: "8",
                  stroke: "oklch(0.72 0.18 70)",
                  strokeWidth: "1.5"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "path",
                {
                  d: "M8 11h6M11 8v6",
                  stroke: "oklch(0.72 0.18 70)",
                  strokeWidth: "1.5",
                  strokeLinecap: "round"
                }
              )
            ]
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-body text-muted-foreground leading-relaxed max-w-[180px]", children: "Complete a sleep session for your Readiness Score" })
      ]
    }
  );
}
function CognitiveReadinessCard({
  sessionId: _sessionId,
  ghostBreath
}) {
  const { readiness, isLoading } = useCognitiveReadiness();
  const hasSession = readiness.score > 0 || readiness.peakFocusStart !== "";
  const label = readinessLabel(readiness.score);
  const labelColor = readinessLabelColor(readiness.score);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: cn(
        "glass-card p-5 flex flex-col gap-3",
        ghostBreath && "ghost-breath"
      ),
      "data-ocid": "readiness.card",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-display font-semibold text-foreground/80 tracking-wide", children: "Cognitive Readiness Score" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[9px] font-mono text-muted-foreground tracking-widest uppercase mt-0.5", children: "Executive briefing" })
        ] }),
        isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(ReadinessSkeleton, {}) : !hasSession ? /* @__PURE__ */ jsxRuntimeExports.jsx(ReadinessEmpty, {}) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ReadinessRing, { score: readiness.score, ghostBreath }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: "text-sm font-display font-semibold tracking-wide",
                style: {
                  color: labelColor,
                  opacity: ghostBreath ? 0.6 : 1,
                  transition: "opacity 1s ease-in-out"
                },
                "data-ocid": "readiness.label",
                children: label
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "p",
              {
                className: "text-[10px] font-mono tracking-wider",
                style: {
                  color: "oklch(0.72 0.18 70)",
                  opacity: ghostBreath ? 0.5 : 1
                },
                "data-ocid": "readiness.peak_focus",
                children: [
                  "Peak Focus: ",
                  readiness.peakFocusStart,
                  "–",
                  readiness.peakFocusEnd
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: "readiness-narrative text-[11px] leading-relaxed line-clamp-3",
                style: { opacity: ghostBreath ? 0.4 : 0.8 },
                children: readiness.narrative
              }
            )
          ] })
        ] })
      ]
    }
  );
}
const STAGE_Y_PCT = {
  awake: 20,
  waking: 20,
  light: 45,
  rem: 60,
  deep: 75
};
const STAGE_COLOR = {
  awake: "oklch(0.72 0.18 70)",
  waking: "oklch(0.72 0.18 70)",
  light: "oklch(0.55 0.2 280)",
  rem: "oklch(0.62 0.22 295)",
  deep: "oklch(0.42 0.16 248)"
};
const SVG_W = 480;
const SVG_H = 120;
function buildPoints(history, sessionStart, sessionEnd) {
  if (history.length === 0) return [];
  const duration = Number(sessionEnd - sessionStart) || 1;
  return history.map((h) => ({
    x: Math.min(1, Math.max(0, Number(h.timestamp - sessionStart) / duration)),
    y: STAGE_Y_PCT[h.stage] / 100,
    stage: h.stage
  }));
}
function buildSplinePath(pts) {
  if (pts.length < 2) return "";
  const toSvg = (p) => ({
    sx: p.x * SVG_W,
    sy: p.y * SVG_H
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
function buildAreaPath(pts) {
  if (pts.length < 2) return "";
  const spline = buildSplinePath(pts);
  const lastX = (pts[pts.length - 1].x * SVG_W).toFixed(2);
  const firstX = (pts[0].x * SVG_W).toFixed(2);
  return `${spline} L ${lastX} ${SVG_H} L ${firstX} ${SVG_H} Z`;
}
function buildSegments(pts) {
  if (pts.length === 0) return [];
  const segments = [];
  let current = { stage: pts[0].stage, pts: [pts[0]] };
  for (let i = 1; i < pts.length; i++) {
    if (pts[i].stage === current.stage) {
      current.pts.push(pts[i]);
    } else {
      current.pts.push(pts[i]);
      segments.push(current);
      current = { stage: pts[i].stage, pts: [pts[i - 1], pts[i]] };
    }
  }
  segments.push(current);
  return segments;
}
const LEGEND_STAGES = ["awake", "light", "deep", "rem"];
const LEGEND_LABELS = {
  awake: "Awake",
  light: "Light Sleep",
  deep: "Deep Sleep",
  rem: "REM"
};
function HypnogramCard({
  stageHistory,
  sessionStart,
  sessionEnd,
  ghostBreath
}) {
  const hasData = stageHistory.length >= 2;
  const points = reactExports.useMemo(
    () => buildPoints(stageHistory, sessionStart, sessionEnd),
    [stageHistory, sessionStart, sessionEnd]
  );
  const segments = reactExports.useMemo(() => buildSegments(points), [points]);
  const splinePath = reactExports.useMemo(() => buildSplinePath(points), [points]);
  if (!hasData) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: cn(
          "glass-card p-5 hypnogram-card col-span-full",
          ghostBreath && "ghost-breath"
        ),
        "data-ocid": "hypnogram.card",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Header, {}),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex flex-col items-center justify-center py-10 gap-2",
              "data-ocid": "hypnogram.empty_state",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-full glass-surface flex items-center justify-center opacity-40", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "svg",
                  {
                    width: "20",
                    height: "20",
                    viewBox: "0 0 20 20",
                    fill: "none",
                    role: "img",
                    "aria-label": "Sleep wave icon",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "path",
                      {
                        d: "M2 10 Q5 4 8 10 Q11 16 14 10 Q17 4 20 10",
                        stroke: "oklch(0.55 0.15 260)",
                        strokeWidth: "1.5",
                        fill: "none",
                        strokeLinecap: "round"
                      }
                    )
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-body text-muted-foreground text-center leading-relaxed max-w-xs", children: "Complete a sleep session to see your Hypnogram" })
              ]
            }
          )
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: cn(
        "glass-card p-5 hypnogram-card col-span-full",
        ghostBreath && "ghost-breath"
      ),
      "data-ocid": "hypnogram.card",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Header, {}),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "svg",
          {
            viewBox: `0 0 ${SVG_W} ${SVG_H}`,
            className: "w-full",
            style: { height: "clamp(80px, 15vw, 140px)" },
            role: "img",
            "aria-label": "Animated sleep hypnogram showing stage transitions",
            preserveAspectRatio: "none",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("defs", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("filter", { id: "hyp-glow", x: "-10%", y: "-40%", width: "120%", height: "180%", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("feGaussianBlur", { stdDeviation: "3", result: "blur" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("feComposite", { in: "SourceGraphic", in2: "blur", operator: "over" })
                ] }),
                LEGEND_STAGES.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "linearGradient",
                  {
                    id: `fill-grad-${s}`,
                    x1: "0",
                    y1: "0",
                    x2: "0",
                    y2: "1",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "stop",
                        {
                          offset: "0%",
                          stopColor: STAGE_COLOR[s],
                          stopOpacity: s === "deep" ? 0.35 : 0.22
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "100%", stopColor: STAGE_COLOR[s], stopOpacity: 0 })
                    ]
                  },
                  `grad-${s}`
                ))
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "rect",
                {
                  x: "0",
                  y: "0",
                  width: SVG_W,
                  height: SVG_H * 0.32,
                  fill: "oklch(0.72 0.18 70 / 0.04)"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "rect",
                {
                  x: "0",
                  y: SVG_H * 0.32,
                  width: SVG_W,
                  height: SVG_H * 0.22,
                  fill: "oklch(0.55 0.2 280 / 0.04)"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "rect",
                {
                  x: "0",
                  y: SVG_H * 0.54,
                  width: SVG_W,
                  height: SVG_H * 0.22,
                  fill: "oklch(0.62 0.22 295 / 0.04)"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "rect",
                {
                  x: "0",
                  y: SVG_H * 0.62,
                  width: SVG_W,
                  height: SVG_H * 0.38,
                  fill: "oklch(0.42 0.16 248 / 0.06)"
                }
              ),
              ["awake", "light", "rem", "deep"].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                "text",
                {
                  x: "4",
                  y: STAGE_Y_PCT[s] / 100 * SVG_H + 3,
                  fontSize: "7",
                  fill: STAGE_COLOR[s],
                  opacity: "0.5",
                  fontFamily: "monospace",
                  children: s.slice(0, 3).toUpperCase()
                },
                `label-${s}`
              )),
              segments.map((seg, i) => {
                var _a;
                const areaD = buildAreaPath(seg.pts);
                const isDeep = seg.stage === "deep";
                const segKey = `area-${seg.stage}-${i}-${(_a = seg.pts[0]) == null ? void 0 : _a.x.toFixed(3)}`;
                return /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "path",
                  {
                    d: areaD,
                    fill: `url(#fill-grad-${seg.stage})`,
                    className: cn(
                      isDeep && !ghostBreath && "animate-hypnogram-throb"
                    ),
                    style: ghostBreath ? { opacity: 0.3 } : isDeep ? { filter: `drop-shadow(0 0 8px ${STAGE_COLOR.deep})` } : void 0
                  },
                  segKey
                );
              }),
              splinePath && /* @__PURE__ */ jsxRuntimeExports.jsx(
                "path",
                {
                  d: splinePath,
                  stroke: "oklch(0.55 0.15 260 / 0.25)",
                  strokeWidth: "6",
                  fill: "none",
                  filter: "url(#hyp-glow)",
                  strokeLinecap: "round",
                  strokeLinejoin: "round"
                }
              ),
              segments.map((seg, i) => {
                var _a;
                const segPath = buildSplinePath(seg.pts);
                if (!segPath) return null;
                const segKey = `spline-${seg.stage}-${i}-${(_a = seg.pts[0]) == null ? void 0 : _a.x.toFixed(3)}`;
                return /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "path",
                  {
                    d: segPath,
                    stroke: STAGE_COLOR[seg.stage],
                    strokeWidth: "2.5",
                    fill: "none",
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                    style: {
                      filter: `drop-shadow(0 0 5px ${STAGE_COLOR[seg.stage]})`,
                      transition: "stroke 1s ease-in-out",
                      opacity: ghostBreath ? 0.5 : 1
                    }
                  },
                  segKey
                );
              }),
              points.length > 0 && (() => {
                const last = points[points.length - 1];
                return /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "circle",
                  {
                    cx: (last.x * SVG_W).toFixed(2),
                    cy: (last.y * SVG_H).toFixed(2),
                    r: "4",
                    fill: STAGE_COLOR[last.stage],
                    style: {
                      filter: `drop-shadow(0 0 6px ${STAGE_COLOR[last.stage]})`,
                      opacity: ghostBreath ? 0.4 : 1
                    }
                  }
                );
              })()
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-4 mt-3 flex-wrap", children: LEGEND_STAGES.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: "inline-block w-2 h-2 rounded-full shrink-0",
              style: {
                background: STAGE_COLOR[s],
                boxShadow: `0 0 4px ${STAGE_COLOR[s]}`
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[9px] font-mono text-muted-foreground", children: LEGEND_LABELS[s] })
        ] }, `leg-${s}`)) })
      ]
    }
  );
}
function Header() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-display font-semibold text-foreground/80 tracking-wide", children: "Animated Hypnogram" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[9px] font-mono text-muted-foreground tracking-widest uppercase mt-0.5", children: "Glowing SVG spline curve" })
  ] });
}
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [["path", { d: "m18 15-6-6-6 6", key: "153udz" }]];
const ChevronUp = createLucideIcon("chevron-up", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
  ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
];
const CircleAlert = createLucideIcon("circle-alert", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["line", { x1: "2", x2: "22", y1: "2", y2: "22", key: "a6p6uj" }],
  ["path", { d: "M18.89 13.23A7.12 7.12 0 0 0 19 12v-2", key: "80xlxr" }],
  ["path", { d: "M5 10v2a7 7 0 0 0 12 5", key: "p2k8kg" }],
  ["path", { d: "M15 9.34V5a3 3 0 0 0-5.68-1.33", key: "1gzdoj" }],
  ["path", { d: "M9 9v3a3 3 0 0 0 5.12 2.12", key: "r2i35w" }],
  ["line", { x1: "12", x2: "12", y1: "19", y2: "22", key: "x3vr5v" }]
];
const MicOff = createLucideIcon("mic-off", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z", key: "131961" }],
  ["path", { d: "M19 10v2a7 7 0 0 1-14 0v-2", key: "1vc78b" }],
  ["line", { x1: "12", x2: "12", y1: "19", y2: "22", key: "x3vr5v" }]
];
const Mic = createLucideIcon("mic", __iconNode);
const STAGE_CONFIGS = {
  awake: {
    pulseHz: 0,
    // no binaural
    layers: [
      {
        amplitude: 0.25,
        frequency: 2.2,
        phase: 0,
        speed: 0.032,
        color: "oklch(0.55 0.18 260)",
        alpha: 0.9
      },
      {
        amplitude: 0.18,
        frequency: 3.1,
        phase: 1.2,
        speed: 0.045,
        color: "oklch(0.48 0.14 265)",
        alpha: 0.6
      },
      {
        amplitude: 0.12,
        frequency: 4.5,
        phase: 2.4,
        speed: 0.06,
        color: "oklch(0.65 0.1 250)",
        alpha: 0.35
      }
    ]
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
        alpha: 0.85
      },
      {
        amplitude: 0.22,
        frequency: 2.4,
        phase: 0.8,
        speed: 0.03,
        color: "oklch(0.45 0.18 275)",
        alpha: 0.6
      },
      {
        amplitude: 0.15,
        frequency: 3.2,
        phase: 1.6,
        speed: 0.04,
        color: "oklch(0.7 0.12 280)",
        alpha: 0.3
      }
    ]
  },
  deep: {
    pulseHz: 1.5,
    layers: [
      {
        amplitude: 0.42,
        frequency: 0.9,
        phase: 0,
        speed: 8e-3,
        color: "oklch(0.28 0.14 245)",
        alpha: 0.95
      },
      {
        amplitude: 0.32,
        frequency: 1.4,
        phase: 1,
        speed: 0.012,
        color: "oklch(0.22 0.1 250)",
        alpha: 0.7
      },
      {
        amplitude: 0.2,
        frequency: 2,
        phase: 2,
        speed: 0.016,
        color: "oklch(0.38 0.08 255)",
        alpha: 0.4
      }
    ]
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
        alpha: 0.9
      },
      {
        amplitude: 0.28,
        frequency: 2.6,
        phase: 0.9,
        speed: 0.025,
        color: "oklch(0.38 0.2 285)",
        alpha: 0.65
      },
      {
        amplitude: 0.2,
        frequency: 3.8,
        phase: 1.8,
        speed: 0.034,
        color: "oklch(0.62 0.18 300)",
        alpha: 0.38
      }
    ]
  },
  waking: {
    pulseHz: 0,
    layers: [
      {
        amplitude: 0.28,
        frequency: 2,
        phase: 0,
        speed: 0.028,
        color: "oklch(0.72 0.18 70)",
        alpha: 0.85
      },
      {
        amplitude: 0.2,
        frequency: 2.8,
        phase: 1.1,
        speed: 0.038,
        color: "oklch(0.65 0.15 55)",
        alpha: 0.55
      },
      {
        amplitude: 0.14,
        frequency: 3.6,
        phase: 2.2,
        speed: 0.05,
        color: "oklch(0.8 0.1 65)",
        alpha: 0.3
      }
    ]
  }
};
function WaveVisualizer({
  stage,
  isActive,
  binauralFreq,
  className = ""
}) {
  const canvasRef = reactExports.useRef(null);
  const animFrameRef = reactExports.useRef(0);
  const timeRef = reactExports.useRef(0);
  const stageRef = reactExports.useRef(stage);
  const activeRef = reactExports.useRef(isActive);
  const freqRef = reactExports.useRef(binauralFreq);
  reactExports.useEffect(() => {
    stageRef.current = stage;
  }, [stage]);
  reactExports.useEffect(() => {
    activeRef.current = isActive;
  }, [isActive]);
  reactExports.useEffect(() => {
    freqRef.current = binauralFreq;
  }, [binauralFreq]);
  reactExports.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let lastTs = 0;
    function resize() {
      if (!canvas) return;
      canvas.width = canvas.offsetWidth * window.devicePixelRatio;
      canvas.height = canvas.offsetHeight * window.devicePixelRatio;
      ctx == null ? void 0 : ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    }
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    function drawWave(layer, t, w, h, pulseMod) {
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
        const x = i / steps * w;
        const nx = x / w;
        const y = midY + Math.sin(
          nx * Math.PI * 2 * layer.frequency + layer.phase + t * layer.speed * 60
        ) * ampPx * Math.sin(nx * Math.PI);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.lineTo(w, midY);
      ctx.closePath();
      const fillGrad = ctx.createLinearGradient(0, 0, 0, h);
      fillGrad.addColorStop(
        0,
        layer.color.replace(")", ` / ${layer.alpha * 0.4})`)
      );
      fillGrad.addColorStop(
        0.5,
        layer.color.replace(")", ` / ${layer.alpha * 0.15})`)
      );
      fillGrad.addColorStop(1, layer.color.replace(")", " / 0)"));
      ctx.fillStyle = fillGrad;
      ctx.fill();
      ctx.beginPath();
      for (let i = 0; i <= steps; i++) {
        const x = i / steps * w;
        const nx = x / w;
        const y = midY + Math.sin(
          nx * Math.PI * 2 * layer.frequency + layer.phase + t * layer.speed * 60
        ) * ampPx * Math.sin(nx * Math.PI);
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
    function render(ts) {
      animFrameRef.current = requestAnimationFrame(render);
      const dt = (ts - lastTs) / 1e3;
      lastTs = ts;
      if (!ctx || !canvas) return;
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;
      ctx.clearRect(0, 0, w, h);
      const config = STAGE_CONFIGS[stageRef.current];
      const speed = activeRef.current ? 1 : 0.15;
      timeRef.current += dt * speed;
      const freq = freqRef.current;
      const pulseMod = freq > 0 ? Math.sin(timeRef.current * Math.PI * 2 * freq) * 0.5 + 0.5 : 0;
      for (const layer of config.layers) {
        drawWave(layer, timeRef.current, w, h, pulseMod);
      }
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
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "canvas",
    {
      ref: canvasRef,
      className: `w-full h-full ${className}`,
      "aria-label": `Wave visualizer — current stage: ${stage}`,
      role: "img"
    }
  );
}
const CARRIER_HZ = 110;
const OFFSETS = {
  delta: 1.5,
  theta: 6,
  idle: 0
};
function useBinauralAudio() {
  const [isActive, setIsActive] = reactExports.useState(false);
  const [isDisconnected, setIsDisconnected] = reactExports.useState(false);
  const userStoppedRef = reactExports.useRef(false);
  const contextRef = reactExports.useRef(null);
  const leftOscRef = reactExports.useRef(null);
  const rightOscRef = reactExports.useRef(null);
  const masterGainRef = reactExports.useRef(null);
  const leftGainRef = reactExports.useRef(null);
  const rightGainRef = reactExports.useRef(null);
  const filterRef = reactExports.useRef(null);
  const handleContextStateChange = reactExports.useCallback(() => {
    const ctx = contextRef.current;
    if (!ctx) return;
    if ((ctx.state === "suspended" || ctx.state === "interrupted") && !userStoppedRef.current) {
      setIsActive(false);
      setIsDisconnected(true);
    }
  }, []);
  const handleDeviceChange = reactExports.useCallback(async () => {
    var _a;
    if (!isActive) return;
    try {
      const devices = await navigator.mediaDevices.enumerateDevices();
      const audioOutputs = devices.filter((d) => d.kind === "audiooutput");
      if (audioOutputs.length <= 1 && !userStoppedRef.current) {
        setIsActive(false);
        setIsDisconnected(true);
        (_a = contextRef.current) == null ? void 0 : _a.suspend();
      }
    } catch {
    }
  }, [isActive]);
  reactExports.useEffect(() => {
    if (!navigator.mediaDevices) return;
    navigator.mediaDevices.addEventListener("devicechange", handleDeviceChange);
    return () => {
      navigator.mediaDevices.removeEventListener(
        "devicechange",
        handleDeviceChange
      );
    };
  }, [handleDeviceChange]);
  const start = reactExports.useCallback(() => {
    if (contextRef.current) return;
    userStoppedRef.current = false;
    setIsDisconnected(false);
    const ctx = new AudioContext();
    ctx.addEventListener("statechange", handleContextStateChange);
    const merger = ctx.createChannelMerger(2);
    const masterGain = ctx.createGain();
    masterGain.gain.value = 0.3;
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 800;
    const leftGain = ctx.createGain();
    const rightGain = ctx.createGain();
    leftGain.gain.value = 0.6;
    rightGain.gain.value = 0.6;
    const leftOsc = ctx.createOscillator();
    const rightOsc = ctx.createOscillator();
    leftOsc.type = "sine";
    rightOsc.type = "sine";
    leftOsc.frequency.value = CARRIER_HZ;
    rightOsc.frequency.value = CARRIER_HZ + OFFSETS.delta;
    leftOsc.connect(leftGain);
    rightOsc.connect(rightGain);
    leftGain.connect(merger, 0, 0);
    rightGain.connect(merger, 0, 1);
    merger.connect(filter);
    filter.connect(masterGain);
    masterGain.connect(ctx.destination);
    leftOsc.start();
    rightOsc.start();
    contextRef.current = ctx;
    leftOscRef.current = leftOsc;
    rightOscRef.current = rightOsc;
    masterGainRef.current = masterGain;
    leftGainRef.current = leftGain;
    rightGainRef.current = rightGain;
    filterRef.current = filter;
    setIsActive(true);
  }, [handleContextStateChange]);
  const stop = reactExports.useCallback(() => {
    var _a, _b, _c, _d;
    userStoppedRef.current = true;
    (_a = contextRef.current) == null ? void 0 : _a.removeEventListener(
      "statechange",
      handleContextStateChange
    );
    (_b = leftOscRef.current) == null ? void 0 : _b.stop();
    (_c = rightOscRef.current) == null ? void 0 : _c.stop();
    (_d = contextRef.current) == null ? void 0 : _d.close();
    contextRef.current = null;
    leftOscRef.current = null;
    rightOscRef.current = null;
    masterGainRef.current = null;
    leftGainRef.current = null;
    rightGainRef.current = null;
    filterRef.current = null;
    setIsActive(false);
    setIsDisconnected(false);
  }, [handleContextStateChange]);
  const setFrequency = reactExports.useCallback((mode) => {
    if (!rightOscRef.current || !contextRef.current) return;
    const offset = OFFSETS[mode];
    rightOscRef.current.frequency.setTargetAtTime(
      CARRIER_HZ + offset,
      contextRef.current.currentTime,
      2
    );
  }, []);
  const setVolume = reactExports.useCallback((volume) => {
    if (!masterGainRef.current) return;
    masterGainRef.current.gain.value = volume / 100 * 0.5;
  }, []);
  const setBinauralIntensity = reactExports.useCallback((intensity) => {
    if (!leftGainRef.current || !rightGainRef.current) return;
    const gain = intensity / 100 * 0.8;
    leftGainRef.current.gain.value = gain;
    rightGainRef.current.gain.value = gain;
  }, []);
  return {
    start,
    stop,
    setFrequency,
    setVolume,
    setBinauralIntensity,
    isActive,
    isDisconnected
  };
}
const INACTIVITY_THRESHOLD_MS = 6e4;
function useGhostBreath() {
  const [ghostBreath, setGhostBreath] = reactExports.useState(false);
  const timerRef = reactExports.useRef(null);
  const ghostBreathRef = reactExports.useRef(false);
  reactExports.useEffect(() => {
    function resetTimer() {
      if (ghostBreathRef.current) {
        ghostBreathRef.current = false;
        setGhostBreath(false);
      }
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        ghostBreathRef.current = true;
        setGhostBreath(true);
      }, INACTIVITY_THRESHOLD_MS);
    }
    const events = ["pointermove", "pointerdown", "keydown", "scroll"];
    for (const ev of events) {
      document.addEventListener(ev, resetTimer, { passive: true });
    }
    resetTimer();
    return () => {
      for (const ev of events) {
        document.removeEventListener(ev, resetTimer);
      }
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);
  return { ghostBreath };
}
function classifyStage(rms, zcr, dominantBand) {
  if (rms > 0.05 && zcr > 0.15) return "awake";
  if (rms > 0.02 && zcr > 0.08) return "light";
  if (rms <= 0.01 && zcr <= 0.04) return "deep";
  if (rms > 0.015 && zcr <= 0.07 && dominantBand === "mid") return "rem";
  if (rms <= 0.025 && zcr <= 0.08) return "light";
  return "awake";
}
function computeRMS(data) {
  let sumSquares = 0;
  for (let i = 0; i < data.length; i++) {
    sumSquares += data[i] * data[i];
  }
  return Math.sqrt(sumSquares / data.length);
}
function computeZCR(data) {
  let crossings = 0;
  for (let i = 1; i < data.length; i++) {
    if (data[i] >= 0 !== data[i - 1] >= 0) crossings++;
  }
  return crossings / data.length;
}
function getDominantBand(freqData, sampleRate) {
  const binSize = sampleRate / (freqData.length * 2);
  let lowSum = 0;
  let midSum = 0;
  let highSum = 0;
  for (let i = 0; i < freqData.length; i++) {
    const freq = i * binSize;
    if (freq < 300) lowSum += freqData[i];
    else if (freq < 2e3) midSum += freqData[i];
    else highSum += freqData[i];
  }
  if (lowSum >= midSum && lowSum >= highSum) return "low";
  if (midSum >= highSum) return "mid";
  return "high";
}
function useSleepInference() {
  const [stage, setStage] = reactExports.useState("awake");
  const [isAnalyzing, setIsAnalyzing] = reactExports.useState(false);
  const [permissionStatus, setPermissionStatus] = reactExports.useState("pending");
  const streamRef = reactExports.useRef(null);
  const contextRef = reactExports.useRef(null);
  const analyserRef = reactExports.useRef(null);
  const intervalRef = reactExports.useRef(null);
  const startAnalysis = reactExports.useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: true,
        video: false
      });
      setPermissionStatus("granted");
      const context = new AudioContext();
      const source = context.createMediaStreamSource(stream);
      const analyser = context.createAnalyser();
      analyser.fftSize = 2048;
      source.connect(analyser);
      streamRef.current = stream;
      contextRef.current = context;
      analyserRef.current = analyser;
      setIsAnalyzing(true);
      intervalRef.current = setInterval(() => {
        if (!analyserRef.current || !contextRef.current) return;
        const bufferLength = analyserRef.current.frequencyBinCount;
        const freqData = new Uint8Array(bufferLength);
        const timeData = new Float32Array(analyserRef.current.fftSize);
        analyserRef.current.getByteFrequencyData(freqData);
        analyserRef.current.getFloatTimeDomainData(timeData);
        const rms = computeRMS(timeData);
        const zcr = computeZCR(timeData);
        const dominantBand = getDominantBand(
          freqData,
          contextRef.current.sampleRate
        );
        const inferred = classifyStage(rms, zcr, dominantBand);
        setStage(inferred);
      }, 12e3);
    } catch {
      setPermissionStatus("denied");
    }
  }, []);
  const stopAnalysis = reactExports.useCallback(() => {
    var _a;
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    if (streamRef.current) {
      for (const track of streamRef.current.getTracks()) {
        track.stop();
      }
    }
    (_a = contextRef.current) == null ? void 0 : _a.close();
    streamRef.current = null;
    contextRef.current = null;
    analyserRef.current = null;
    setIsAnalyzing(false);
  }, []);
  return { stage, isAnalyzing, permissionStatus, startAnalysis, stopAnalysis };
}
const STAGE_LABELS = {
  awake: "AWAKE",
  light: "LIGHT SLEEP",
  deep: "DEEP SLEEP",
  rem: "REM",
  waking: "WAKING"
};
const STAGE_GLOW = {
  awake: "oklch(0.55 0.15 260)",
  light: "oklch(0.55 0.2 280)",
  deep: "oklch(0.3 0.14 248)",
  rem: "oklch(0.48 0.22 295)",
  waking: "oklch(0.72 0.18 70)"
};
const STAGE_BADGE_BG = {
  awake: "bg-primary/20 border-primary/40 text-primary",
  light: "bg-violet-light/20 border-violet-light/40 text-foreground",
  deep: "bg-midnight-deep/30 border-midnight-deep/50 text-foreground/80",
  rem: "bg-purple-rem/20 border-purple-rem/40 text-foreground",
  waking: "bg-accent/20 border-accent/40 text-accent"
};
const FREQ_LABELS = {
  delta: "Delta 1.5 Hz",
  theta: "Theta 6 Hz",
  idle: "Idle"
};
function formatTime(secs) {
  const m = Math.floor(secs / 60).toString().padStart(2, "0");
  const s = (secs % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}
function toBackendStage(stage) {
  switch (stage) {
    case "deep":
      return SleepStage.deep;
    case "light":
      return SleepStage.light;
    case "rem":
      return SleepStage.rem;
    default:
      return SleepStage.awake;
  }
}
function computeFinalDistribution(stageHistory) {
  if (stageHistory.length === 0)
    return { lightPct: 0n, deepPct: 0n, remPct: 0n, awakePct: 100n };
  const counts = {
    light: 0,
    deep: 0,
    rem: 0,
    awake: 0
  };
  for (const h of stageHistory) {
    const key = h.stage === "waking" ? "awake" : h.stage;
    counts[key] = (counts[key] ?? 0) + 1;
  }
  const total = stageHistory.length;
  return {
    lightPct: BigInt(Math.round((counts.light ?? 0) / total * 100)),
    deepPct: BigInt(Math.round((counts.deep ?? 0) / total * 100)),
    remPct: BigInt(Math.round((counts.rem ?? 0) / total * 100)),
    awakePct: BigInt(Math.round((counts.awake ?? 0) / total * 100))
  };
}
function SanctuaryOrb({
  stage,
  sessionActive,
  rmsScale,
  ghostBreath,
  onClick
}) {
  const orbGlow = STAGE_GLOW[stage];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.button,
    {
      type: "button",
      "aria-label": sessionActive ? "Stop sleep session" : "Initiate rest",
      "data-ocid": sessionActive ? "sleep.stop.button" : "sleep.start.button",
      onClick,
      whileTap: { scale: 0.9 },
      className: cn(
        "fluid-orb relative flex items-center justify-center cursor-pointer select-none",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        ghostBreath ? "ghost-breath" : "animate-orb-fluid"
      ),
      style: {
        transform: `scale(${rmsScale})`,
        boxShadow: sessionActive ? `0 0 48px ${orbGlow}66, 0 0 100px ${orbGlow}22, inset 0 0 40px ${orbGlow}1A` : "0 0 32px oklch(0.45 0.12 260 / 0.4), inset 0 0 24px oklch(0.45 0.12 260 / 0.15)",
        transition: "transform 0.12s ease-out, box-shadow 2s ease-in-out",
        borderColor: sessionActive ? `${orbGlow}60` : void 0
      },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute inset-0 rounded-full",
            style: {
              background: "radial-gradient(ellipse 60% 45% at 35% 30%, oklch(0.95 0 0 / 0.12) 0%, transparent 70%)"
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative z-10", children: sessionActive ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: "block w-5 h-5 rounded-sm",
            style: { background: "oklch(0.9 0 0 / 0.7)" }
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
          Mic,
          {
            size: 30,
            style: { color: "oklch(0.85 0 0 / 0.7)" },
            strokeWidth: 1.5
          }
        ) }),
        sessionActive && /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            className: "absolute rounded-full pointer-events-none",
            style: { inset: -16, border: `1px solid ${orbGlow}` },
            animate: { scale: [1, 1.4], opacity: [0.5, 0] },
            transition: {
              repeat: Number.POSITIVE_INFINITY,
              duration: 2,
              ease: "easeOut"
            }
          }
        )
      ]
    }
  );
}
const SOUNDSCAPE_OPTIONS = [
  { id: "ambient", label: "Ambient", sub: "Deep space tones" },
  { id: "modded-head", label: "Modded Head", sub: "Binaural 110 Hz" },
  { id: "branking", label: "Branking", sub: "Rain + brown noise" },
  { id: "mornings", label: "Mornings", sub: "Soft dawn textures" },
  { id: "other", label: "Other", sub: "Custom source" }
];
function SoundscapeSelector({ ghostBreath }) {
  const [selected, setSelected] = reactExports.useState("ambient");
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: cn(
        "glass-card p-5 flex flex-col gap-3",
        ghostBreath && "ghost-breath"
      ),
      "data-ocid": "soundscape.card",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-display font-semibold text-foreground/80 tracking-wide", children: "Soundscape" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[9px] font-mono text-muted-foreground tracking-widest uppercase mt-0.5", children: "Ambient audio selection" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-1.5", children: SOUNDSCAPE_OPTIONS.map((opt) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            "data-ocid": `soundscape.option.${opt.id}`,
            onClick: () => setSelected(opt.id),
            className: cn(
              "flex items-center gap-3 px-3 py-2 rounded-lg text-left transition-smooth",
              selected === opt.id ? "glass-surface border border-primary/30" : "hover:bg-card/40"
            ),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: cn(
                    "w-2.5 h-2.5 rounded-full shrink-0 border transition-colors duration-300",
                    selected === opt.id ? "border-accent bg-accent/80" : "border-muted-foreground/40 bg-transparent"
                  ),
                  style: selected === opt.id ? { boxShadow: "0 0 8px oklch(0.72 0.18 70 / 0.6)" } : void 0
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: cn(
                      "text-xs font-display font-medium truncate",
                      selected === opt.id ? "text-foreground/90" : "text-muted-foreground"
                    ),
                    children: opt.label
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[9px] font-mono text-muted-foreground/60 truncate", children: opt.sub })
              ] })
            ]
          },
          opt.id
        )) })
      ]
    }
  );
}
function StageStatsCard({
  stage,
  stageHistory,
  elapsedSeconds,
  activeFrequency,
  micPermission,
  sessionActive,
  binauralHz,
  ghostBreath
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: cn(
        "glass-card p-4 flex flex-col gap-3 col-span-full",
        ghostBreath && "ghost-breath"
      ),
      "data-ocid": "sleep.stats.card",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-3 gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-surface flex flex-col items-center py-2.5 px-2 gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[8px] font-mono text-muted-foreground tracking-widest uppercase", children: "Duration" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: "font-mono text-sm font-semibold text-foreground/90 tabular-nums",
                "data-ocid": "sleep.timer.display",
                children: formatTime(elapsedSeconds)
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-surface flex flex-col items-center py-2.5 px-2 gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[8px] font-mono text-muted-foreground tracking-widest uppercase", children: "Hz" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Radio,
                {
                  size: 10,
                  className: activeFrequency !== "idle" ? "text-accent" : "text-muted-foreground"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: "font-mono text-xs font-semibold text-foreground/80",
                  "data-ocid": "sleep.frequency.badge",
                  children: binauralHz > 0 ? `${binauralHz}` : "--"
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-surface flex flex-col items-center py-2.5 px-2 gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[8px] font-mono text-muted-foreground tracking-widest uppercase", children: "Mic" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", "data-ocid": "sleep.mic_status", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: "w-1.5 h-1.5 rounded-full",
                  style: {
                    background: micPermission === "granted" && sessionActive ? "oklch(0.72 0.18 142)" : "oklch(0.4 0 0)",
                    boxShadow: micPermission === "granted" && sessionActive ? "0 0 8px oklch(0.72 0.18 142 / 0.7)" : "none"
                  }
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] text-foreground/60", children: micPermission === "granted" && sessionActive ? "Live" : "Off" })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: "w-2 h-2 rounded-full shrink-0",
              style: {
                background: STAGE_GLOW[stage],
                boxShadow: `0 0 8px ${STAGE_GLOW[stage]}`
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-mono text-foreground/60 tracking-wider uppercase", children: STAGE_LABELS[stage] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground/20 mx-1", children: "·" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-mono text-primary", children: FREQ_LABELS[activeFrequency] ?? "Idle" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[9px] font-mono text-muted-foreground ml-auto", children: "110 Hz carrier" })
        ] }),
        stageHistory.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "flex gap-1 overflow-x-auto pb-1",
            "data-ocid": "sleep.stage_history.list",
            children: stageHistory.slice(-8).map((h, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                "data-ocid": `sleep.stage_history.item.${i + 1}`,
                className: "glass-surface shrink-0 px-2 py-1 flex flex-col items-center gap-0.5",
                style: { borderColor: `${STAGE_GLOW[h.stage]}60` },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "text-[8px] font-mono font-semibold tracking-wide uppercase",
                      style: { color: STAGE_GLOW[h.stage] },
                      children: h.stage.slice(0, 3).toUpperCase()
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[7px] font-mono text-muted-foreground", children: new Date(h.timestamp).toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit"
                  }) })
                ]
              },
              `${h.timestamp}-${h.stage}`
            ))
          }
        )
      ]
    }
  );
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
  onSwipeDown
}) {
  const { data: sessions } = useListMySessions();
  const lastSession = reactExports.useMemo(() => {
    if (!sessions || sessions.length === 0) return null;
    return sessions[sessions.length - 1];
  }, [sessions]);
  const hypnogramHistory = reactExports.useMemo(() => {
    if ((lastSession == null ? void 0 : lastSession.stageChanges) && lastSession.stageChanges.length > 0) {
      return lastSession.stageChanges.map((sc) => ({
        stage: String(sc.stage),
        timestamp: sc.timestamp
      }));
    }
    return stageHistory.map((h) => ({
      stage: h.stage,
      timestamp: BigInt(h.timestamp)
    }));
  }, [lastSession, stageHistory]);
  const sessionStart = (lastSession == null ? void 0 : lastSession.startTime) ?? BigInt(Date.now() - 1e3 * 60 * 30);
  const sessionEnd = (lastSession == null ? void 0 : lastSession.endTime) ?? BigInt(Date.now());
  const latestSessionId = (lastSession == null ? void 0 : lastSession.id) ?? (sessionId !== null ? BigInt(sessionId) : null);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      className: "absolute inset-x-0 bottom-0 z-30",
      style: { height: "100svh" },
      initial: { y: "100%" },
      animate: { y: 0 },
      exit: { y: "100%" },
      transition: { type: "spring", stiffness: 260, damping: 32 },
      "data-ocid": "sleep.terminal.panel",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-background/80 backdrop-blur-2xl" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 flex flex-col items-center pt-3 pb-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              "aria-label": "Collapse dashboard",
              "data-ocid": "sleep.terminal.close_button",
              onClick: onSwipeDown,
              className: "flex flex-col items-center gap-1 px-8 py-2 text-muted-foreground hover:text-foreground transition-colors duration-200",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-1 rounded-full bg-foreground/20" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { size: 14, className: "mt-0.5 opacity-50" })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[9px] font-mono tracking-[0.3em] text-muted-foreground uppercase -mt-1", children: "Terminal" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative z-10 overflow-y-auto h-[calc(100svh-4.5rem)] px-4 pb-10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "terminal-grid", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            HypnogramCard,
            {
              stageHistory: hypnogramHistory,
              sessionStart,
              sessionEnd,
              ghostBreath
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            CognitiveReadinessCard,
            {
              sessionId: latestSessionId,
              ghostBreath
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(SoundscapeSelector, { ghostBreath }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            StageStatsCard,
            {
              stage,
              stageHistory,
              elapsedSeconds,
              activeFrequency,
              micPermission,
              sessionActive,
              binauralHz,
              ghostBreath
            }
          )
        ] }) })
      ]
    }
  );
}
function SleepPage() {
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
    tickElapsed
  } = useSleepStore();
  const inference = useSleepInference();
  const binaural = useBinauralAudio();
  const startMutation = useStartSleepSession();
  const endMutation = useEndSleepSession();
  const { ghostBreath } = useGhostBreath();
  const [terminalOpen, setTerminalOpen] = reactExports.useState(false);
  const [rmsScale, setRmsScale] = reactExports.useState(1);
  const timerRef = reactExports.useRef(null);
  const rmsRef = reactExports.useRef(0);
  reactExports.useEffect(() => {
    if (!inference.isAnalyzing) {
      setRmsScale(1);
      return;
    }
    const id = setInterval(() => {
      const scale = 1 + Math.min(rmsRef.current, 0.05) * (0.12 / 0.05);
      setRmsScale(scale);
    }, 80);
    return () => clearInterval(id);
  }, [inference.isAnalyzing]);
  const handleStart = reactExports.useCallback(async () => {
    await inference.startAnalysis();
    binaural.start();
    startMutation.mutate(
      { initialStage: toBackendStage(stage) },
      {
        onSuccess: (id) => {
          startSession(typeof id === "bigint" ? Number(id) : void 0);
        }
      }
    );
    startSession();
    timerRef.current = setInterval(tickElapsed, 1e3);
  }, [inference, binaural, startMutation, startSession, tickElapsed, stage]);
  const handleStop = reactExports.useCallback(() => {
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
        finalDistribution: dist
      });
    }
    endSession();
    setTerminalOpen(false);
  }, [inference, binaural, endMutation, endSession, sessionId, stageHistory]);
  reactExports.useEffect(() => {
    setMicPermission(inference.permissionStatus);
  }, [inference.permissionStatus, setMicPermission]);
  reactExports.useEffect(() => {
    if (!sessionActive) return;
    if (inference.stage !== stage) {
      setStage(inference.stage);
      addStageChange({ stage: inference.stage, timestamp: Date.now() });
      const freq = inference.stage === "deep" ? "delta" : inference.stage === "light" || inference.stage === "rem" ? "theta" : "idle";
      binaural.setFrequency(freq);
    }
  }, [
    inference.stage,
    sessionActive,
    stage,
    setStage,
    addStageChange,
    binaural
  ]);
  reactExports.useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);
  const swipeStartY = reactExports.useRef(null);
  const handleTouchStart = reactExports.useCallback((e) => {
    swipeStartY.current = e.touches[0].clientY;
  }, []);
  const handleTouchEnd = reactExports.useCallback((e) => {
    if (swipeStartY.current === null) return;
    const delta = swipeStartY.current - e.changedTouches[0].clientY;
    if (delta > 60) setTerminalOpen(true);
    else if (delta < -60) setTerminalOpen(false);
    swipeStartY.current = null;
  }, []);
  const binauralHz = activeFrequency === "delta" ? 1.5 : activeFrequency === "theta" ? 6 : 0;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { stage, hideNav: !terminalOpen, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "sanctuary-orb-container relative",
        onTouchStart: handleTouchStart,
        onTouchEnd: handleTouchEnd,
        "data-ocid": "sleep.sanctuary.section",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: !terminalOpen && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              className: "absolute top-0 inset-x-0 flex items-center justify-between px-6 pt-safe-top pt-5",
              initial: { opacity: 0, y: -8 },
              animate: { opacity: 1, y: 0 },
              exit: { opacity: 0, y: -8 },
              transition: { duration: 0.5 },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-xl font-semibold tracking-widest text-foreground/80 select-none", children: "KAIROS" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "glass-card px-3 py-1.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-mono uppercase tracking-widest text-primary animate-glow-pulse", children: stage.replace("-", " ") }) })
              ]
            },
            "wordmark"
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: binaural.isDisconnected && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: -12 },
              animate: { opacity: 1, y: 0 },
              exit: { opacity: 0, y: -12 },
              transition: { duration: 0.35 },
              className: "absolute top-20 inset-x-4 glass-card px-4 py-3 flex items-center gap-3 border border-destructive/30",
              "data-ocid": "sleep.bt_disconnect.error_state",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { size: 16, className: "text-destructive shrink-0" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-body text-muted-foreground leading-relaxed", children: "Audio output disconnected. Playback paused to prevent speaker bleed." })
              ]
            },
            "bt-warn"
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(AnimatePresence, { children: [
            micPermission === "pending" && !sessionActive && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                initial: { opacity: 0, scale: 0.96 },
                animate: { opacity: 1, scale: 1 },
                exit: { opacity: 0, scale: 0.95 },
                transition: { duration: 0.4 },
                className: "absolute inset-x-4 top-1/2 -translate-y-1/2 glass-card p-6 flex flex-col items-center gap-4 text-center max-w-sm mx-auto",
                "data-ocid": "sleep.mic_prompt.card",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "w-14 h-14 rounded-full glass-surface flex items-center justify-center",
                      style: { boxShadow: "0 0 20px oklch(0.55 0.15 260 / 0.4)" },
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Mic, { size: 26, className: "text-primary" })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-base font-medium text-foreground/90", children: "Microphone Required" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-1.5 leading-relaxed", children: [
                      "KAIROS uses your microphone for on-device acoustic analysis only.",
                      " ",
                      /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-foreground/70", children: "No audio is ever stored or transmitted." })
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      "data-ocid": "sleep.mic_enable.button",
                      onClick: handleStart,
                      className: "glass-card px-6 py-2.5 text-sm font-medium text-primary hover:bg-primary/10 transition-smooth border border-primary/30 rounded-full",
                      children: "Enable Microphone"
                    }
                  )
                ]
              },
              "mic-prompt"
            ),
            micPermission === "denied" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                initial: { opacity: 0, y: 8 },
                animate: { opacity: 1, y: 0 },
                className: "absolute inset-x-4 top-1/2 -translate-y-1/2 glass-card p-4 flex items-center gap-3 max-w-sm mx-auto",
                "data-ocid": "sleep.mic_denied.error_state",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(MicOff, { size: 18, className: "text-destructive shrink-0" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground leading-relaxed", children: "Microphone access denied. Allow mic access in your browser settings to enable sleep tracking." })
                ]
              },
              "mic-denied"
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "wait", children: sessionActive && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                initial: { opacity: 0, scale: 0.85 },
                animate: { opacity: 1, scale: 1 },
                exit: { opacity: 0, scale: 0.9 },
                transition: { type: "spring", stiffness: 350, damping: 28 },
                "data-ocid": "sleep.stage_badge",
                className: cn(
                  "px-5 py-2 rounded-full border text-xs font-mono font-semibold tracking-[0.2em] uppercase",
                  STAGE_BADGE_BG[stage]
                ),
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "inline-block w-2 h-2 rounded-full mr-2 align-middle",
                      style: {
                        background: STAGE_GLOW[stage],
                        boxShadow: `0 0 8px ${STAGE_GLOW[stage]}`
                      }
                    }
                  ),
                  STAGE_LABELS[stage]
                ]
              },
              stage
            ) }),
            (micPermission === "granted" || micPermission !== "pending") && /* @__PURE__ */ jsxRuntimeExports.jsx(
              SanctuaryOrb,
              {
                stage,
                sessionActive,
                rmsScale,
                ghostBreath,
                onClick: sessionActive ? handleStop : handleStart
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: cn(
                  "text-[10px] font-mono tracking-[0.25em] uppercase transition-colors duration-500",
                  ghostBreath ? "text-muted-foreground/30" : "text-muted-foreground"
                ),
                children: sessionActive ? "Tap to stop" : "Tap to begin"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: sessionActive && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                initial: { opacity: 0, y: 8 },
                animate: { opacity: 1, y: 0 },
                exit: { opacity: 0, y: 8 },
                className: "glass-surface px-5 py-2 flex items-center gap-3",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "font-mono text-lg font-semibold text-foreground/90 tabular-nums",
                      "data-ocid": "sleep.timer.display.stats",
                      children: formatTime(elapsedSeconds)
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground/20", children: "·" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Radio,
                      {
                        size: 12,
                        className: activeFrequency !== "idle" ? "text-accent" : "text-muted-foreground"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        className: "font-mono text-xs text-foreground/60",
                        "data-ocid": "sleep.frequency.badge",
                        children: FREQ_LABELS[activeFrequency]
                      }
                    )
                  ] })
                ]
              }
            ) })
          ] }),
          sessionActive && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-20 inset-x-0 px-8 pointer-events-none", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            WaveVisualizer,
            {
              stage,
              isActive: sessionActive,
              binauralFreq: binauralHz
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: !terminalOpen && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.button,
            {
              type: "button",
              "aria-label": "Open dashboard",
              "data-ocid": "sleep.open_terminal.button",
              onClick: () => setTerminalOpen(true),
              className: cn(
                "absolute bottom-8 inset-x-0 flex flex-col items-center gap-1.5 transition-opacity duration-500",
                ghostBreath ? "opacity-20" : "opacity-60 hover:opacity-90"
              ),
              initial: { opacity: 0, y: 12 },
              animate: { opacity: ghostBreath ? 0.2 : 0.6, y: 0 },
              exit: { opacity: 0, y: 12 },
              transition: { duration: 0.5 },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  ChevronUp,
                  {
                    size: 16,
                    className: "text-foreground/60 animate-bounce"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[9px] font-mono tracking-[0.3em] text-foreground/50 uppercase", children: "Swipe up" })
              ]
            },
            "swipe-hint"
          ) })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: terminalOpen && /* @__PURE__ */ jsxRuntimeExports.jsx(
      TerminalDashboard,
      {
        stage,
        stageHistory,
        elapsedSeconds,
        activeFrequency,
        micPermission,
        sessionActive,
        binauralHz,
        ghostBreath,
        sessionId,
        onSwipeDown: () => setTerminalOpen(false)
      }
    ) })
  ] });
}
export {
  SleepPage as default
};
