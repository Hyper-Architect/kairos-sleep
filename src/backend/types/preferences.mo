import Common "common";

module {
  public type WakeConfig = {
    var alarmHour : Nat;      // 0-23
    var alarmMinute : Nat;    // 0-59
    var wakeWindowMinutes : Nat; // 15 | 30 | 45
    var lastTriggered : ?Common.Timestamp;
  };

  public type WakeConfigPublic = {
    alarmHour : Nat;
    alarmMinute : Nat;
    wakeWindowMinutes : Nat;
    lastTriggered : ?Common.Timestamp;
  };

  public type WakeConfigInput = {
    alarmHour : Nat;
    alarmMinute : Nat;
    wakeWindowMinutes : Nat;
  };

  public type UserPreferences = {
    var defaultSoundscapeId : ?Common.SoundscapeId;
    var volumeLevel : Nat;         // 0-100
    var binauralIntensity : Nat;   // 0-100
  };

  public type UserPreferencesPublic = {
    defaultSoundscapeId : ?Common.SoundscapeId;
    volumeLevel : Nat;
    binauralIntensity : Nat;
  };

  public type UserPreferencesInput = {
    defaultSoundscapeId : ?Common.SoundscapeId;
    volumeLevel : Nat;
    binauralIntensity : Nat;
  };
};
