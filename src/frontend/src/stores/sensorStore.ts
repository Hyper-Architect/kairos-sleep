import { sensorService } from "@/services/sensorService";
import type { SensorReading } from "@/types/sleep";
import { create } from "zustand";

const MAX_HISTORY = 30;

interface SensorState {
  currentReading: SensorReading | null;
  readingHistory: SensorReading[];
  isPolling: boolean;
  connectionMode: "mock" | "hardware";
  lastUpdated: number | null;
}

interface SensorActions {
  setReading: (r: SensorReading) => void;
  startPolling: () => void;
  stopPolling: () => void;
  setConnectionMode: (mode: "mock" | "hardware") => void;
}

export const useSensorStore = create<SensorState & SensorActions>((set) => ({
  currentReading: null,
  readingHistory: [],
  isPolling: false,
  connectionMode: "mock",
  lastUpdated: null,

  setReading: (r) =>
    set((state) => ({
      currentReading: r,
      lastUpdated: r.timestamp,
      readingHistory: [...state.readingHistory.slice(-(MAX_HISTORY - 1)), r],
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

  setConnectionMode: (mode) => set({ connectionMode: mode }),
}));
