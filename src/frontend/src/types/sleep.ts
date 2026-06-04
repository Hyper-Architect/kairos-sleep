export type SleepStage = "awake" | "light" | "deep" | "rem" | "waking";

export type FrequencyMode = "delta" | "theta" | "idle";

export interface StageChange {
  stage: SleepStage;
  timestamp: number;
}

export interface StageDistribution {
  lightPct: number;
  deepPct: number;
  remPct: number;
  awakePct: number;
}

export interface Soundscape {
  id: number;
  name: string;
  frequencyTag: string;
  assetFileRef: string;
  description: string;
  intent: string;
}

export interface WakeConfig {
  alarmHour: number;
  alarmMinute: number;
  wakeWindowMinutes: number;
  lastTriggered?: number;
}

export interface UserPreferences {
  defaultSoundscapeId?: number;
  volumeLevel: number;
  binauralIntensity: number;
}

export interface SleepSession {
  id: number;
  owner: string;
  startTime: number;
  endTime?: number;
  stageChanges: StageChange[];
  distribution?: StageDistribution;
}

// ── v2.1 additions ─────────────────────────────────────────────────────────

export type NoteTag =
  | "stress"
  | "energy"
  | "mood"
  | "environment"
  | "exercise"
  | "diet"
  | "caffeine";

export type MoodRating = 1 | 2 | 3 | 4 | 5;

export interface WakeNote {
  sessionId: bigint;
  timestamp: bigint;
  moodRating: MoodRating;
  tags: NoteTag[];
  text?: string;
}

export interface SleepExportRecord {
  sessionId: bigint;
  startTime: bigint;
  endTime?: bigint;
  totalHours: number;
  deepPct: number;
  remPct: number;
  lightPct: number;
  awakePct: number;
  moodRating?: MoodRating;
  tags: NoteTag[];
  noteText?: string;
}

export interface MoodQualityPoint {
  mood: number;
  quality: number;
}

export interface SleepStatistics {
  averageMoodRating: number;
  averageDeepPercent: number;
  averageRemPercent: number;
  averageTotalHours: number;
  moodVsQualityPoints: MoodQualityPoint[];
  behavioralInsights: string[];
}

export interface SensorReading {
  heartRate: number;
  respiration: number;
  movementIndex: number;
  timestamp: number;
}

export type SyncStatus = "synced" | "syncing" | "error";

export interface SyncInfo {
  status: SyncStatus;
  lastSyncAt?: number;
  totalRecords: number;
}
