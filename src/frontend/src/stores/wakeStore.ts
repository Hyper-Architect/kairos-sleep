import { create } from "zustand";

interface WakeState {
  alarmHour: number;
  alarmMinute: number;
  wakeWindowMinutes: number;
  wakeActive: boolean;
  wakeProgress: number;
  wakeTriggeredAt: number | null;
}

interface WakeActions {
  setWakeConfig: (config: {
    alarmHour: number;
    alarmMinute: number;
    wakeWindowMinutes: number;
  }) => void;
  startWakeSequence: () => void;
  updateWakeProgress: (progress: number) => void;
  completeWake: () => void;
}

export const useWakeStore = create<WakeState & WakeActions>((set) => ({
  alarmHour: 7,
  alarmMinute: 0,
  wakeWindowMinutes: 30,
  wakeActive: false,
  wakeProgress: 0,
  wakeTriggeredAt: null,

  setWakeConfig: ({ alarmHour, alarmMinute, wakeWindowMinutes }) =>
    set({ alarmHour, alarmMinute, wakeWindowMinutes }),

  startWakeSequence: () =>
    set({ wakeActive: true, wakeTriggeredAt: Date.now(), wakeProgress: 0 }),

  updateWakeProgress: (progress) =>
    set({ wakeProgress: Math.max(0, Math.min(1, progress)) }),

  completeWake: () => set({ wakeActive: false, wakeProgress: 1 }),
}));
