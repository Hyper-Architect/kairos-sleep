import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type Timestamp = bigint;
export interface WakeConfigInput {
    alarmHour: bigint;
    alarmMinute: bigint;
    wakeWindowMinutes: bigint;
}
export interface SleepSessionPublic {
    id: SessionId;
    startTime: Timestamp;
    endTime?: Timestamp;
    owner: Principal;
    stageChanges: Array<StageChange>;
    distribution?: StageDistribution;
}
export interface CognitiveReadiness {
    peakFocusEndHour: bigint;
    readinessLabel: string;
    peakFocusStartHour: bigint;
    score: bigint;
}
export interface SleepExportRecord {
    remPct: bigint;
    startTime: Timestamp;
    deepPct: bigint;
    endTime?: Timestamp;
    totalHours: number;
    tags: Array<NoteTag>;
    moodRating?: MoodRating;
    noteText?: string;
    lightPct: bigint;
    awakePct: bigint;
    sessionId: SessionId;
}
export interface StageDistribution {
    remPct: bigint;
    deepPct: bigint;
    lightPct: bigint;
    awakePct: bigint;
}
export interface SoundscapeInput {
    assetFileRef: string;
    name: string;
    description: string;
    frequencyTag: FrequencyTag;
    intent: IntentLabel;
}
export interface UserPreferencesPublic {
    volumeLevel: bigint;
    defaultSoundscapeId?: SoundscapeId;
    binauralIntensity: bigint;
}
export interface UserPreferencesInput {
    volumeLevel: bigint;
    defaultSoundscapeId?: SoundscapeId;
    binauralIntensity: bigint;
}
export interface SensorReading {
    movementIndex: number;
    heartRate: bigint;
    timestamp: Timestamp;
    respiration: bigint;
}
export interface SyncInfo {
    status: SyncStatus;
    lastSyncAt?: Timestamp;
    totalRecords: bigint;
}
export interface WakeNote {
    tags: Array<NoteTag>;
    text?: string;
    moodRating: MoodRating;
    timestamp: Timestamp;
    sessionId: SessionId;
}
export interface StartSessionInput {
    initialStage: SleepStage;
}
export interface SleepStatistics {
    behavioralInsights: Array<string>;
    averageRemPercent: number;
    moodVsQualityPoints: Array<MoodQualityPoint>;
    averageDeepPercent: number;
    averageTotalHours: number;
    averageMoodRating: number;
}
export interface Soundscape {
    id: SoundscapeId;
    assetFileRef: string;
    name: string;
    description: string;
    frequencyTag: FrequencyTag;
    intent: IntentLabel;
}
export type MoodRating = bigint;
export type SessionId = bigint;
export interface AddStageChangeInput {
    stage: SleepStage;
    sessionId: SessionId;
}
export interface MoodQualityPoint {
    quality: number;
    mood: bigint;
}
export interface WakeConfigPublic {
    alarmHour: bigint;
    alarmMinute: bigint;
    wakeWindowMinutes: bigint;
    lastTriggered?: Timestamp;
}
export interface EndSessionInput {
    sessionId: SessionId;
    finalDistribution: StageDistribution;
}
export type SoundscapeId = bigint;
export interface StageChange {
    stage: SleepStage;
    timestamp: Timestamp;
}
export enum FrequencyTag {
    theta = "theta",
    delta = "delta"
}
export enum IntentLabel {
    focus = "focus",
    calm = "calm",
    healing = "healing"
}
export enum NoteTag {
    stress = "stress",
    diet = "diet",
    mood = "mood",
    exercise = "exercise",
    caffeine = "caffeine",
    environment = "environment",
    energy = "energy"
}
export enum SleepStage {
    rem = "rem",
    awake = "awake",
    deep = "deep",
    light = "light"
}
export enum SyncStatus {
    error = "error",
    syncing = "syncing",
    synced = "synced"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addStageChange(input: AddStageChangeInput): Promise<void>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    computeCognitiveReadiness(sessionId: SessionId): Promise<CognitiveReadiness | null>;
    createSoundscape(input: SoundscapeInput): Promise<SoundscapeId>;
    deleteSoundscape(id: SoundscapeId): Promise<void>;
    endSleepSession(input: EndSessionInput): Promise<void>;
    exportSleepData(): Promise<Array<SleepExportRecord>>;
    getCallerUserRole(): Promise<UserRole>;
    getLastSyncInfo(): Promise<SyncInfo>;
    getSleepStatistics(daysBack: bigint): Promise<SleepStatistics>;
    getSoundscape(id: SoundscapeId): Promise<Soundscape | null>;
    getUserPreferences(): Promise<UserPreferencesPublic>;
    getWakeConfig(): Promise<WakeConfigPublic>;
    isCallerAdmin(): Promise<boolean>;
    listMySessions(): Promise<Array<SleepSessionPublic>>;
    listSoundscapes(): Promise<Array<Soundscape>>;
    listWakeNotes(): Promise<Array<WakeNote>>;
    recordSensorReading(reading: SensorReading): Promise<void>;
    recordWakeTrigger(): Promise<void>;
    saveWakeNote(sessionId: SessionId, moodRating: MoodRating, tags: Array<NoteTag>, text: string | null): Promise<void>;
    setUserPreferences(input: UserPreferencesInput): Promise<void>;
    setWakeConfig(input: WakeConfigInput): Promise<void>;
    startSleepSession(input: StartSessionInput): Promise<SessionId>;
    updateSoundscape(id: SoundscapeId, input: SoundscapeInput): Promise<void>;
}
