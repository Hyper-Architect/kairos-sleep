import Map "mo:core/Map";
import Principal "mo:core/Principal";
import AccessControl "mo:caffeineai-authorization/access-control";
import MixinAuthorization "mo:caffeineai-authorization/MixinAuthorization";
import SoundscapeLib "lib/soundscape";
import SessionLib "lib/session";
import PrefLib "lib/preferences";
import SoundscapeTypes "types/soundscape";
import SessionTypes "types/session";
import PrefTypes "types/preferences";
import Common "types/common";
import SoundscapeApi "mixins/soundscape-api";
import SessionApi "mixins/session-api";
import PreferencesApi "mixins/preferences-api";
import NotesTypes "types/notes-stats";
import SensorTypes "types/sensor-sync";
import NotesLib "lib/notes-stats";
import SensorLib "lib/sensor-sync";
import NotesStatsApi "mixins/notes-stats-api";
import SensorSyncApi "mixins/sensor-sync-api";
import List "mo:core/List";

actor {
  // Authorization state (Internet Identity + admin role)
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // Soundscape state
  let soundscapes : SoundscapeLib.SoundscapeMap = Map.empty<Common.SoundscapeId, SoundscapeTypes.Soundscape>();
  let nextSoundscapeId = { var value : Nat = 1 };
  // Seed 3 default soundscapes on first deploy
  SoundscapeLib.seedDefaults(soundscapes, nextSoundscapeId);
  include SoundscapeApi(accessControlState, soundscapes, nextSoundscapeId);

  // Sleep session state
  let sessions : SessionLib.SessionMap = Map.empty<Common.SessionId, SessionTypes.SleepSession>();
  let nextSessionId = { var value : Nat = 1 };
  include SessionApi(accessControlState, sessions, nextSessionId);

  // Preferences + wake config state
  let wakeConfigs : PrefLib.WakeConfigMap = Map.empty<Principal, PrefTypes.WakeConfig>();
  let userPrefs : PrefLib.UserPrefsMap = Map.empty<Principal, PrefTypes.UserPreferences>();
  include PreferencesApi(accessControlState, wakeConfigs, userPrefs);

  // Notes + statistics state
  let noteStore : NotesLib.NoteMap = Map.empty<Principal, List.List<NotesTypes.WakeNote>>();
  include NotesStatsApi(noteStore, sessions);

  // Sensor sync state (mock mmWave radar + abstract service layer)
  let readingStore : SensorLib.ReadingMap = Map.empty<Principal, List.List<SensorTypes.SensorReading>>();
  let countStore : SensorLib.RecordCountMap = Map.empty<Principal, Nat>();
  include SensorSyncApi(readingStore, countStore);
};
