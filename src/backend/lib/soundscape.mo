import Map "mo:core/Map";
import Array "mo:core/Array";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import Common "../types/common";
import SoundscapeTypes "../types/soundscape";

module {
  public type SoundscapeMap = Map.Map<Common.SoundscapeId, SoundscapeTypes.Soundscape>;

  /// Returns all soundscapes as an array
  public func listAll(store : SoundscapeMap) : [SoundscapeTypes.Soundscape] {
    store.values().toArray()
  };

  /// Returns a single soundscape by id
  public func getById(store : SoundscapeMap, id : Common.SoundscapeId) : ?SoundscapeTypes.Soundscape {
    store.get(id)
  };

  /// Creates a new soundscape, returns the assigned id
  public func create(store : SoundscapeMap, nextId : Nat, input : SoundscapeTypes.SoundscapeInput) : Common.SoundscapeId {
    let soundscape : SoundscapeTypes.Soundscape = {
      id = nextId;
      name = input.name;
      frequencyTag = input.frequencyTag;
      assetFileRef = input.assetFileRef;
      description = input.description;
      intent = input.intent;
    };
    store.add(nextId, soundscape);
    nextId
  };

  /// Updates an existing soundscape; traps if not found
  public func update(store : SoundscapeMap, id : Common.SoundscapeId, input : SoundscapeTypes.SoundscapeInput) {
    switch (store.get(id)) {
      case null { Runtime.trap("Soundscape not found") };
      case (?existing) {
        store.add(id, { existing with
          name = input.name;
          frequencyTag = input.frequencyTag;
          assetFileRef = input.assetFileRef;
          description = input.description;
          intent = input.intent;
        });
      };
    };
  };

  /// Removes a soundscape; traps if not found
  public func remove(store : SoundscapeMap, id : Common.SoundscapeId) {
    switch (store.get(id)) {
      case null { Runtime.trap("Soundscape not found") };
      case _ { store.remove(id) };
    };
  };

  /// Seeds the store with the 3 default soundscapes if empty
  public func seedDefaults(store : SoundscapeMap, nextIdRef : { var value : Nat }) {
    if (not store.isEmpty()) return;

    let defaults : [SoundscapeTypes.SoundscapeInput] = [
      {
        name = "Deep Space";
        frequencyTag = #delta;
        assetFileRef = "deep-space.mp3";
        description = "Expansive cosmic ambience for deep, restorative sleep";
        intent = #healing;
      },
      {
        name = "Rain";
        frequencyTag = #theta;
        assetFileRef = "rain.mp3";
        description = "Gentle rainfall to ease your mind into restful calm";
        intent = #calm;
      },
      {
        name = "Lo-Fi";
        frequencyTag = #theta;
        assetFileRef = "lo-fi.mp3";
        description = "Soft lo-fi beats to quiet mental chatter and sharpen focus";
        intent = #focus;
      },
    ];

    for (input in defaults.values()) {
      ignore create(store, nextIdRef.value, input);
      nextIdRef.value += 1;
    };
  };
};
