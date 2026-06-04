import Common "common";

module {
  public type SleepStage = {
    #light;
    #deep;
    #rem;
    #awake;
  };

  public type StageChange = {
    stage : SleepStage;
    timestamp : Common.Timestamp;
  };

  // Distribution of time in each stage (percentage 0-100 each)
  public type StageDistribution = {
    lightPct : Nat;
    deepPct : Nat;
    remPct : Nat;
    awakePct : Nat;
  };

  public type SleepSession = {
    id : Common.SessionId;
    owner : Principal;
    startTime : Common.Timestamp;
    var endTime : ?Common.Timestamp;
    var stageChanges : [StageChange];
    var distribution : ?StageDistribution;
  };

  // Shared (non-mutable) version for API responses
  public type SleepSessionPublic = {
    id : Common.SessionId;
    owner : Principal;
    startTime : Common.Timestamp;
    endTime : ?Common.Timestamp;
    stageChanges : [StageChange];
    distribution : ?StageDistribution;
  };

  public type StartSessionInput = {
    initialStage : SleepStage;
  };

  public type EndSessionInput = {
    sessionId : Common.SessionId;
    finalDistribution : StageDistribution;
  };

  public type AddStageChangeInput = {
    sessionId : Common.SessionId;
    stage : SleepStage;
  };

  // Cognitive Readiness Score derived from a completed sleep session
  public type CognitiveReadiness = {
    score : Nat;                  // 0–100
    peakFocusStartHour : Nat;     // 0–23
    peakFocusEndHour : Nat;       // 0–23
    readinessLabel : Text;        // "Optimal" | "High" | "Moderate" | "Low"
  };
};
