import Map "mo:core/Map";
import Array "mo:core/Array";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import Int "mo:core/Int";
import Nat "mo:core/Nat";
import Common "../types/common";
import SessionTypes "../types/session";

module {
  public type SessionMap = Map.Map<Common.SessionId, SessionTypes.SleepSession>;

  /// Converts mutable session to public (shared) form
  public func toPublic(s : SessionTypes.SleepSession) : SessionTypes.SleepSessionPublic {
    {
      id = s.id;
      owner = s.owner;
      startTime = s.startTime;
      endTime = s.endTime;
      stageChanges = s.stageChanges;
      distribution = s.distribution;
    }
  };

  /// Returns all sessions for a given owner, newest first
  public func listForOwner(store : SessionMap, owner : Principal) : [SessionTypes.SleepSessionPublic] {
    let owned = store.values()
      .filter(func(s : SessionTypes.SleepSession) : Bool { s.owner == owner })
      .map(func(s) { toPublic(s) })
      .toArray();
    // sort newest first by startTime (descending)
    owned.sort(func(a : SessionTypes.SleepSessionPublic, b : SessionTypes.SleepSessionPublic) : { #less; #equal; #greater } {
      if (a.startTime > b.startTime) { #less }
      else if (a.startTime < b.startTime) { #greater }
      else { #equal }
    })
  };

  /// Starts a new session, returns the new session id
  public func startSession(store : SessionMap, nextId : Nat, owner : Principal, input : SessionTypes.StartSessionInput) : Common.SessionId {
    let now = Time.now();
    let session : SessionTypes.SleepSession = {
      id = nextId;
      owner;
      startTime = now;
      var endTime = null;
      var stageChanges = [{ stage = input.initialStage; timestamp = now }];
      var distribution = null;
    };
    store.add(nextId, session);
    nextId
  };

  /// Records a stage change on an active session; traps if session not found or already ended
  public func addStageChange(store : SessionMap, input : SessionTypes.AddStageChangeInput, owner : Principal) {
    switch (store.get(input.sessionId)) {
      case null { Runtime.trap("Session not found") };
      case (?session) {
        if (session.owner != owner) { Runtime.trap("Unauthorized: not your session") };
        switch (session.endTime) {
          case (?_) { Runtime.trap("Session already ended") };
          case null {
            let change : SessionTypes.StageChange = {
              stage = input.stage;
              timestamp = Time.now();
            };
            session.stageChanges := session.stageChanges.concat([change]);
          };
        };
      };
    };
  };

  /// Computes a CognitiveReadiness score for a completed session.
  /// Returns null if the session is not found or has not yet ended.
  public func computeCognitiveReadiness(store : SessionMap, sessionId : Common.SessionId) : ?SessionTypes.CognitiveReadiness {
    switch (store.get(sessionId)) {
      case null { null };
      case (?session) {
        switch (session.endTime, session.distribution) {
          case (?endTime, ?dist) {
            // Session duration in minutes (Time.now() returns nanoseconds as Int)
            let durationNs : Int = endTime - session.startTime;
            let durationMinutes : Nat = if (durationNs <= 0) { 0 } else {
              // 1 minute = 60_000_000_000 ns
              (durationNs / 60_000_000_000).toNat()
            };

            // sessionDurationFactor = clamp(durationMinutes / 480, 0.0, 1.0)
            // Compute as fixed-point * 100 to avoid Float
            // durationFactor100 = min(durationMinutes * 100 / 480, 100)
            let durationFactor100 : Nat = Nat.min(durationMinutes * 100 / 480, 100);

            // score = deepPct*0.5 + remPct*0.3 + durationFactor*0.2
            // All *100 scaled: score = (deepPct*50 + remPct*30 + durationFactor100*20) / 100
            let scoreRaw : Nat = (dist.deepPct * 50 + dist.remPct * 30 + durationFactor100 * 20) / 100;
            let score : Nat = Nat.min(scoreRaw, 100);

            // Peak focus window
            let (startHour, endHour) : (Nat, Nat) = if (score >= 80) {
              (9, 12)
            } else if (score >= 60) {
              (10, 13)
            } else if (score >= 40) {
              (11, 14)
            } else {
              (13, 15)
            };

            // Readiness label
            let readinessTag : Text = if (score >= 80) {
              "Optimal"
            } else if (score >= 60) {
              "High"
            } else if (score >= 40) {
              "Moderate"
            } else {
              "Low"
            };

            ?{
              score;
              peakFocusStartHour = startHour;
              peakFocusEndHour = endHour;
              readinessLabel = readinessTag;
            }
          };
          case _ { null };
        };
      };
    };
  };

  /// Ends a session with a summary distribution; traps if not found or not owned
  public func endSession(store : SessionMap, input : SessionTypes.EndSessionInput, owner : Principal) {
    switch (store.get(input.sessionId)) {
      case null { Runtime.trap("Session not found") };
      case (?session) {
        if (session.owner != owner) { Runtime.trap("Unauthorized: not your session") };
        switch (session.endTime) {
          case (?_) { Runtime.trap("Session already ended") };
          case null {
            session.endTime := ?Time.now();
            session.distribution := ?input.finalDistribution;
          };
        };
      };
    };
  };
};
