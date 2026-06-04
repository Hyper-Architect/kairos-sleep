import type { SleepStage } from "@/types/sleep";
import { useCallback, useRef, useState } from "react";

interface SleepInferenceResult {
  stage: SleepStage;
  isAnalyzing: boolean;
  permissionStatus: "granted" | "denied" | "pending";
  startAnalysis: () => Promise<void>;
  stopAnalysis: () => void;
}

function classifyStage(
  rms: number,
  zcr: number,
  dominantBand: "low" | "mid" | "high",
): SleepStage {
  if (rms > 0.05 && zcr > 0.15) return "awake";
  if (rms > 0.02 && zcr > 0.08) return "light";
  if (rms <= 0.01 && zcr <= 0.04) return "deep";
  if (rms > 0.015 && zcr <= 0.07 && dominantBand === "mid") return "rem";
  if (rms <= 0.025 && zcr <= 0.08) return "light";
  return "awake";
}

function computeRMS(data: Float32Array): number {
  let sumSquares = 0;
  for (let i = 0; i < data.length; i++) {
    sumSquares += data[i] * data[i];
  }
  return Math.sqrt(sumSquares / data.length);
}

function computeZCR(data: Float32Array): number {
  let crossings = 0;
  for (let i = 1; i < data.length; i++) {
    if (data[i] >= 0 !== data[i - 1] >= 0) crossings++;
  }
  return crossings / data.length;
}

function getDominantBand(
  freqData: Uint8Array,
  sampleRate: number,
): "low" | "mid" | "high" {
  const binSize = sampleRate / (freqData.length * 2);
  let lowSum = 0;
  let midSum = 0;
  let highSum = 0;
  for (let i = 0; i < freqData.length; i++) {
    const freq = i * binSize;
    if (freq < 300) lowSum += freqData[i];
    else if (freq < 2000) midSum += freqData[i];
    else highSum += freqData[i];
  }
  if (lowSum >= midSum && lowSum >= highSum) return "low";
  if (midSum >= highSum) return "mid";
  return "high";
}

export function useSleepInference(): SleepInferenceResult {
  const [stage, setStage] = useState<SleepStage>("awake");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [permissionStatus, setPermissionStatus] = useState<
    "granted" | "denied" | "pending"
  >("pending");

  const streamRef = useRef<MediaStream | null>(null);
  const contextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const startAnalysis = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: true,
        video: false,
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
          contextRef.current.sampleRate,
        );
        const inferred = classifyStage(rms, zcr, dominantBand);

        setStage(inferred);
      }, 12000);
    } catch {
      setPermissionStatus("denied");
    }
  }, []);

  const stopAnalysis = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    if (streamRef.current) {
      for (const track of streamRef.current.getTracks()) {
        track.stop();
      }
    }
    contextRef.current?.close();
    streamRef.current = null;
    contextRef.current = null;
    analyserRef.current = null;
    setIsAnalyzing(false);
  }, []);

  return { stage, isAnalyzing, permissionStatus, startAnalysis, stopAnalysis };
}
