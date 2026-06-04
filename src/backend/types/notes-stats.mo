import Common "common";

module {
  public type NoteTag = {
    #stress;
    #energy;
    #mood;
    #environment;
    #exercise;
    #diet;
    #caffeine;
  };

  public type MoodRating = Nat; // 1–5

  public type WakeNote = {
    sessionId : Common.SessionId;
    timestamp : Common.Timestamp;
    moodRating : MoodRating;
    tags : [NoteTag];
    text : ?Text;
  };

  // Flattened export record combining session + note data
  public type SleepExportRecord = {
    sessionId : Common.SessionId;
    startTime : Common.Timestamp;
    endTime : ?Common.Timestamp;
    totalHours : Float;
    deepPct : Nat;
    remPct : Nat;
    lightPct : Nat;
    awakePct : Nat;
    moodRating : ?MoodRating;
    tags : [NoteTag];
    noteText : ?Text;
  };

  public type MoodQualityPoint = {
    mood : Nat;
    quality : Float;
  };

  public type SleepStatistics = {
    averageMoodRating : Float;
    averageDeepPercent : Float;
    averageRemPercent : Float;
    averageTotalHours : Float;
    moodVsQualityPoints : [MoodQualityPoint];
    behavioralInsights : [Text];
  };
};
