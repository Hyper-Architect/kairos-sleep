import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import Common "../types/common";
import PrefTypes "../types/preferences";

module {
  public type WakeConfigMap = Map.Map<Principal, PrefTypes.WakeConfig>;
  public type UserPrefsMap = Map.Map<Principal, PrefTypes.UserPreferences>;

  /// Returns wake config for caller; returns default if not set
  public func getWakeConfig(store : WakeConfigMap, owner : Principal) : PrefTypes.WakeConfigPublic {
    switch (store.get(owner)) {
      case (?cfg) {
        {
          alarmHour = cfg.alarmHour;
          alarmMinute = cfg.alarmMinute;
          wakeWindowMinutes = cfg.wakeWindowMinutes;
          lastTriggered = cfg.lastTriggered;
        }
      };
      case null {
        // default: 7:00 AM, 30-minute wake window, never triggered
        {
          alarmHour = 7;
          alarmMinute = 0;
          wakeWindowMinutes = 30;
          lastTriggered = null;
        }
      };
    };
  };

  /// Saves or updates wake config for caller
  public func setWakeConfig(store : WakeConfigMap, owner : Principal, input : PrefTypes.WakeConfigInput) {
    switch (store.get(owner)) {
      case (?existing) {
        existing.alarmHour := input.alarmHour;
        existing.alarmMinute := input.alarmMinute;
        existing.wakeWindowMinutes := input.wakeWindowMinutes;
      };
      case null {
        store.add(owner, {
          var alarmHour = input.alarmHour;
          var alarmMinute = input.alarmMinute;
          var wakeWindowMinutes = input.wakeWindowMinutes;
          var lastTriggered : ?Common.Timestamp = null;
        });
      };
    };
  };

  /// Records that the wake trigger fired for this user
  public func recordWakeTrigger(store : WakeConfigMap, owner : Principal) {
    switch (store.get(owner)) {
      case (?existing) {
        existing.lastTriggered := ?Time.now();
      };
      case null {
        store.add(owner, {
          var alarmHour = 7;
          var alarmMinute = 0;
          var wakeWindowMinutes = 30;
          var lastTriggered = ?Time.now();
        });
      };
    };
  };

  /// Returns preferences for caller; returns defaults if not set
  public func getPreferences(store : UserPrefsMap, owner : Principal) : PrefTypes.UserPreferencesPublic {
    switch (store.get(owner)) {
      case (?prefs) {
        {
          defaultSoundscapeId = prefs.defaultSoundscapeId;
          volumeLevel = prefs.volumeLevel;
          binauralIntensity = prefs.binauralIntensity;
        }
      };
      case null {
        {
          defaultSoundscapeId = null;
          volumeLevel = 70;
          binauralIntensity = 50;
        }
      };
    };
  };

  /// Saves or updates preferences for caller
  public func setPreferences(store : UserPrefsMap, owner : Principal, input : PrefTypes.UserPreferencesInput) {
    switch (store.get(owner)) {
      case (?existing) {
        existing.defaultSoundscapeId := input.defaultSoundscapeId;
        existing.volumeLevel := input.volumeLevel;
        existing.binauralIntensity := input.binauralIntensity;
      };
      case null {
        store.add(owner, {
          var defaultSoundscapeId = input.defaultSoundscapeId;
          var volumeLevel = input.volumeLevel;
          var binauralIntensity = input.binauralIntensity;
        });
      };
    };
  };
};
