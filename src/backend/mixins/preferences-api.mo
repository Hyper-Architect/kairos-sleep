import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import PrefTypes "../types/preferences";
import PrefLib "../lib/preferences";

mixin (
  accessControlState : AccessControl.AccessControlState,
  wakeConfigs : PrefLib.WakeConfigMap,
  userPrefs : PrefLib.UserPrefsMap,
) {
  /// Authenticated: get caller's wake configuration
  public query ({ caller }) func getWakeConfig() : async PrefTypes.WakeConfigPublic {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: login required");
    };
    PrefLib.getWakeConfig(wakeConfigs, caller)
  };

  /// Authenticated: set caller's wake configuration
  public shared ({ caller }) func setWakeConfig(input : PrefTypes.WakeConfigInput) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: login required");
    };
    PrefLib.setWakeConfig(wakeConfigs, caller, input);
  };

  /// Authenticated: record that wake trigger fired for caller
  public shared ({ caller }) func recordWakeTrigger() : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: login required");
    };
    PrefLib.recordWakeTrigger(wakeConfigs, caller);
  };

  /// Authenticated: get caller's user preferences
  public query ({ caller }) func getUserPreferences() : async PrefTypes.UserPreferencesPublic {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: login required");
    };
    PrefLib.getPreferences(userPrefs, caller)
  };

  /// Authenticated: set caller's user preferences
  public shared ({ caller }) func setUserPreferences(input : PrefTypes.UserPreferencesInput) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: login required");
    };
    PrefLib.setPreferences(userPrefs, caller, input);
  };
};
