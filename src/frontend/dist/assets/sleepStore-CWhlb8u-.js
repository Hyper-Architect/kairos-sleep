import { e as create } from "./Layout-DXzySzPE.js";
const stageToFrequency = (stage) => {
  if (stage === "deep") return "delta";
  if (stage === "light" || stage === "rem") return "theta";
  return "idle";
};
const useSleepStore = create((set) => ({
  stage: "awake",
  sessionActive: false,
  sessionId: null,
  stageHistory: [],
  sessionStartTime: null,
  elapsedSeconds: 0,
  activeFrequency: "idle",
  micPermission: "pending",
  wakeTriggered: false,
  setStage: (stage) => set((s) => {
    const change = { stage, timestamp: Date.now() };
    return {
      stage,
      activeFrequency: stageToFrequency(stage),
      stageHistory: s.sessionActive ? [...s.stageHistory, change] : s.stageHistory
    };
  }),
  startSession: (sessionId) => set({
    sessionActive: true,
    sessionId: sessionId ?? Date.now(),
    sessionStartTime: Date.now(),
    stageHistory: [],
    elapsedSeconds: 0,
    wakeTriggered: false
  }),
  endSession: () => set({
    sessionActive: false,
    sessionId: null,
    sessionStartTime: null,
    activeFrequency: "idle",
    wakeTriggered: false
  }),
  addStageChange: (change) => set((s) => ({ stageHistory: [...s.stageHistory, change] })),
  setWakeTriggered: (triggered) => set({ wakeTriggered: triggered }),
  setMicPermission: (status) => set({ micPermission: status }),
  tickElapsed: () => set((s) => ({ elapsedSeconds: s.elapsedSeconds + 1 }))
}));
export {
  useSleepStore as u
};
