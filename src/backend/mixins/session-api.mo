import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import Common "../types/common";
import SessionTypes "../types/session";
import SessionLib "../lib/session";

mixin (
  accessControlState : AccessControl.AccessControlState,
  sessions : SessionLib.SessionMap,
  nextSessionId : { var value : Nat },
) {
  /// Authenticated: list caller's sleep session history
  public query ({ caller }) func listMySessions() : async [SessionTypes.SleepSessionPublic] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: login required");
    };
    SessionLib.listForOwner(sessions, caller)
  };

  /// Authenticated: start a new sleep session
  public shared ({ caller }) func startSleepSession(input : SessionTypes.StartSessionInput) : async Common.SessionId {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: login required");
    };
    let id = SessionLib.startSession(sessions, nextSessionId.value, caller, input);
    nextSessionId.value += 1;
    id
  };

  /// Authenticated: add a stage change to an active session
  public shared ({ caller }) func addStageChange(input : SessionTypes.AddStageChangeInput) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: login required");
    };
    SessionLib.addStageChange(sessions, input, caller);
  };

  /// Authenticated: end an active session with a summary
  public shared ({ caller }) func endSleepSession(input : SessionTypes.EndSessionInput) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: login required");
    };
    SessionLib.endSession(sessions, input, caller);
  };

  /// Authenticated: compute cognitive readiness for a completed session
  public query ({ caller }) func computeCognitiveReadiness(sessionId : Common.SessionId) : async ?SessionTypes.CognitiveReadiness {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: login required");
    };
    SessionLib.computeCognitiveReadiness(sessions, sessionId)
  };
};
