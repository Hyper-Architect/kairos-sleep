import SensorTypes "../types/sensor-sync";
import SensorLib "../lib/sensor-sync";

mixin (
  readingStore : SensorLib.ReadingMap,
  countStore : SensorLib.RecordCountMap,
) {

  /// Records a hardware sensor reading.
  /// Abstract service layer: pre-configured for mmWave radar payload
  /// { heartRate, respiration, movementIndex, timestamp }.
  /// Swap mock polling for real hardware by pointing the frontend at the physical device IP.
  public shared ({ caller }) func recordSensorReading(reading : SensorTypes.SensorReading) : async () {
    SensorLib.recordReading(readingStore, countStore, caller, reading);
  };

  /// Returns the sync status and total record count for the authenticated caller.
  public shared query ({ caller }) func getLastSyncInfo() : async SensorTypes.SyncInfo {
    SensorLib.getSyncInfo(readingStore, countStore, caller)
  };
};
