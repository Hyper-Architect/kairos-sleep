import type { FrequencyMode } from "@/types/sleep";
import { useCallback, useEffect, useRef, useState } from "react";

const CARRIER_HZ = 110;
const OFFSETS: Record<FrequencyMode, number> = {
  delta: 1.5,
  theta: 6,
  idle: 0,
};

interface BinauralAudioResult {
  start: () => void;
  stop: () => void;
  setFrequency: (mode: FrequencyMode) => void;
  setVolume: (volume: number) => void;
  setBinauralIntensity: (intensity: number) => void;
  isActive: boolean;
  isDisconnected: boolean;
}

export function useBinauralAudio(): BinauralAudioResult {
  const [isActive, setIsActive] = useState(false);
  const [isDisconnected, setIsDisconnected] = useState(false);

  // Track whether the suspension was user-initiated (via stop())
  const userStoppedRef = useRef(false);

  const contextRef = useRef<AudioContext | null>(null);
  const leftOscRef = useRef<OscillatorNode | null>(null);
  const rightOscRef = useRef<OscillatorNode | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const leftGainRef = useRef<GainNode | null>(null);
  const rightGainRef = useRef<GainNode | null>(null);
  const filterRef = useRef<BiquadFilterNode | null>(null);

  // Handle AudioContext statechange — detect unexpected suspensions
  const handleContextStateChange = useCallback(() => {
    const ctx = contextRef.current;
    if (!ctx) return;
    if (
      (ctx.state === "suspended" || ctx.state === "interrupted") &&
      !userStoppedRef.current
    ) {
      setIsActive(false);
      setIsDisconnected(true);
    }
  }, []);

  // Handle devicechange — audio output device was removed mid-session
  const handleDeviceChange = useCallback(async () => {
    if (!isActive) return;
    try {
      const devices = await navigator.mediaDevices.enumerateDevices();
      const audioOutputs = devices.filter((d) => d.kind === "audiooutput");
      // If only the default system output remains, treat as disconnection
      if (audioOutputs.length <= 1 && !userStoppedRef.current) {
        setIsActive(false);
        setIsDisconnected(true);
        // Suspend audio to prevent speaker bleed
        contextRef.current?.suspend();
      }
    } catch {
      // enumerateDevices not available in all browsers — silently ignore
    }
  }, [isActive]);

  useEffect(() => {
    if (!navigator.mediaDevices) return;
    navigator.mediaDevices.addEventListener("devicechange", handleDeviceChange);
    return () => {
      navigator.mediaDevices.removeEventListener(
        "devicechange",
        handleDeviceChange,
      );
    };
  }, [handleDeviceChange]);

  const start = useCallback(() => {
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

  const stop = useCallback(() => {
    userStoppedRef.current = true;
    contextRef.current?.removeEventListener(
      "statechange",
      handleContextStateChange,
    );
    leftOscRef.current?.stop();
    rightOscRef.current?.stop();
    contextRef.current?.close();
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

  const setFrequency = useCallback((mode: FrequencyMode) => {
    if (!rightOscRef.current || !contextRef.current) return;
    const offset = OFFSETS[mode];
    rightOscRef.current.frequency.setTargetAtTime(
      CARRIER_HZ + offset,
      contextRef.current.currentTime,
      2.0,
    );
  }, []);

  const setVolume = useCallback((volume: number) => {
    if (!masterGainRef.current) return;
    masterGainRef.current.gain.value = (volume / 100) * 0.5;
  }, []);

  const setBinauralIntensity = useCallback((intensity: number) => {
    if (!leftGainRef.current || !rightGainRef.current) return;
    const gain = (intensity / 100) * 0.8;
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
    isDisconnected,
  };
}
