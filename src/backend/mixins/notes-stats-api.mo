import Map "mo:core/Map";
import Common "../types/common";
import NotesTypes "../types/notes-stats";
import SessionTypes "../types/session";
import NotesLib "../lib/notes-stats";

mixin (
  noteStore : NotesLib.NoteMap,
  sessionStore : Map.Map<Common.SessionId, SessionTypes.SleepSession>,
) {

  /// Save a post-wake note. moodRating must be 1–5.
  public shared ({ caller }) func saveWakeNote(
    sessionId : Common.SessionId,
    moodRating : NotesTypes.MoodRating,
    tags : [NotesTypes.NoteTag],
    text : ?Text,
  ) : async () {
    NotesLib.saveNote(noteStore, caller, sessionId, moodRating, tags, text);
  };

  /// Returns all wake notes for the authenticated caller, newest first.
  public shared query ({ caller }) func listWakeNotes() : async [NotesTypes.WakeNote] {
    NotesLib.listNotes(noteStore, caller)
  };

  /// Returns the last 90 days of sleep data as flat export records (JSON/CSV-friendly).
  public shared query ({ caller }) func exportSleepData() : async [NotesTypes.SleepExportRecord] {
    NotesLib.buildExportRecords(noteStore, sessionStore, caller, 90)
  };

  /// Returns statistics and behavioral insights for the caller over daysBack days (max 7 for 7-night history).
  public shared query ({ caller }) func getSleepStatistics(daysBack : Nat) : async NotesTypes.SleepStatistics {
    NotesLib.computeStatistics(noteStore, sessionStore, caller, daysBack)
  };
};
