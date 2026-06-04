import type { backendInterface, Soundscape, SleepSessionPublic, UserPreferencesPublic, WakeConfigPublic, SyncInfo, SleepStatistics, WakeNote, SleepExportRecord } from "../backend.d";
import { FrequencyTag, IntentLabel, NoteTag, SleepStage, SyncStatus, UserRole } from "../backend.d";

const mockPrincipal = { toText: () => "2vxsx-fae" } as any;

const mockSoundscapes: Soundscape[] = [
  {
    id: BigInt(1),
    name: "Deep Space",
    description: "Immersive deep-space ambient soundscape for delta entrainment",
    assetFileRef: "deep-space.mp3",
    frequencyTag: FrequencyTag.delta,
    intent: IntentLabel.healing,
  },
  {
    id: BigInt(2),
    name: "Rain",
    description: "Gentle rainfall for theta state relaxation",
    assetFileRef: "rain.mp3",
    frequencyTag: FrequencyTag.theta,
    intent: IntentLabel.calm,
  },
  {
    id: BigInt(3),
    name: "Lo-Fi",
    description: "Soft lo-fi tones for cognitive wind-down",
    assetFileRef: "lofi.mp3",
    frequencyTag: FrequencyTag.theta,
    intent: IntentLabel.focus,
  },
];

const mockSession: SleepSessionPublic = {
  id: BigInt(1),
  startTime: BigInt(Date.now() - 8 * 3600 * 1000) * BigInt(1000000),
  endTime: BigInt(Date.now()) * BigInt(1000000),
  owner: mockPrincipal,
  stageChanges: [
    { stage: SleepStage.light, timestamp: BigInt(Date.now() - 8 * 3600 * 1000) * BigInt(1000000) },
    { stage: SleepStage.deep, timestamp: BigInt(Date.now() - 6 * 3600 * 1000) * BigInt(1000000) },
    { stage: SleepStage.rem, timestamp: BigInt(Date.now() - 3 * 3600 * 1000) * BigInt(1000000) },
    { stage: SleepStage.light, timestamp: BigInt(Date.now() - 1 * 3600 * 1000) * BigInt(1000000) },
    { stage: SleepStage.awake, timestamp: BigInt(Date.now()) * BigInt(1000000) },
  ],
  distribution: {
    lightPct: BigInt(30),
    deepPct: BigInt(40),
    remPct: BigInt(20),
    awakePct: BigInt(10),
  },
};

const mockPreferences: UserPreferencesPublic = {
  volumeLevel: BigInt(70),
  binauralIntensity: BigInt(50),
  defaultSoundscapeId: BigInt(1),
};

const mockWakeConfig: WakeConfigPublic = {
  alarmHour: BigInt(6),
  alarmMinute: BigInt(30),
  wakeWindowMinutes: BigInt(30),
};

const mockSyncInfo: SyncInfo = {
  status: SyncStatus.synced,
  lastSyncAt: BigInt(Date.now()),
  totalRecords: BigInt(7),
};

const mockStatistics: SleepStatistics = {
  averageMoodRating: 3.8,
  averageDeepPercent: 28.5,
  averageRemPercent: 22.0,
  averageTotalHours: 7.2,
  moodVsQualityPoints: [
    { mood: BigInt(4), quality: 78 },
    { mood: BigInt(3), quality: 60 },
    { mood: BigInt(5), quality: 92 },
    { mood: BigInt(2), quality: 45 },
    { mood: BigInt(4), quality: 85 },
  ],
  behavioralInsights: [
    "Deep sleep increased 18% on low-caffeine evenings.",
    "Mood ratings of 4–5 correlate with ≥6.5h total sleep.",
    "REM cycles improve when sleep initiates before 11:30 PM.",
  ],
};

const mockExportRecord: SleepExportRecord = {
  sessionId: BigInt(1),
  startTime: BigInt(Date.now() - 8 * 3600 * 1000),
  endTime: BigInt(Date.now()),
  totalHours: 7.2,
  deepPct: BigInt(40),
  remPct: BigInt(20),
  lightPct: BigInt(30),
  awakePct: BigInt(10),
  moodRating: BigInt(4),
  tags: [NoteTag.stress, NoteTag.caffeine],
  noteText: "Felt rested, slight tension in shoulders.",
};

const mockWakeNote: WakeNote = {
  sessionId: BigInt(1),
  timestamp: BigInt(Date.now()),
  moodRating: BigInt(4),
  tags: [NoteTag.energy, NoteTag.mood],
  text: "Woke naturally before alarm. Clear-headed.",
};

export const mockBackend: backendInterface = {
  addStageChange: async () => undefined,
  assignCallerUserRole: async () => undefined,
  createSoundscape: async () => BigInt(4),
  deleteSoundscape: async () => undefined,
  endSleepSession: async () => undefined,
  exportSleepData: async () => [mockExportRecord],
  getCallerUserRole: async () => UserRole.user,
  getLastSyncInfo: async () => mockSyncInfo,
  getSleepStatistics: async () => mockStatistics,
  getSoundscape: async (id) => mockSoundscapes.find((s) => s.id === id) ?? null,
  getUserPreferences: async () => mockPreferences,
  getWakeConfig: async () => mockWakeConfig,
  isCallerAdmin: async () => false,
  listMySessions: async () => [mockSession],
  listSoundscapes: async () => mockSoundscapes,
  listWakeNotes: async () => [mockWakeNote],
  recordSensorReading: async () => undefined,
  recordWakeTrigger: async () => undefined,
  saveWakeNote: async () => undefined,
  setUserPreferences: async () => undefined,
  setWakeConfig: async () => undefined,
  startSleepSession: async () => BigInt(2),
  updateSoundscape: async () => undefined,
  computeCognitiveReadiness: async () => ({ score: BigInt(72), peakFocusStartHour: BigInt(9), peakFocusEndHour: BigInt(12), readinessLabel: "High" }),
};
