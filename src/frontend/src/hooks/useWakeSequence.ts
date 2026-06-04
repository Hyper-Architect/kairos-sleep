import { useSleepStore } from "@/stores/sleepStore";
import { useWakeStore } from "@/stores/wakeStore";
import { useCallback, useEffect, useRef } from "react";

const POLL_INTERVAL_MS = 15_000;
const WAKE_DURATION_MS = 120_000;

interface UseWakeSequenceOptions {
  onWakeTriggered?: () => void;
  gainNodeRef?: React.MutableRefObject<GainNode | null>;
  audioContextRef?: React.MutableRefObject<AudioContext | null>;
}

function isWithinWakeWindow(
  alarmHour: number,
  alarmMinute: number,
  wakeWindowMinutes: number,
): boolean {
  const now = new Date();
  const nowMs =
    now.getHours() * 60 * 60 * 1000 +
    now.getMinutes() * 60 * 1000 +
    now.getSeconds() * 1000;
  const alarmMs = alarmHour * 60 * 60 * 1000 + alarmMinute * 60 * 1000;
  const windowMs = wakeWindowMinutes * 60 * 1000;
  const windowStart = alarmMs - windowMs;
  // Handle midnight crossing
  if (windowStart < 0) {
    return nowMs >= windowStart + 24 * 60 * 60 * 1000 || nowMs <= alarmMs;
  }
  return nowMs >= windowStart && nowMs <= alarmMs;
}

export function useWakeSequence({
  onWakeTriggered,
  gainNodeRef,
  audioContextRef,
}: UseWakeSequenceOptions = {}) {
  const { sessionActive, stage } = useSleepStore();
  const {
    alarmHour,
    alarmMinute,
    wakeWindowMinutes,
    wakeActive,
    startWakeSequence,
    updateWakeProgress,
    completeWake,
  } = useWakeStore();

  const progressTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const pollTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const hasFiredRef = useRef(false);

  const triggerWake = useCallback(() => {
    if (wakeActive || hasFiredRef.current) return;
    hasFiredRef.current = true;
    startWakeSequence();
    onWakeTriggered?.();

    // Fade out binaural audio over WAKE_DURATION_MS
    if (gainNodeRef?.current && audioContextRef?.current) {
      gainNodeRef.current.gain.linearRampToValueAtTime(
        0,
        audioContextRef.current.currentTime + WAKE_DURATION_MS / 1000,
      );
    }

    // Ramping vibration pattern (escalating pulses)
    if ("vibrate" in navigator) {
      const pattern: number[] = [];
      for (let i = 0; i < 8; i++) {
        pattern.push(200 + i * 80); // vibrate
        pattern.push(300 - i * 20); // pause
      }
      navigator.vibrate(pattern);
    }

    // Progress arc 0→1 over WAKE_DURATION_MS
    const startTime = Date.now();
    progressTimerRef.current = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(1, elapsed / WAKE_DURATION_MS);
      updateWakeProgress(progress);
      if (progress >= 1) {
        if (progressTimerRef.current) clearInterval(progressTimerRef.current);
        progressTimerRef.current = null;
        completeWake();
      }
    }, 500);
  }, [
    wakeActive,
    startWakeSequence,
    onWakeTriggered,
    gainNodeRef,
    audioContextRef,
    updateWakeProgress,
    completeWake,
  ]);

  // Poll every 15 seconds while session is active
  useEffect(() => {
    if (!sessionActive) {
      hasFiredRef.current = false;
      return;
    }

    const check = () => {
      if (wakeActive || hasFiredRef.current) return;
      const inWindow = isWithinWakeWindow(
        alarmHour,
        alarmMinute,
        wakeWindowMinutes,
      );
      if (inWindow && stage === "light") {
        triggerWake();
      }
    };

    check(); // immediate check
    pollTimerRef.current = setInterval(check, POLL_INTERVAL_MS);

    return () => {
      if (pollTimerRef.current) clearInterval(pollTimerRef.current);
    };
  }, [
    sessionActive,
    stage,
    alarmHour,
    alarmMinute,
    wakeWindowMinutes,
    wakeActive,
    triggerWake,
  ]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (progressTimerRef.current) clearInterval(progressTimerRef.current);
      if (pollTimerRef.current) clearInterval(pollTimerRef.current);
    };
  }, []);

  return { triggerWake };
}
