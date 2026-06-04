import type { FrequencyMode, SleepStage, StageChange } from "@/types/sleep";
import { create } from "zustand";

interface SleepState {
  stage: SleepStage;
  sessionActive: boolean;
  sessionId: number | null;
  stageHistory: StageChange[];
  sessionStartTime: number | null;
  elapsedSeconds: number;
  activeFrequency: FrequencyMode;
  micPermission: "granted" | "denied" | "pending";
  wakeTriggered: boolean;
}

interface SleepActions {
  setStage: (stage: SleepStage) => void;
  startSession: (sessionId?: number) => void;
  endSession: () => void;
  addStageChange: (change: StageChange) => void;
  setWakeTriggered: (triggered: boolean) => void;
  setMicPermission: (status: "granted" | "denied" | "pending") => void;
  tickElapsed: () => void;
}

const stageToFrequency = (stage: SleepStage): FrequencyMode => {
  if (stage === "deep") return "delta";
  if (stage === "light" || stage === "rem") return "theta";
  return "idle";
};

export const useSleepStore = create<SleepState & SleepActions>((set) => ({
  stage: "awake",
  sessionActive: false,
  sessionId: null,
  stageHistory: [],
  sessionStartTime: null,
  elapsedSeconds: 0,
  activeFrequency: "idle",
  micPermission: "pending",
  wakeTriggered: false,

  setStage: (stage) =>
    set((s) => {
      const change: StageChange = { stage, timestamp: Date.now() };
      return {
        stage,
        activeFrequency: stageToFrequency(stage),
        stageHistory: s.sessionActive
          ? [...s.stageHistory, change]
          : s.stageHistory,
      };
    }),

  startSession: (sessionId) =>
    set({
      sessionActive: true,
      sessionId: sessionId ?? Date.now(),
      sessionStartTime: Date.now(),
      stageHistory: [],
      elapsedSeconds: 0,
      wakeTriggered: false,
    }),

  endSession: () =>
    set({
      sessionActive: false,
      sessionId: null,
      sessionStartTime: null,
      activeFrequency: "idle",
      wakeTriggered: false,
    }),

  addStageChange: (change) =>
    set((s) => ({ stageHistory: [...s.stageHistory, change] })),

  setWakeTriggered: (triggered) => set({ wakeTriggered: triggered }),

  setMicPermission: (status) => set({ micPermission: status }),

  tickElapsed: () => set((s) => ({ elapsedSeconds: s.elapsedSeconds + 1 })),
}));
