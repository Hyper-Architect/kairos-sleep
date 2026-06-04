import { useEffect, useRef, useState } from "react";

const INACTIVITY_THRESHOLD_MS = 60_000;

/**
 * Tracks user inactivity.
 * After 60 seconds of no interaction, ghostBreath becomes true.
 * Any interaction resets the timer and sets ghostBreath to false.
 */
export function useGhostBreath(): { ghostBreath: boolean } {
  const [ghostBreath, setGhostBreath] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const ghostBreathRef = useRef(false);

  useEffect(() => {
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

    const events = ["pointermove", "pointerdown", "keydown", "scroll"] as const;
    for (const ev of events) {
      document.addEventListener(ev, resetTimer, { passive: true });
    }

    // Start the initial timer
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
