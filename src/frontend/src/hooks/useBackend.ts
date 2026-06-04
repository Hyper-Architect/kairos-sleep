import { createActor } from "@/backend";
import type {
  NoteTag as BackendNoteTag,
  SensorReading as BackendSensorReading,
  EndSessionInput,
  SleepSessionPublic,
  Soundscape,
  StartSessionInput,
  UserPreferencesInput,
  WakeConfigInput,
} from "@/backend";
import type { MoodRating, NoteTag, SleepStage, SyncInfo } from "@/types/sleep";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export function useBackendActor() {
  return useActor(createActor);
}

// Soundscapes
export function useListSoundscapes() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Soundscape[]>({
    queryKey: ["soundscapes"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listSoundscapes();
    },
    enabled: !!actor && !isFetching,
  });
}

// Sleep sessions
export function useListMySessions() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<SleepSessionPublic[]>({
    queryKey: ["sessions"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listMySessions();
    },
    enabled: !!actor && !isFetching,
  });
}

// Wake config
export function useGetWakeConfig() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["wakeConfig"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getWakeConfig();
    },
    enabled: !!actor && !isFetching,
  });
}

// User preferences
export function useGetUserPreferences() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["userPreferences"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getUserPreferences();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSetUserPreferences() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (prefs: UserPreferencesInput) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.setUserPreferences(prefs);
    },
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["userPreferences"] }),
  });
}

export function useStartSleepSession() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (input: StartSessionInput) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.startSleepSession(input);
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["sessions"] }),
  });
}

export function useEndSleepSession() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (input: EndSessionInput) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.endSleepSession(input);
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["sessions"] }),
  });
}

export function useSetWakeConfig() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (config: WakeConfigInput) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.setWakeConfig(config);
    },
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["wakeConfig"] }),
  });
}

export function useRecordWakeTrigger() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("Actor not ready");
      return actor.recordWakeTrigger();
    },
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["wakeConfig"] }),
  });
}

// ── Cognitive Readiness Score ────────────────────────────────────────────────
// Computed client-side from session distribution data.
// V2.1 will replace this with actor.computeCognitiveReadiness() once
// the backend method ships.

export interface CognitiveReadiness {
  score: number; // 0–100
  peakFocusStart: string; // e.g. "9:00 AM"
  peakFocusEnd: string; // e.g. "12:00 PM"
  narrative: string;
}

function computeReadinessFromSessions(
  sessions: SleepSessionPublic[],
): CognitiveReadiness {
  if (sessions.length === 0) {
    return {
      score: 72,
      peakFocusStart: "9:00 AM",
      peakFocusEnd: "12:00 PM",
      narrative:
        "Complete your first session for a personalized readiness score.",
    };
  }

  const latest = sessions[sessions.length - 1];
  const dist = latest.distribution;

  if (!dist) {
    return {
      score: 68,
      peakFocusStart: "9:30 AM",
      peakFocusEnd: "12:00 PM",
      narrative: "Session recorded. Full analysis available after completion.",
    };
  }

  const deep = Number(dist.deepPct);
  const rem = Number(dist.remPct);
  const light = Number(dist.lightPct);

  // Weighted score: deep sleep is restorative (weight 1.4), REM is cognitive (weight 1.2)
  const raw = deep * 1.4 + rem * 1.2 + light * 0.6;
  // Scale to 0–100 (raw max ~180 if all deep)
  const score = Math.min(100, Math.max(0, Math.round(raw * 0.7)));

  // Peak focus window correlates with score
  const stage = (s: SleepStage) => s;
  void stage; // used for type narrowing clarity

  let peakFocusStart = "10:00 AM";
  let peakFocusEnd = "1:00 PM";
  let narrative = "Good sleep architecture detected.";

  if (score >= 85) {
    peakFocusStart = "8:30 AM";
    peakFocusEnd = "12:30 PM";
    narrative =
      "Exceptional deep sleep. Expect peak executive function in the morning.";
  } else if (score >= 70) {
    peakFocusStart = "9:00 AM";
    peakFocusEnd = "12:00 PM";
    narrative = "Solid recovery. Morning hours are your sharpest window today.";
  } else if (score >= 55) {
    peakFocusStart = "10:00 AM";
    peakFocusEnd = "1:00 PM";
    narrative =
      "Moderate recovery. Allow 90 minutes before high-stakes decisions.";
  } else {
    peakFocusStart = "11:00 AM";
    peakFocusEnd = "2:00 PM";
    narrative =
      "Light recovery. Prioritize simple tasks until focus window opens.";
  }

  return { score, peakFocusStart, peakFocusEnd, narrative };
}

export function useCognitiveReadiness() {
  const { data: sessions, isLoading, error } = useListMySessions();

  const readiness = computeReadinessFromSessions(sessions ?? []);

  return { readiness, isLoading, error };
}

// ── v2.1 hooks ───────────────────────────────────────────────────────────────

export function useSaveWakeNote() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      sessionId,
      moodRating,
      tags,
      text,
    }: {
      sessionId: bigint;
      moodRating: MoodRating;
      tags: NoteTag[];
      text?: string;
    }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.saveWakeNote(
        sessionId,
        BigInt(moodRating),
        tags as unknown as BackendNoteTag[],
        text ?? null,
      );
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["wakeNotes"] }),
  });
}

export function useListWakeNotes() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["wakeNotes"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listWakeNotes();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useExportSleepData() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["exportSleepData"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.exportSleepData();
    },
    enabled: !!actor && !isFetching,
    staleTime: 0,
  });
}

export function useGetSleepStatistics(daysBack: number) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["sleepStatistics", daysBack],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getSleepStatistics(BigInt(daysBack));
    },
    enabled: !!actor && !isFetching,
  });
}

export function useRecordSensorReading() {
  const { actor } = useActor(createActor);
  return useMutation({
    mutationFn: async (reading: BackendSensorReading) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.recordSensorReading(reading);
    },
  });
}

export function useGetSyncInfo() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["syncInfo"],
    queryFn: async (): Promise<SyncInfo | null> => {
      if (!actor) return null;
      const info = await actor.getLastSyncInfo();
      return {
        status: info.status as SyncInfo["status"],
        lastSyncAt: info.lastSyncAt ? Number(info.lastSyncAt) : undefined,
        totalRecords: Number(info.totalRecords),
      };
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 2 * 60 * 1000,
  });
}
