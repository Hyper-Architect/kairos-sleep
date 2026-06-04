import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import Common "../types/common";
import SoundscapeTypes "../types/soundscape";
import SoundscapeLib "../lib/soundscape";

mixin (
  accessControlState : AccessControl.AccessControlState,
  soundscapes : SoundscapeLib.SoundscapeMap,
  nextSoundscapeId : { var value : Nat },
) {
  /// Public: list all soundscapes
  public query func listSoundscapes() : async [SoundscapeTypes.Soundscape] {
    SoundscapeLib.listAll(soundscapes)
  };

  /// Public: get a single soundscape by id
  public query func getSoundscape(id : Common.SoundscapeId) : async ?SoundscapeTypes.Soundscape {
    SoundscapeLib.getById(soundscapes, id)
  };

  /// Admin-only: create a new soundscape metadata record
  public shared ({ caller }) func createSoundscape(input : SoundscapeTypes.SoundscapeInput) : async Common.SoundscapeId {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can create soundscapes");
    };
    let id = SoundscapeLib.create(soundscapes, nextSoundscapeId.value, input);
    nextSoundscapeId.value += 1;
    id
  };

  /// Admin-only: update an existing soundscape metadata record
  public shared ({ caller }) func updateSoundscape(id : Common.SoundscapeId, input : SoundscapeTypes.SoundscapeInput) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can update soundscapes");
    };
    SoundscapeLib.update(soundscapes, id, input);
  };

  /// Admin-only: delete a soundscape metadata record
  public shared ({ caller }) func deleteSoundscape(id : Common.SoundscapeId) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can delete soundscapes");
    };
    SoundscapeLib.remove(soundscapes, id);
  };
};
