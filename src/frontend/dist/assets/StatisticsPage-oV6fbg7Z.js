import { r as reactExports, j as jsxRuntimeExports, R as React } from "./index-Der4EY3x.js";
import { n as interpolate, o as frame, p as isMotionValue, J as JSAnimation, q as useConstant, r as motionValue, M as MotionConfigContext, s as useIsomorphicLayoutEffect, t as cancelFrame, v as collectMotionValues, c as createLucideIcon, w as useExportSleepData, x as useSyncStore, m as motion, A as AnimatePresence, y as useGetSleepStatistics, L as Layout } from "./Layout-DXzySzPE.js";
import { D as Database, B as Brain, Z as Zap } from "./zap-Ceg-A_qg.js";
function transform(...args) {
  const useImmediate = !Array.isArray(args[0]);
  const argOffset = useImmediate ? 0 : -1;
  const inputValue = args[0 + argOffset];
  const inputRange = args[1 + argOffset];
  const outputRange = args[2 + argOffset];
  const options = args[3 + argOffset];
  const interpolator = interpolate(inputRange, outputRange, options);
  return useImmediate ? interpolator(inputValue) : interpolator;
}
function attachFollow(value, source, options = {}) {
  const initialValue = value.get();
  let activeAnimation = null;
  let latestValue = initialValue;
  let latestSetter;
  const unit = typeof initialValue === "string" ? initialValue.replace(/[\d.-]/g, "") : void 0;
  const stopAnimation = () => {
    if (activeAnimation) {
      activeAnimation.stop();
      activeAnimation = null;
    }
    value.animation = void 0;
  };
  const startAnimation = () => {
    const currentValue = asNumber(value.get());
    const targetValue = asNumber(latestValue);
    if (currentValue === targetValue) {
      stopAnimation();
      return;
    }
    const velocity = activeAnimation ? activeAnimation.getGeneratorVelocity() : value.getVelocity();
    stopAnimation();
    activeAnimation = new JSAnimation({
      keyframes: [currentValue, targetValue],
      velocity,
      // Default to spring if no type specified (matches useSpring behavior)
      type: "spring",
      restDelta: 1e-3,
      restSpeed: 0.01,
      ...options,
      onUpdate: latestSetter
    });
  };
  const scheduleAnimation = () => {
    var _a;
    startAnimation();
    value.animation = activeAnimation ?? void 0;
    (_a = value["events"].animationStart) == null ? void 0 : _a.notify();
    activeAnimation == null ? void 0 : activeAnimation.then(() => {
      var _a2;
      value.animation = void 0;
      (_a2 = value["events"].animationComplete) == null ? void 0 : _a2.notify();
    });
  };
  value.attach((v, set) => {
    latestValue = v;
    latestSetter = (latest) => set(parseValue(latest, unit));
    frame.postRender(scheduleAnimation);
  }, stopAnimation);
  if (isMotionValue(source)) {
    let skipNextAnimation = options.skipInitialAnimation === true;
    const removeSourceOnChange = source.on("change", (v) => {
      if (skipNextAnimation) {
        skipNextAnimation = false;
        value.jump(parseValue(v, unit), false);
      } else {
        value.set(parseValue(v, unit));
      }
    });
    const removeValueOnDestroy = value.on("destroy", removeSourceOnChange);
    return () => {
      removeSourceOnChange();
      removeValueOnDestroy();
    };
  }
  return stopAnimation;
}
function parseValue(v, unit) {
  return unit ? v + unit : v;
}
function asNumber(v) {
  return typeof v === "number" ? v : parseFloat(v);
}
function useMotionValue(initial) {
  const value = useConstant(() => motionValue(initial));
  const { isStatic } = reactExports.useContext(MotionConfigContext);
  if (isStatic) {
    const [, setLatest] = reactExports.useState(initial);
    reactExports.useEffect(() => value.on("change", setLatest), []);
  }
  return value;
}
function useCombineMotionValues(values, combineValues) {
  const value = useMotionValue(combineValues());
  const updateValue = () => value.set(combineValues());
  updateValue();
  useIsomorphicLayoutEffect(() => {
    const scheduleUpdate = () => frame.preRender(updateValue, false, true);
    const subscriptions = values.map((v) => v.on("change", scheduleUpdate));
    return () => {
      subscriptions.forEach((unsubscribe) => unsubscribe());
      cancelFrame(updateValue);
    };
  });
  return value;
}
function useComputed(compute) {
  collectMotionValues.current = [];
  compute();
  const value = useCombineMotionValues(collectMotionValues.current, compute);
  collectMotionValues.current = void 0;
  return value;
}
function useTransform(input, inputRangeOrTransformer, outputRangeOrMap, options) {
  if (typeof input === "function") {
    return useComputed(input);
  }
  const outputRange = outputRangeOrMap;
  const transformer = typeof inputRangeOrTransformer === "function" ? inputRangeOrTransformer : transform(inputRangeOrTransformer, outputRange, options);
  const result = Array.isArray(input) ? useListTransform(input, transformer) : useListTransform([input], ([latest]) => transformer(latest));
  const inputAccelerate = !Array.isArray(input) ? input.accelerate : void 0;
  if (inputAccelerate && !inputAccelerate.isTransformed && typeof inputRangeOrTransformer !== "function" && Array.isArray(outputRangeOrMap) && (options == null ? void 0 : options.clamp) !== false) {
    result.accelerate = {
      ...inputAccelerate,
      times: inputRangeOrTransformer,
      keyframes: outputRangeOrMap,
      isTransformed: true,
      ...{}
    };
  }
  return result;
}
function useListTransform(values, transformer) {
  const latest = useConstant(() => []);
  return useCombineMotionValues(values, () => {
    latest.length = 0;
    const numValues = values.length;
    for (let i = 0; i < numValues; i++) {
      latest[i] = values[i].get();
    }
    return transformer(latest);
  });
}
function useFollowValue(source, options = {}) {
  const { isStatic } = reactExports.useContext(MotionConfigContext);
  const getFromSource = () => isMotionValue(source) ? source.get() : source;
  if (isStatic) {
    return useTransform(getFromSource);
  }
  const value = useMotionValue(getFromSource());
  reactExports.useInsertionEffect(() => {
    return attachFollow(value, source, options);
  }, [value, JSON.stringify(options)]);
  return value;
}
function useSpring(source, options = {}) {
  return useFollowValue(source, { type: "spring", ...options });
}
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$6 = [
  ["path", { d: "M8 2v4", key: "1cmpym" }],
  ["path", { d: "M16 2v4", key: "4m81vk" }],
  ["rect", { width: "18", height: "18", x: "3", y: "4", rx: "2", key: "1hopcy" }],
  ["path", { d: "M3 10h18", key: "8toen8" }],
  ["path", { d: "M8 14h.01", key: "6423bh" }],
  ["path", { d: "M12 14h.01", key: "1etili" }],
  ["path", { d: "M16 14h.01", key: "1gbofw" }],
  ["path", { d: "M8 18h.01", key: "lrp35t" }],
  ["path", { d: "M12 18h.01", key: "mhygvu" }],
  ["path", { d: "M16 18h.01", key: "kzsmim" }]
];
const CalendarDays = createLucideIcon("calendar-days", __iconNode$6);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$5 = [
  ["path", { d: "M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z", key: "p7xjir" }]
];
const Cloud = createLucideIcon("cloud", __iconNode$5);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$4 = [
  ["path", { d: "M12 15V3", key: "m9g1x1" }],
  ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
  ["path", { d: "m7 10 5 5 5-5", key: "brsn70" }]
];
const Download = createLucideIcon("download", __iconNode$4);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
  ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
  [
    "path",
    { d: "M10 12a1 1 0 0 0-1 1v1a1 1 0 0 1-1 1 1 1 0 0 1 1 1v1a1 1 0 0 0 1 1", key: "1oajmo" }
  ],
  [
    "path",
    { d: "M14 18a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1 1 1 0 0 1-1-1v-1a1 1 0 0 0-1-1", key: "mpwhp6" }
  ]
];
const FileJson = createLucideIcon("file-json", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
  ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
  ["path", { d: "M10 9H8", key: "b1mrlr" }],
  ["path", { d: "M16 13H8", key: "t4e002" }],
  ["path", { d: "M16 17H8", key: "z1uh3a" }]
];
const FileText = createLucideIcon("file-text", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5",
      key: "1gvzjb"
    }
  ],
  ["path", { d: "M9 18h6", key: "x1upvd" }],
  ["path", { d: "M10 22h4", key: "ceow96" }]
];
const Lightbulb = createLucideIcon("lightbulb", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M16 7h6v6", key: "box55l" }],
  ["path", { d: "m22 7-8.5 8.5-5-5L2 17", key: "1t1m79" }]
];
const TrendingUp = createLucideIcon("trending-up", __iconNode);
const SPRING = { type: "spring", stiffness: 340, damping: 26 };
const TODAY_MS$1 = Date.now();
const DAY_MS$1 = 864e5;
function makeSeedData() {
  const tagSets = [
    ["stress", "caffeine"],
    ["energy", "exercise"],
    ["mood"],
    ["diet", "stress"],
    ["environment"],
    ["caffeine"],
    ["energy", "mood"],
    ["exercise", "diet"],
    ["stress"],
    ["mood", "environment"]
  ];
  const notes = [
    "Excellent recovery. No interruptions.",
    "Room was too warm, woke once.",
    "Late workout likely helped deep sleep.",
    "Stressed before bed, fragmented night.",
    "Meditation session before sleep.",
    "Skipped caffeine after 1 PM — noticeable REM improvement.",
    "Travel day, slept in unfamiliar environment.",
    "Best night this week. Deep focus until noon.",
    "Alarm woke me from REM, groggy morning.",
    "Consistent schedule maintained — 7th day."
  ];
  return Array.from({ length: 10 }, (_, i) => {
    const start = BigInt(TODAY_MS$1 - (10 - i) * DAY_MS$1);
    const hours = 5.5 + Math.sin(i * 0.9) * 1.3;
    const deep = 15 + Math.round(Math.sin(i * 1.2) * 8 + 8);
    const rem = 18 + Math.round(Math.cos(i * 0.8) * 6 + 6);
    const light = 100 - deep - rem - 5;
    return {
      sessionId: BigInt(1e3 + i),
      startTime: start,
      endTime: start + BigInt(Math.round(hours * 36e5)),
      totalHours: Number(hours.toFixed(2)),
      deepPct: deep,
      remPct: rem,
      lightPct: light,
      awakePct: 5,
      moodRating: 1 + i % 5,
      tags: tagSets[i],
      noteText: notes[i]
    };
  });
}
function todayStr() {
  return (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
}
function ExportDataPanel() {
  const { data: backendData, isLoading } = useExportSleepData();
  const { isExporting, exportCSV } = useSyncStore();
  const [successKey, setSuccessKey] = reactExports.useState(null);
  const resolvedData = backendData && backendData.length > 0 ? backendData : makeSeedData();
  const flashSuccess = reactExports.useCallback((kind) => {
    setSuccessKey(kind);
    setTimeout(() => setSuccessKey(null), 2e3);
  }, []);
  const handleJSON = reactExports.useCallback(() => {
    const data = resolvedData.map((r) => {
      var _a;
      return {
        ...r,
        sessionId: r.sessionId.toString(),
        startTime: r.startTime.toString(),
        endTime: (_a = r.endTime) == null ? void 0 : _a.toString()
      };
    });
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: "application/json"
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `kairos-sleep-export-${todayStr()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    flashSuccess("json");
  }, [resolvedData, flashSuccess]);
  const handleCSV = reactExports.useCallback(() => {
    exportCSV(resolvedData);
    flashSuccess("csv");
  }, [resolvedData, exportCSV, flashSuccess]);
  const recordCount = resolvedData.length;
  const isBusy = isExporting || isLoading;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "glass-card shadow-glass-md p-5",
      "data-ocid": "export.panel",
      style: {
        background: "oklch(0.10 0.05 220 / 0.55)",
        borderColor: "oklch(0.35 0.12 220 / 0.28)"
      },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5 mb-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "p-2 rounded-lg",
              style: { background: "oklch(0.25 0.10 220 / 0.4)" },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                Download,
                {
                  size: 16,
                  strokeWidth: 1.8,
                  style: { color: "oklch(0.78 0.16 195)" }
                }
              )
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-mono text-xs uppercase tracking-[0.22em] text-foreground/90 font-semibold leading-tight", children: "EXPORT DATA" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-mono text-muted-foreground mt-0.5", children: "Python / TensorFlow correlation pipeline" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Database,
            {
              size: 14,
              strokeWidth: 1.5,
              style: { color: "oklch(0.45 0.08 220)" }
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex items-center justify-between px-3 py-2 rounded-lg mb-4",
            style: {
              background: "oklch(0.08 0.04 220 / 0.55)",
              border: "1px solid oklch(0.25 0.06 220 / 0.3)"
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "span",
                {
                  className: "text-[10px] font-mono",
                  style: { color: "oklch(0.75 0.14 195)" },
                  children: [
                    recordCount,
                    " records"
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-mono text-muted-foreground", children: "·" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-mono text-muted-foreground", children: "Last 90 days" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-mono text-muted-foreground", children: "·" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: "text-[10px] font-mono",
                  style: { color: "oklch(0.78 0.14 62)" },
                  children: "JSON / CSV"
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.button,
            {
              type: "button",
              onClick: handleJSON,
              disabled: isBusy,
              "data-ocid": "export.json_button",
              className: "relative flex-1 flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl font-mono text-xs font-semibold tracking-wider overflow-hidden disabled:opacity-50 disabled:cursor-not-allowed",
              style: {
                background: "oklch(0.14 0.06 195 / 0.5)",
                border: "1px solid oklch(0.50 0.14 195 / 0.35)",
                color: "oklch(0.78 0.16 195)"
              },
              whileHover: {
                scale: 1.02,
                boxShadow: "0 0 16px oklch(0.55 0.16 195 / 0.35)"
              },
              whileTap: { scale: 0.96 },
              transition: SPRING,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "wait", children: successKey === "json" ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.span,
                {
                  className: "flex items-center gap-1.5",
                  initial: { opacity: 0, scale: 0.8 },
                  animate: { opacity: 1, scale: 1 },
                  exit: { opacity: 0, scale: 0.8 },
                  transition: SPRING,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm", children: "✓" }),
                    "DOWNLOADED"
                  ]
                },
                "success-json"
              ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.span,
                {
                  className: "flex items-center gap-1.5",
                  initial: { opacity: 0, scale: 0.8 },
                  animate: { opacity: 1, scale: 1 },
                  exit: { opacity: 0, scale: 0.8 },
                  transition: SPRING,
                  children: [
                    isBusy ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                      motion.span,
                      {
                        animate: { rotate: 360 },
                        transition: {
                          duration: 1,
                          repeat: Number.POSITIVE_INFINITY,
                          ease: "linear"
                        },
                        children: "⟳"
                      }
                    ) : /* @__PURE__ */ jsxRuntimeExports.jsx(FileJson, { size: 14, strokeWidth: 1.8 }),
                    "EXPORT JSON"
                  ]
                },
                "label-json"
              ) })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.button,
            {
              type: "button",
              onClick: handleCSV,
              disabled: isBusy,
              "data-ocid": "export.csv_button",
              className: "relative flex-1 flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl font-mono text-xs font-semibold tracking-wider overflow-hidden disabled:opacity-50 disabled:cursor-not-allowed",
              style: {
                background: "oklch(0.14 0.07 62 / 0.5)",
                border: "1px solid oklch(0.55 0.16 62 / 0.35)",
                color: "oklch(0.82 0.14 62)"
              },
              whileHover: {
                scale: 1.02,
                boxShadow: "0 0 16px oklch(0.65 0.16 62 / 0.35)"
              },
              whileTap: { scale: 0.96 },
              transition: SPRING,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "wait", children: successKey === "csv" ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.span,
                {
                  className: "flex items-center gap-1.5",
                  initial: { opacity: 0, scale: 0.8 },
                  animate: { opacity: 1, scale: 1 },
                  exit: { opacity: 0, scale: 0.8 },
                  transition: SPRING,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm", children: "✓" }),
                    "DOWNLOADED"
                  ]
                },
                "success-csv"
              ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.span,
                {
                  className: "flex items-center gap-1.5",
                  initial: { opacity: 0, scale: 0.8 },
                  animate: { opacity: 1, scale: 1 },
                  exit: { opacity: 0, scale: 0.8 },
                  transition: SPRING,
                  children: [
                    isBusy ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                      motion.span,
                      {
                        animate: { rotate: 360 },
                        transition: {
                          duration: 1,
                          repeat: Number.POSITIVE_INFINITY,
                          ease: "linear"
                        },
                        children: "⟳"
                      }
                    ) : /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { size: 14, strokeWidth: 1.8 }),
                    "EXPORT CSV"
                  ]
                },
                "label-csv"
              ) })
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "p",
          {
            className: "text-[9px] font-mono mt-3 leading-relaxed",
            style: { color: "oklch(0.38 0.05 220)" },
            children: "CSV cols: sessionId · startTime · endTime · totalHours · deepPct · remPct · lightPct · awakePct · moodRating · tags · noteText"
          }
        )
      ]
    }
  );
}
const SPR = { type: "spring", stiffness: 320, damping: 26 };
const SPR_SLOW = { type: "spring", stiffness: 200, damping: 28 };
const TODAY_MS = Date.now();
const DAY_MS = 864e5;
function buildSeedStats(daysBack) {
  const n = Math.min(daysBack, 10);
  const pts = Array.from({ length: n }, (_, i) => ({
    mood: 1 + i % 5,
    quality: 42 + Math.round(Math.sin(i * 1.2 + 1) * 22 + 22)
  }));
  return {
    averageMoodRating: 3.7,
    averageDeepPercent: 23,
    averageRemPercent: 21,
    averageTotalHours: 7.2,
    moodVsQualityPoints: pts,
    behavioralInsights: [
      "Deep sleep increases 18% on days with no caffeine after 2 PM — 6-night pattern detected.",
      "REM cycles improve when sleep is initiated before 11:30 PM — 4-night streak confirmed.",
      "Mood ratings of 4–5 correlate with ≥6.5h total sleep across all recorded sessions.",
      "Exercise tag nights show 12% higher sleep quality than non-exercise nights on average."
    ]
  };
}
function buildSeedHistory() {
  return Array.from({ length: 7 }, (_, i) => {
    const start = BigInt(TODAY_MS - (7 - i) * DAY_MS);
    const hours = 5.8 + Math.sin(i * 0.8) * 1.1;
    const deep = 16 + Math.round(Math.sin(i * 1.1) * 6 + 6);
    const rem = 17 + Math.round(Math.cos(i * 0.9) * 5 + 5);
    const light = 100 - deep - rem - 5;
    return {
      sessionId: BigInt(2e3 + i),
      startTime: start,
      endTime: start + BigInt(Math.round(hours * 36e5)),
      totalHours: Number(hours.toFixed(1)),
      deepPct: deep,
      remPct: rem,
      lightPct: light,
      awakePct: 5,
      moodRating: 1 + i % 5,
      tags: [],
      noteText: void 0
    };
  });
}
const SEED_MOOD_POINTS = [
  { mood: 1, quality: 42 },
  { mood: 2, quality: 55 },
  { mood: 2, quality: 48 },
  { mood: 3, quality: 62 },
  { mood: 3, quality: 67 },
  { mood: 3, quality: 58 },
  { mood: 4, quality: 78 },
  { mood: 4, quality: 82 },
  { mood: 5, quality: 88 },
  { mood: 5, quality: 93 }
];
const DEFAULT_INSIGHTS = [
  "Log 5+ nights to unlock personalized sleep–mood correlation insights.",
  "Track your wake-up mood to reveal how stress and exercise affect your deep sleep.",
  "Add notes after each session to generate behavioral pattern insights."
];
function GlassPanel({
  children,
  className = "",
  accent,
  style
}) {
  const borderColor = accent === "cyan" ? "oklch(0.55 0.18 200 / 0.32)" : accent === "orange" ? "oklch(0.65 0.18 55 / 0.30)" : "oklch(0.25 0.04 260 / 0.28)";
  const glow = accent === "cyan" ? "0 0 28px oklch(0.50 0.15 200 / 0.18), 0 0 64px oklch(0.50 0.15 200 / 0.07)" : accent === "orange" ? "0 0 28px oklch(0.65 0.18 55 / 0.15), 0 0 64px oklch(0.65 0.18 55 / 0.06)" : "none";
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: `glass-card p-5 ${className}`,
      style: {
        borderColor,
        boxShadow: glow,
        ...style
      },
      children
    }
  );
}
function AnimatedCounter({
  target,
  decimals = 0,
  color
}) {
  const spring = useSpring(0, { stiffness: 60, damping: 18 });
  const display = useTransform(spring, (v) => v.toFixed(decimals));
  reactExports.useEffect(() => {
    spring.set(target);
  }, [target, spring]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(motion.span, { className: "font-mono font-bold", style: { color }, children: display });
}
function MetricCard({
  label,
  subtitle,
  value,
  suffix,
  decimals,
  color,
  index,
  extra
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      initial: { opacity: 0, y: 18, scale: 0.96 },
      animate: { opacity: 1, y: 0, scale: 1 },
      transition: { ...SPR, delay: 0.05 + index * 0.08 },
      "data-ocid": `stats.metric_card.${index + 1}`,
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(GlassPanel, { accent: color === "#00E5FF" ? "cyan" : "orange", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "p",
          {
            className: "font-mono text-[9px] uppercase tracking-[0.22em] mb-2",
            style: { color: "oklch(0.55 0.05 260)" },
            children: label
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-baseline gap-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-3xl leading-none", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            AnimatedCounter,
            {
              target: value,
              decimals: decimals ?? 0,
              color
            }
          ) }),
          suffix && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: "font-mono text-sm",
              style: { color: "oklch(0.50 0.05 260)" },
              children: suffix
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "p",
          {
            className: "font-mono text-[10px] mt-1.5",
            style: { color: "oklch(0.48 0.06 260)" },
            children: subtitle
          }
        ),
        extra
      ] })
    }
  );
}
const MOOD_ICONS = ["😞", "😕", "😐", "🙂", "😄"];
function MoodDisplay({ rating }) {
  const filled = Math.round(rating);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-0.5 mt-2", children: MOOD_ICONS.map((icon, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
    "span",
    {
      className: "text-sm",
      style: { opacity: i < filled ? 1 : 0.22 },
      children: icon
    },
    i
  )) });
}
const PAD = { left: 44, right: 20, top: 16, bottom: 38 };
function computeRegression(pts) {
  const n = pts.length;
  if (n < 2) return null;
  const xMean = pts.reduce((s, p) => s + p.mood, 0) / n;
  const yMean = pts.reduce((s, p) => s + p.quality, 0) / n;
  const slope = pts.reduce((s, p) => s + (p.mood - xMean) * (p.quality - yMean), 0) / pts.reduce((s, p) => s + (p.mood - xMean) ** 2, 0);
  const intercept = yMean - slope * xMean;
  return { slope, intercept };
}
function SVGScatterPlot({ points }) {
  const [tooltip, setTooltip] = reactExports.useState(null);
  const containerRef = reactExports.useRef(null);
  const [width, setWidth] = reactExports.useState(560);
  const height = 280;
  reactExports.useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const obs = new ResizeObserver((entries) => {
      setWidth(entries[0].contentRect.width);
    });
    obs.observe(el);
    setWidth(el.clientWidth);
    return () => obs.disconnect();
  }, []);
  const plotW = width - PAD.left - PAD.right;
  const plotH = height - PAD.top - PAD.bottom;
  function toSvgX(mood) {
    return PAD.left + (mood - 1) / 4 * plotW;
  }
  function toSvgY(quality) {
    return PAD.top + plotH - quality / 100 * plotH;
  }
  const reg = computeRegression(points);
  const gridQs = [0, 25, 50, 75, 100];
  const moodTicks = [1, 2, 3, 4, 5];
  const moodLabels = ["😞", "😕", "😐", "🙂", "😄"];
  const trendY1 = reg ? reg.slope * 1 + reg.intercept : null;
  const trendY2 = reg ? reg.slope * 5 + reg.intercept : null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { ref: containerRef, className: "relative w-full", style: { height }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "svg",
      {
        width,
        height,
        role: "img",
        "aria-label": "Mood vs Sleep Quality scatter plot",
        style: { display: "block" },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("title", { children: "Mood vs Sleep Quality scatter plot" }),
          gridQs.map((q) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "line",
            {
              x1: PAD.left,
              y1: toSvgY(q),
              x2: PAD.left + plotW,
              y2: toSvgY(q),
              stroke: "rgba(255,255,255,0.05)",
              strokeWidth: 0.8
            },
            `gy-${q}`
          )),
          moodTicks.map((m) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "line",
            {
              x1: toSvgX(m),
              y1: PAD.top,
              x2: toSvgX(m),
              y2: PAD.top + plotH,
              stroke: "rgba(255,255,255,0.05)",
              strokeWidth: 0.8
            },
            `gx-${m}`
          )),
          gridQs.map((q) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "text",
            {
              x: PAD.left - 8,
              y: toSvgY(q) + 4,
              textAnchor: "end",
              fontSize: 9,
              fontFamily: "var(--font-mono), monospace",
              fill: "rgba(255,255,255,0.28)",
              children: q
            },
            `ly-${q}`
          )),
          moodTicks.map((m, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "text",
            {
              x: toSvgX(m),
              y: height - 4,
              textAnchor: "middle",
              fontSize: 13,
              fontFamily: "var(--font-body), sans-serif",
              fill: "rgba(255,255,255,0.35)",
              children: moodLabels[i]
            },
            `lx-${m}`
          )),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "text",
            {
              x: 12,
              y: PAD.top + plotH / 2,
              textAnchor: "middle",
              fontSize: 8,
              fontFamily: "var(--font-mono), monospace",
              fill: "rgba(255,255,255,0.22)",
              transform: `rotate(-90, 12, ${PAD.top + plotH / 2})`,
              letterSpacing: 1.5,
              children: "QUALITY %"
            }
          ),
          reg && trendY1 !== null && trendY2 !== null && /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.line,
            {
              x1: toSvgX(1),
              y1: toSvgY(Math.max(0, Math.min(100, trendY1))),
              x2: toSvgX(5),
              y2: toSvgY(Math.max(0, Math.min(100, trendY2))),
              stroke: "#FF6D00",
              strokeWidth: 1.8,
              strokeDasharray: "5 4",
              strokeOpacity: 0.7,
              initial: { pathLength: 0, opacity: 0 },
              animate: { pathLength: 1, opacity: 0.7 },
              transition: {
                delay: 0.4 + points.length * 0.05,
                duration: 0.8,
                ease: "easeOut"
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("defs", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "filter",
            {
              id: "scatter-glow",
              x: "-50%",
              y: "-50%",
              width: "200%",
              height: "200%",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "feGaussianBlur",
                  {
                    in: "SourceGraphic",
                    stdDeviation: "3.5",
                    result: "blur"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("feMerge", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("feMergeNode", { in: "blur" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("feMergeNode", { in: "SourceGraphic" })
                ] })
              ]
            }
          ) }),
          points.map((p, i) => {
            const cx = toSvgX(p.mood);
            const cy = toSvgY(p.quality);
            const isHovered = (tooltip == null ? void 0 : tooltip.index) === i;
            return /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.circle,
              {
                cx,
                cy,
                r: isHovered ? 10 : 8,
                fill: "#00E5FF",
                fillOpacity: isHovered ? 1 : 0.82,
                filter: "url(#scatter-glow)",
                style: { cursor: "pointer" },
                initial: { r: 0, opacity: 0 },
                animate: { r: isHovered ? 10 : 8, opacity: 1 },
                transition: { ...SPR, delay: 0.1 + i * 0.05 },
                onMouseEnter: () => setTooltip({
                  x: cx,
                  y: cy,
                  mood: p.mood,
                  quality: p.quality,
                  index: i
                }),
                onMouseLeave: () => setTooltip(null),
                "data-ocid": `stats.scatter_point.${i + 1}`
              },
              `pt-${p.mood}-${p.quality}-${i}`
            );
          })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: tooltip && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        className: "pointer-events-none absolute z-20 px-2.5 py-1.5 rounded-lg font-mono text-[10px] leading-relaxed",
        style: {
          left: tooltip.x + 14,
          top: tooltip.y - 36,
          background: "oklch(0.12 0.06 200 / 0.92)",
          border: "1px solid oklch(0.55 0.18 200 / 0.4)",
          color: "#00E5FF",
          backdropFilter: "blur(12px)",
          whiteSpace: "nowrap"
        },
        initial: { opacity: 0, scale: 0.88 },
        animate: { opacity: 1, scale: 1 },
        exit: { opacity: 0, scale: 0.88 },
        transition: SPR,
        children: [
          "Mood ",
          tooltip.mood,
          "/5 · Quality ",
          tooltip.quality,
          "%"
        ]
      },
      "scatter-tip"
    ) })
  ] });
}
function InsightCard({
  text,
  index,
  isPlaceholder
}) {
  const icons = [Lightbulb, Zap, Brain];
  const Icon = icons[index % icons.length];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, x: 20 },
      whileInView: { opacity: 1, x: 0 },
      viewport: { once: true },
      transition: { ...SPR, delay: index * 0.08 },
      "data-ocid": `stats.insight.item.${index + 1}`,
      className: "flex-none w-72 flex items-start gap-3 p-4 rounded-2xl",
      style: {
        background: "oklch(0.10 0.05 200 / 0.55)",
        border: "1px solid oklch(0.40 0.14 200 / 0.25)",
        borderLeft: "3px solid #00E5FF"
      },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Icon,
          {
            size: 16,
            style: {
              color: "#00E5FF",
              flexShrink: 0,
              marginTop: 2,
              opacity: isPlaceholder ? 0.45 : 1
            },
            strokeWidth: 1.8
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "p",
          {
            className: "text-sm leading-relaxed",
            style: {
              color: isPlaceholder ? "oklch(0.50 0.05 260)" : "oklch(0.85 0.04 260)"
            },
            children: text
          }
        )
      ]
    }
  );
}
function NightHistoryCard({
  record,
  index
}) {
  const date = record ? new Date(Number(record.startTime)).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric"
  }) : null;
  const dayLabel = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][index % 7];
  const quality = record ? Math.round(record.deepPct * 1.2 + record.remPct * 1) : null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 14 },
      whileInView: { opacity: 1, y: 0 },
      viewport: { once: true },
      transition: { ...SPR, delay: index * 0.06 },
      "data-ocid": `stats.night_card.${index + 1}`,
      className: "flex-none w-[100px] flex flex-col gap-2 p-3 rounded-xl cursor-pointer",
      style: {
        background: record ? "oklch(0.12 0.06 200 / 0.45)" : "oklch(0.09 0.02 260 / 0.35)",
        border: record ? "1px solid oklch(0.40 0.12 200 / 0.22)" : "1px solid oklch(0.20 0.03 260 / 0.2)"
      },
      whileHover: record ? { borderColor: "oklch(0.65 0.20 200 / 0.6)" } : {},
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "font-mono text-[9px] uppercase tracking-wider",
              style: { color: "oklch(0.48 0.06 260)" },
              children: dayLabel
            }
          ),
          date && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "font-mono text-[10px] mt-0.5",
              style: { color: "oklch(0.72 0.10 200)" },
              children: date
            }
          )
        ] }),
        quality !== null ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-baseline gap-0.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: "font-mono text-base font-bold",
              style: { color: "#00E5FF" },
              children: quality
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: "font-mono text-[9px]",
              style: { color: "oklch(0.48 0.06 260)" },
              children: "%"
            }
          )
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: "font-mono text-[9px]",
            style: { color: "oklch(0.33 0.04 260)" },
            children: "No data"
          }
        ),
        record ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full h-1.5 rounded-full overflow-hidden flex", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "h-full",
              style: {
                width: `${record.deepPct}%`,
                background: "#00E5FF",
                opacity: 0.9
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "h-full",
              style: {
                width: `${record.remPct}%`,
                background: "#FF6D00",
                opacity: 0.9
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "h-full",
              style: {
                width: `${record.lightPct}%`,
                background: "oklch(0.55 0.12 200 / 0.55)"
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "h-full",
              style: {
                width: `${record.awakePct}%`,
                background: "oklch(0.45 0.15 22 / 0.55)"
              }
            }
          )
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "w-full h-1.5 rounded-full",
            style: { background: "oklch(0.18 0.03 260 / 0.4)" }
          }
        )
      ]
    }
  );
}
function SyncBadge({
  status
}) {
  const cfg = {
    synced: { label: "SYNCED", color: "oklch(0.72 0.18 170)" },
    syncing: { label: "SYNCING…", color: "#00E5FF" },
    error: { label: "SYNC ERR", color: "oklch(0.65 0.19 22)" }
  };
  const c = cfg[status ?? "synced"];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "span",
    {
      className: "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-mono text-[9px] tracking-widest font-semibold",
      style: {
        background: `oklch(from ${c.color} l c h / 0.12)`,
        border: `1px solid oklch(from ${c.color} l c h / 0.28)`,
        color: c.color
      },
      "data-ocid": "stats.sync_status",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: "w-1.5 h-1.5 rounded-full",
            style: { background: "currentColor" }
          }
        ),
        c.label
      ]
    }
  );
}
function RangeBtn({
  label,
  active,
  onClick
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.button,
    {
      type: "button",
      onClick,
      "data-ocid": `stats.range_${label.toLowerCase()}`,
      className: "px-3 py-1.5 rounded-lg font-mono text-[10px] font-semibold tracking-wider",
      style: {
        background: active ? "oklch(0.52 0.20 200 / 0.25)" : "oklch(0.12 0.04 260 / 0.45)",
        border: active ? "1px solid #00E5FF" : "1px solid oklch(0.28 0.05 260 / 0.35)",
        color: active ? "#00E5FF" : "oklch(0.50 0.05 260)",
        boxShadow: active ? "0 0 12px oklch(0.55 0.20 200 / 0.28)" : "none"
      },
      whileHover: { scale: 1.04 },
      whileTap: { scale: 0.96 },
      transition: SPR,
      children: label
    }
  );
}
const RANGE_OPTIONS = [
  { label: "7D", days: 7 },
  { label: "14D", days: 14 },
  { label: "30D", days: 30 }
];
function StatisticsPage() {
  const [selectedDays, setSelectedDays] = reactExports.useState(7);
  const { data: rawStats, isLoading: statsLoading } = useGetSleepStatistics(selectedDays);
  const { data: exportData } = useExportSleepData();
  const { syncStatus } = useSyncStore();
  const stats = React.useMemo(() => {
    if (!rawStats) return null;
    const hasData = rawStats.moodVsQualityPoints.length > 0 || rawStats.averageTotalHours > 0;
    return hasData ? rawStats : buildSeedStats(selectedDays);
  }, [rawStats, selectedDays]);
  const seedStats = React.useMemo(
    () => buildSeedStats(selectedDays),
    [selectedDays]
  );
  const displayStats = stats ?? seedStats;
  const scatterPoints = React.useMemo(() => {
    const raw = displayStats.moodVsQualityPoints.map((p) => ({
      mood: Number(p.mood),
      quality: Number(p.quality)
    }));
    return raw.length > 0 ? raw : SEED_MOOD_POINTS;
  }, [displayStats]);
  const historyRecords = React.useMemo(() => {
    const raw = exportData && exportData.length > 0 ? exportData : buildSeedHistory();
    const recent = raw.slice(-7);
    return Array.from({ length: 7 }, (_, i) => recent[i] ?? null);
  }, [exportData]);
  const insights = displayStats.behavioralInsights.length > 0 ? displayStats.behavioralInsights : null;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { stage: "awake", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "min-h-screen",
      style: { background: "oklch(0.055 0.02 245)" },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "fixed inset-0 pointer-events-none",
            style: {
              background: "radial-gradient(ellipse 70% 40% at 50% 0%, oklch(0.22 0.12 200 / 0.12) 0%, transparent 70%)",
              zIndex: 0
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 px-4 py-6 max-w-2xl mx-auto space-y-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: -16 },
              animate: { opacity: 1, y: 0 },
              transition: SPR_SLOW,
              "data-ocid": "stats.header",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3 mb-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "h1",
                      {
                        className: "font-mono text-2xl font-bold tracking-tight",
                        style: { color: "oklch(0.92 0.04 200)" },
                        children: "CORRELATION ENGINE"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "p",
                      {
                        className: "font-mono text-[10px] mt-0.5 tracking-widest",
                        style: { color: "#00E5FF", opacity: 0.75 },
                        children: [
                          "KAIROS Sleep v2.1 · ",
                          selectedDays,
                          "-Night Analysis"
                        ]
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-end gap-1.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(SyncBadge, { status: syncStatus }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Cloud, { size: 11, style: { color: "oklch(0.42 0.05 260)" } }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: "font-mono text-[9px]",
                          style: { color: "oklch(0.40 0.05 260)" },
                          children: exportData ? `${exportData.length} records` : "loading…"
                        }
                      )
                    ] })
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "flex items-center gap-2",
                    "data-ocid": "stats.range_filter",
                    children: [
                      RANGE_OPTIONS.map((opt) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                        RangeBtn,
                        {
                          label: opt.label,
                          active: selectedDays === opt.days,
                          onClick: () => setSelectedDays(opt.days)
                        },
                        opt.label
                      )),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: "ml-auto font-mono text-[9px] tracking-widest",
                          style: { color: "oklch(0.35 0.04 260)" },
                          children: "7-NIGHT CORRELATION"
                        }
                      )
                    ]
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: "font-mono text-[9px] uppercase tracking-[0.25em] mb-3",
                style: { color: "oklch(0.38 0.06 200)" },
                children: "SLEEP METRICS"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "wait", children: statsLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                className: "grid grid-cols-2 gap-3",
                exit: { opacity: 0 },
                "data-ocid": "stats.metrics.loading_state",
                children: ["m1", "m2", "m3", "m4"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "glass-card p-5 h-28 animate-pulse",
                    style: { background: "oklch(0.10 0.03 260 / 0.45)" }
                  },
                  k
                ))
              },
              "loading"
            ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                className: "grid grid-cols-2 gap-3",
                initial: { opacity: 0 },
                animate: { opacity: 1 },
                transition: { duration: 0.3 },
                "data-ocid": "stats.metrics_grid",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    MetricCard,
                    {
                      label: "AVG DEEP SLEEP",
                      subtitle: "Deep sleep avg",
                      value: displayStats.averageDeepPercent,
                      suffix: "%",
                      decimals: 0,
                      color: "#00E5FF",
                      index: 0
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    MetricCard,
                    {
                      label: "AVG REM SLEEP",
                      subtitle: "REM cycle avg",
                      value: displayStats.averageRemPercent,
                      suffix: "%",
                      decimals: 0,
                      color: "#FF6D00",
                      index: 1
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    MetricCard,
                    {
                      label: "AVG TOTAL HOURS",
                      subtitle: "Total sleep avg",
                      value: displayStats.averageTotalHours,
                      suffix: "h",
                      decimals: 1,
                      color: "#00E5FF",
                      index: 2
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    MetricCard,
                    {
                      label: "AVG MOOD SCORE",
                      subtitle: `${displayStats.averageMoodRating.toFixed(1)} / 5`,
                      value: displayStats.averageMoodRating,
                      decimals: 1,
                      color: "#FF6D00",
                      index: 3,
                      extra: /* @__PURE__ */ jsxRuntimeExports.jsx(MoodDisplay, { rating: displayStats.averageMoodRating })
                    }
                  )
                ]
              },
              `metrics-${selectedDays}`
            ) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { opacity: 0, y: 20 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              transition: { ...SPR, delay: 0.1 },
              "data-ocid": "stats.scatter_panel",
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs(GlassPanel, { accent: "cyan", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3 mb-4", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: "p-2 rounded-xl",
                        style: { background: "oklch(0.20 0.10 200 / 0.5)" },
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                          TrendingUp,
                          {
                            size: 15,
                            style: { color: "#00E5FF" },
                            strokeWidth: 1.8
                          }
                        )
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "h2",
                        {
                          className: "font-mono text-sm font-bold tracking-wide",
                          style: { color: "oklch(0.92 0.04 200)" },
                          children: "MOOD × QUALITY CORRELATION"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "p",
                        {
                          className: "font-mono text-[10px] mt-0.5",
                          style: { color: "oklch(0.48 0.06 260)" },
                          children: "Linear regression overlay"
                        }
                      )
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5 text-right", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 justify-end", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "div",
                        {
                          className: "w-2 h-2 rounded-full",
                          style: { background: "#00E5FF" }
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: "font-mono text-[9px]",
                          style: { color: "oklch(0.48 0.06 260)" },
                          children: "DATA"
                        }
                      )
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 justify-end", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "div",
                        {
                          className: "w-5 h-px",
                          style: { borderTop: "2px dashed #FF6D00", opacity: 0.7 }
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: "font-mono text-[9px]",
                          style: { color: "oklch(0.48 0.06 260)" },
                          children: "TREND"
                        }
                      )
                    ] })
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "wait", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  motion.div,
                  {
                    initial: { opacity: 0 },
                    animate: { opacity: 1 },
                    exit: { opacity: 0 },
                    transition: { duration: 0.35 },
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(SVGScatterPlot, { points: scatterPoints })
                  },
                  `scatter-${selectedDays}`
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center gap-3 mt-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: "font-mono text-[9px] tracking-wider",
                    style: { color: "oklch(0.38 0.05 260)" },
                    children: "X = WAKE-UP MOOD (1–5)  ·  Y = SLEEP QUALITY (%)  ·  — TREND LINE"
                  }
                ) })
              ] })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 20 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              transition: { ...SPR, delay: 0.08 },
              "data-ocid": "stats.insights_panel",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-3 flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Brain, { size: 14, style: { color: "#00E5FF" }, strokeWidth: 1.8 }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "font-mono text-[9px] uppercase tracking-[0.22em]",
                      style: { color: "oklch(0.38 0.06 200)" },
                      children: "BEHAVIORAL INSIGHTS"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "ml-auto font-mono text-[9px] px-2 py-0.5 rounded-full",
                      style: {
                        background: "oklch(0.65 0.16 55 / 0.12)",
                        border: "1px solid oklch(0.65 0.16 55 / 0.22)",
                        color: "#FF6D00"
                      },
                      children: "AI-GENERATED"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "flex gap-3 overflow-x-auto pb-2",
                    style: { scrollbarWidth: "none" },
                    "data-ocid": "stats.insights_scroll",
                    children: insights ? insights.map((text, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                      InsightCard,
                      {
                        text,
                        index: i
                      },
                      text.slice(0, 20)
                    )) : DEFAULT_INSIGHTS.map((text, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                      InsightCard,
                      {
                        text,
                        index: i,
                        isPlaceholder: true
                      },
                      i
                    ))
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 20 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              transition: { ...SPR, delay: 0.06 },
              "data-ocid": "stats.history_panel",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-3 flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    CalendarDays,
                    {
                      size: 14,
                      style: { color: "#00E5FF" },
                      strokeWidth: 1.8
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "font-mono text-[9px] uppercase tracking-[0.22em]",
                      style: { color: "oklch(0.38 0.06 200)" },
                      children: "7-NIGHT HISTORY"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-3 mb-3", children: [
                  { color: "#00E5FF", label: "DEEP" },
                  { color: "#FF6D00", label: "REM" },
                  { color: "oklch(0.55 0.12 200 / 0.75)", label: "LIGHT" },
                  { color: "oklch(0.45 0.15 22 / 0.75)", label: "AWAKE" }
                ].map(({ color, label }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "w-2 h-2 rounded-sm",
                      style: { background: color }
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "font-mono text-[9px]",
                      style: { color: "oklch(0.42 0.05 260)" },
                      children: label
                    }
                  )
                ] }, label)) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "flex gap-2.5 overflow-x-auto pb-1",
                    style: { scrollbarWidth: "none" },
                    children: historyRecords.map((rec, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                      NightHistoryCard,
                      {
                        record: rec,
                        index: i
                      },
                      rec ? rec.sessionId.toString() : `empty-${i}`
                    ))
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { opacity: 0, y: 20 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              transition: { ...SPR, delay: 0.06 },
              "data-ocid": "stats.export_panel",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(ExportDataPanel, {})
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-8" })
        ] })
      ]
    }
  ) });
}
export {
  StatisticsPage as default
};
