import Map "mo:core/Map";
import List "mo:core/List";
import Time "mo:core/Time";
import Common "../types/common";
import SensorTypes "../types/sensor-sync";

module {
  // Per-owner list of sensor readings
  public type ReadingMap = Map.Map<Principal, List.List<SensorTypes.SensorReading>>;
  // Per-owner total record count (for SyncInfo)
  public type RecordCountMap = Map.Map<Principal, Nat>;

  /// Records a new sensor reading for the caller
  public func recordReading(
    readingStore : ReadingMap,
    countStore : RecordCountMap,
    owner : Principal,
    reading : SensorTypes.SensorReading,
  ) {
    switch (readingStore.get(owner)) {
      case null {
        readingStore.add(owner, List.singleton<SensorTypes.SensorReading>(reading));
      };
      case (?list) {
        list.add(reading);
      };
    };
    let current = switch (countStore.get(owner)) {
      case null { 0 };
      case (?c) { c };
    };
    countStore.add(owner, current + 1);
  };

  /// Returns sync status info for the caller
  public func getSyncInfo(
    readingStore : ReadingMap,
    countStore : RecordCountMap,
    owner : Principal,
  ) : SensorTypes.SyncInfo {
    let totalRecords = switch (countStore.get(owner)) {
      case null { 0 };
      case (?c) { c };
    };
    let lastSyncAt : ?Common.Timestamp = switch (readingStore.get(owner)) {
      case null { null };
      case (?list) {
        switch (list.last()) {
          case null { null };
          case (?r) { ?r.timestamp };
        }
      };
    };
    {
      status = #synced;
      lastSyncAt;
      totalRecords;
    }
  };
};
