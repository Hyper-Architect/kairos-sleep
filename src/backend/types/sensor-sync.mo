import Common "common";

module {
  // Abstract hardware payload — pre-configured for mmWave radar JSON
  // { heart_rate: int, respiration: int, movement_index: float }
  public type SensorReading = {
    heartRate : Nat;
    respiration : Nat;
    movementIndex : Float;
    timestamp : Common.Timestamp;
  };

  public type SyncStatus = {
    #synced;
    #syncing;
    #error;
  };

  public type SyncInfo = {
    status : SyncStatus;
    lastSyncAt : ?Common.Timestamp;
    totalRecords : Nat;
  };
};
