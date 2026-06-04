import type { FrequencyMode } from "@/types/sleep";
import { create } from "zustand";

interface AudioState {
  activeSoundscapeId: number | null;
  isPlaying: boolean;
  volume: number;
  binauralIntensity: number;
  currentFrequency: FrequencyMode;
}

interface AudioActions {
  setSoundscape: (id: number | null) => void;
  setPlaying: (playing: boolean) => void;
  setVolume: (volume: number) => void;
  setBinauralIntensity: (intensity: number) => void;
  setFrequency: (frequency: FrequencyMode) => void;
}

export const useAudioStore = create<AudioState & AudioActions>((set) => ({
  activeSoundscapeId: null,
  isPlaying: false,
  volume: 70,
  binauralIntensity: 60,
  currentFrequency: "idle",

  setSoundscape: (id) => set({ activeSoundscapeId: id }),
  setPlaying: (playing) => set({ isPlaying: playing }),
  setVolume: (volume) => set({ volume: Math.max(0, Math.min(100, volume)) }),
  setBinauralIntensity: (intensity) =>
    set({ binauralIntensity: Math.max(0, Math.min(100, intensity)) }),
  setFrequency: (frequency) => set({ currentFrequency: frequency }),
}));
