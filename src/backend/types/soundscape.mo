import Common "common";

module {
  public type FrequencyTag = {
    #delta;
    #theta;
  };

  public type IntentLabel = {
    #healing;
    #calm;
    #focus;
  };

  public type Soundscape = {
    id : Common.SoundscapeId;
    name : Text;
    frequencyTag : FrequencyTag;
    assetFileRef : Text;
    description : Text;
    intent : IntentLabel;
  };

  // Input type for create/update (no id on creation)
  public type SoundscapeInput = {
    name : Text;
    frequencyTag : FrequencyTag;
    assetFileRef : Text;
    description : Text;
    intent : IntentLabel;
  };
};
