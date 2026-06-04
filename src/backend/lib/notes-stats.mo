import Map "mo:core/Map";
import List "mo:core/List";
import Time "mo:core/Time";
import Float "mo:core/Float";
import Nat "mo:core/Nat";
import Int "mo:core/Int";
import Common "../types/common";
import NotesTypes "../types/notes-stats";
import SessionTypes "../types/session";

module {
  // Per-owner list of wake notes
  public type NoteMap = Map.Map<Principal, List.List<NotesTypes.WakeNote>>;

  // --- Internal helpers ---

  func tagText(tag : NotesTypes.NoteTag) : Text {
    switch tag {
      case (#stress)      { "stress" };
      case (#energy)      { "energy" };
      case (#mood)        { "mood" };
      case (#environment) { "environment" };
      case (#exercise)    { "exercise" };
      case (#diet)        { "diet" };
      case (#caffeine)    { "caffeine" };
    }
  };

  func totalHours(startTime : Common.Timestamp, endTime : ?Common.Timestamp) : Float {
    switch endTime {
      case null { 0.0 };
      case (?et) {
        let durationNs : Int = et - startTime;
        if (durationNs <= 0) { 0.0 }
        else { durationNs.toFloat() / 3_600_000_000_000.0 }
      };
    }
  };

  // --- Public functions ---

  /// Saves a post-wake note for the caller against a session
  public func saveNote(
    store : NoteMap,
    owner : Principal,
    sessionId : Common.SessionId,
    moodRating : NotesTypes.MoodRating,
    tags : [NotesTypes.NoteTag],
    text : ?Text,
  ) {
    let note : NotesTypes.WakeNote = {
      sessionId;
      timestamp = Time.now();
      moodRating;
      tags;
      text;
    };
    switch (store.get(owner)) {
      case null {
        store.add(owner, List.singleton<NotesTypes.WakeNote>(note));
      };
      case (?list) {
        list.add(note);
      };
    };
  };

  /// Returns all notes for the given owner, newest first
  public func listNotes(store : NoteMap, owner : Principal) : [NotesTypes.WakeNote] {
    switch (store.get(owner)) {
      case null { [] };
      case (?list) {
        let arr = list.toArray();
        arr.sort(func(a : NotesTypes.WakeNote, b : NotesTypes.WakeNote) : { #less; #equal; #greater } {
          if (a.timestamp > b.timestamp) { #less }
          else if (a.timestamp < b.timestamp) { #greater }
          else { #equal }
        })
      };
    };
  };

  /// Builds flat export records joining sessions + notes for the given owner, within daysBack days
  public func buildExportRecords(
    noteStore : NoteMap,
    sessionStore : Map.Map<Common.SessionId, SessionTypes.SleepSession>,
    owner : Principal,
    daysBack : Nat,
  ) : [NotesTypes.SleepExportRecord] {
    let cutoffNs : Int = Time.now() - (daysBack.toInt() * 86_400_000_000_000);

    // Build note lookup: sessionId -> WakeNote
    let notes = listNotes(noteStore, owner);
    let notesBySession = Map.empty<Common.SessionId, NotesTypes.WakeNote>();
    notes.forEach(func(n : NotesTypes.WakeNote) {
      notesBySession.add(n.sessionId, n);
    });

    // Collect sessions belonging to this owner within the window
    let result = List.empty<NotesTypes.SleepExportRecord>();
    sessionStore.values().forEach(func(s : SessionTypes.SleepSession) {
      if (s.owner == owner and s.startTime >= cutoffNs) {
        let dist = switch (s.distribution) {
          case (?d) { d };
          case null { { lightPct = 0; deepPct = 0; remPct = 0; awakePct = 0 } };
        };
        let noteOpt = notesBySession.get(s.id);
        result.add({
          sessionId = s.id;
          startTime = s.startTime;
          endTime = s.endTime;
          totalHours = totalHours(s.startTime, s.endTime);
          deepPct = dist.deepPct;
          remPct = dist.remPct;
          lightPct = dist.lightPct;
          awakePct = dist.awakePct;
          moodRating = switch noteOpt { case (?n) ?n.moodRating; case null null };
          tags = switch noteOpt { case (?n) n.tags; case null [] };
          noteText = switch noteOpt { case (?n) n.text; case null null };
        });
      };
    });
    result.toArray()
  };

  /// Computes statistics over completed sessions within daysBack for the given owner.
  /// Generates 2-4 behavioral insight strings based on tag/mood/sleep quality correlations.
  public func computeStatistics(
    noteStore : NoteMap,
    sessionStore : Map.Map<Common.SessionId, SessionTypes.SleepSession>,
    owner : Principal,
    daysBack : Nat,
  ) : NotesTypes.SleepStatistics {
    let records = buildExportRecords(noteStore, sessionStore, owner, daysBack);
    let completed = records.filter(func(r : NotesTypes.SleepExportRecord) : Bool {
      r.endTime != null and r.totalHours > 0.0
    });

    let n = completed.size();
    if (n == 0) {
      return {
        averageMoodRating = 0.0;
        averageDeepPercent = 0.0;
        averageRemPercent = 0.0;
        averageTotalHours = 0.0;
        moodVsQualityPoints = [];
        behavioralInsights = [];
      };
    };

    let nF = n.toFloat();

    let sumMood = completed.foldLeft(0.0, func(acc : Float, r : NotesTypes.SleepExportRecord) : Float {
      acc + (switch (r.moodRating) { case (?m) m.toFloat(); case null 0.0 })
    });
    let sumDeep = completed.foldLeft(0.0, func(acc : Float, r : NotesTypes.SleepExportRecord) : Float {
      acc + r.deepPct.toFloat()
    });
    let sumRem = completed.foldLeft(0.0, func(acc : Float, r : NotesTypes.SleepExportRecord) : Float {
      acc + r.remPct.toFloat()
    });
    let sumHours = completed.foldLeft(0.0, func(acc : Float, r : NotesTypes.SleepExportRecord) : Float {
      acc + r.totalHours
    });

    let avgMood = sumMood / nF;
    let avgDeep = sumDeep / nF;
    let avgHours = sumHours / nF;

    // Mood vs quality scatter points (quality = deepPct as sleep quality proxy)
    let moodVsQuality = completed
      .filter(func(r : NotesTypes.SleepExportRecord) : Bool { r.moodRating != null })
      .map(func(r : NotesTypes.SleepExportRecord) : NotesTypes.MoodQualityPoint {
        {
          mood = switch (r.moodRating) { case (?m) m; case null 0 };
          quality = r.deepPct.toFloat();
        }
      });

    let insights = List.empty<Text>();

    // Exercise correlation
    let exerciseSessions = completed.filter(func(r : NotesTypes.SleepExportRecord) : Bool {
      r.tags.any(func(t : NotesTypes.NoteTag) : Bool { tagText(t) == "exercise" })
    });
    if (exerciseSessions.size() >= 2) {
      let exerciseDeepAvg = exerciseSessions.foldLeft(0.0, func(acc : Float, r : NotesTypes.SleepExportRecord) : Float {
        acc + r.deepPct.toFloat()
      }) / exerciseSessions.size().toFloat();
      if (exerciseDeepAvg > avgDeep + 5.0) {
        insights.add("Exercise-tagged nights average " # exerciseDeepAvg.toText() # "% deep sleep vs your " # avgDeep.toText() # "% baseline.");
      };
    };

    // Stress correlation
    let stressSessions = completed.filter(func(r : NotesTypes.SleepExportRecord) : Bool {
      r.tags.any(func(t : NotesTypes.NoteTag) : Bool { tagText(t) == "stress" })
    });
    if (stressSessions.size() >= 2) {
      let stressMoodAvg = stressSessions.foldLeft(0.0, func(acc : Float, r : NotesTypes.SleepExportRecord) : Float {
        acc + (switch (r.moodRating) { case (?m) m.toFloat(); case null avgMood })
      }) / stressSessions.size().toFloat();
      if (stressMoodAvg < avgMood - 0.5) {
        insights.add("High-stress sessions correlate with lower wake-up mood (" # stressMoodAvg.toText() # " vs " # avgMood.toText() # " avg).");
      };
    };

    // Caffeine correlation
    let caffeineSessions = completed.filter(func(r : NotesTypes.SleepExportRecord) : Bool {
      r.tags.any(func(t : NotesTypes.NoteTag) : Bool { tagText(t) == "caffeine" })
    });
    if (caffeineSessions.size() >= 2) {
      let caffeineDeepAvg = caffeineSessions.foldLeft(0.0, func(acc : Float, r : NotesTypes.SleepExportRecord) : Float {
        acc + r.deepPct.toFloat()
      }) / caffeineSessions.size().toFloat();
      if (caffeineDeepAvg < avgDeep - 5.0) {
        insights.add("Caffeine-tagged nights average " # caffeineDeepAvg.toText() # "% deep sleep vs " # avgDeep.toText() # "% on caffeine-free nights.");
      };
    };

    // Duration insight
    if (avgHours < 6.5) {
      insights.add("Your average sleep duration is " # avgHours.toText() # " hours — below the 7–9 hour optimal range.");
    } else if (avgHours >= 7.5) {
      insights.add("Your average sleep duration of " # avgHours.toText() # " hours is within the optimal range.");
    };

    {
      averageMoodRating = avgMood;
      averageDeepPercent = avgDeep;
      averageRemPercent = sumRem / nF;
      averageTotalHours = avgHours;
      moodVsQualityPoints = moodVsQuality;
      behavioralInsights = insights.toArray();
    }
  };
};
